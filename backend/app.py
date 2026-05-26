from flask import Flask, request, jsonify
from flask_cors import CORS
from config import get_connection

app = Flask(__name__)
CORS(app)

# =========================
# LOGIN
# =========================
@app.route("/login", methods=["POST"])
def login():
    data = request.get_json()

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT u.id_usuario, u.usuario, u.rol,
               u.id_departamento, d.nombre_departamento
        FROM usuarios u
        LEFT JOIN departamentos d
        ON u.id_departamento = d.id_departamento
        WHERE u.usuario = ? AND u.password = ?
    """, (data["usuario"], data["password"]))

    row = cursor.fetchone()
    conn.close()

    if row:
        return jsonify({
            "success": True,
            "usuario": {
                "id_usuario": row[0],
                "usuario": row[1],
                "rol": row[2],
                "id_departamento": row[3],
                "departamento": row[4]
            }
        })

    return jsonify({"success": False})


# =========================
# CIUDADANOS
# =========================
@app.route("/ciudadanos", methods=["POST"])
def crear_ciudadano():

    data = request.get_json()

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO ciudadanos (nombre, telefono, direccion)
        VALUES (?, ?, ?)
    """, (data["nombre"], data["telefono"], data["direccion"]))

    conn.commit()

    # ✅ CORRECTO EN PYODBC
    cursor.execute("SELECT LAST_INSERT_ID()")
    id_generado = cursor.fetchone()[0]

    conn.close()

    return jsonify({
        "success": True,
        "id_ciudadano": id_generado
    })


# =========================
# FUNCIÓN DEPARTAMENTO
# =========================
def obtener_departamento(tipo):

    if tipo in ["agua", "basura", "luz", "bache", "alcantarillado", "alumbrado"]:
        return 1

    if tipo in ["uso_suelo", "licencia", "obra", "permiso", "construccion"]:
        return 2

    if tipo in ["apoyo", "beca", "ayuda", "programa_social"]:
        return 3

    return 4


# =========================
# CREAR SOLICITUD
# =========================
@app.route("/solicitudes", methods=["POST"])
def crear_solicitud():

    data = request.get_json()

    dep = obtener_departamento(data["tipo"])

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO solicitudes
        (folio, tipo, descripcion, estado, id_ciudadano, id_departamento)
        VALUES (?, ?, ?, ?, ?, ?)
    """, (
        data["folio"],
        data["tipo"],
        data["descripcion"],
        data["estado"],
        data["id_ciudadano"],
        dep
    ))

    conn.commit()
    conn.close()

    return jsonify({
        "success": True,
        "departamento_asignado": dep
    })


# =========================
# TODAS LAS SOLICITUDES
# =========================
@app.route("/solicitudes", methods=["GET"])
def obtener_solicitudes():

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT id_solicitud, folio, tipo, descripcion, estado,
               id_ciudadano, id_departamento
        FROM solicitudes
    """)

    rows = cursor.fetchall()
    conn.close()

    return jsonify([
        {
            "id_solicitud": r[0],
            "folio": r[1],
            "tipo": r[2],
            "descripcion": r[3],
            "estado": r[4],
            "id_ciudadano": r[5],
            "id_departamento": r[6]
        }
        for r in rows
    ])


# =========================
# SOLICITUDES POR DEPARTAMENTO
# =========================
@app.route("/solicitudes/departamento/<int:id>", methods=["GET"])
def solicitudes_por_depto(id):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT id_solicitud, folio, tipo, descripcion, estado,
               id_ciudadano, id_departamento
        FROM solicitudes
        WHERE id_departamento = ?
    """, (id,))

    rows = cursor.fetchall()
    conn.close()

    return jsonify([
        {
            "id_solicitud": r[0],
            "folio": r[1],
            "tipo": r[2],
            "descripcion": r[3],
            "estado": r[4],
            "id_ciudadano": r[5],
            "id_departamento": r[6]
        }
        for r in rows
    ])


# =========================
# CAMBIAR ESTADO
# =========================
@app.route("/solicitudes/estado/<int:id>", methods=["PUT"])
def cambiar_estado(id):

    data = request.get_json()

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        UPDATE solicitudes
        SET estado = ?
        WHERE id_solicitud = ?
    """, (data["estado"], id))

    conn.commit()
    conn.close()

    return jsonify({"success": True})


# =========================
# ELIMINAR SOLICITUD
# =========================
@app.route("/solicitudes/<int:id>", methods=["DELETE"])
def eliminar_solicitud(id):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        DELETE FROM solicitudes
        WHERE id_solicitud = ?
    """, (id,))

    conn.commit()
    conn.close()

    return jsonify({"success": True})


# =========================
# USUARIOS
# =========================
@app.route("/usuarios", methods=["GET"])
def obtener_usuarios():

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT u.id_usuario, u.usuario, u.rol,
               u.id_departamento, d.nombre_departamento
        FROM usuarios u
        LEFT JOIN departamentos d
        ON u.id_departamento = d.id_departamento
    """)

    rows = cursor.fetchall()
    conn.close()

    return jsonify([
        {
            "id_usuario": r[0],
            "usuario": r[1],
            "rol": r[2],
            "id_departamento": r[3],
            "departamento": r[4]
        }
        for r in rows
    ])


# =========================
# INICIAR SERVIDOR
# =========================
if __name__ == "__main__":
    app.run(debug=True, port=5000)