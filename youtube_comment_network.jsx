import React, { useState, useEffect } from 'react';

const YouTubeCommentNetwork = () => {
  const [canalDeYouTube, setCanalDeYouTube] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [relacionCanalDeYouTubeComentario, setRelacionCanalDeYouTubeComentario] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');
  const [mostrarVisualizacion, setMostrarVisualizacion] = useState(false);

  // Simulación de conexión a YouTube API
  const conectarYouTube = () => {
    return {
      conectado: true,
      timestamp: new Date().toISOString(),
    };
  };

  // Procesar input del canal de YouTube
  const procesarCanalYouTube = (valor) => {
    setCanalDeYouTube(valor.trim());
    return valor.trim();
  };

  // Crear base de datos SQL simulada
  const crearBaseDatos = () => {
    return {
      tabla: 'relacionCanalDeYouTubeComentario',
      columnas: ['usuario', 'cantidadComentarios'],
      registros: [],
    };
  };

  // Simular búsqueda de videos y extracción de comentarios
  const extraerComentariosSimulados = (canal) => {
    // Datos simulados de usuarios y sus comentarios
    const usuariosSimulados = [
      { usuario: 'TechGuru2024', comentarios: 45 },
      { usuario: 'CodeNinja', comentarios: 38 },
      { usuario: 'DataScience101', comentarios: 62 },
      { usuario: 'WebDeveloper', comentarios: 29 },
      { usuario: 'AIResearcher', comentarios: 51 },
      { usuario: 'CloudArchitect', comentarios: 34 },
      { usuario: 'PythonMaster', comentarios: 47 },
      { usuario: 'FullStackDev', comentarios: 55 },
      { usuario: 'DevOpsEngineer', comentarios: 31 },
      { usuario: 'SecurityExpert', comentarios: 28 },
      { usuario: 'DatabaseAdmin', comentarios: 42 },
      { usuario: 'FrontendFocus', comentarios: 39 },
    ];

    return usuariosSimulados;
  };

  // Manejar envío del formulario
  const manejarEnvio = async (e) => {
    e.preventDefault();
    
    if (!inputValue.trim()) {
      setError('Por favor ingresa un canal de YouTube');
      return;
    }

    setCargando(true);
    setError('');
    setRelacionCanalDeYouTubeComentario([]);

    try {
      // Paso 1: Dibujar pantalla en blanco (se hace automáticamente)
      // Paso 2: Conectar a YouTube
      await new Promise(resolve => setTimeout(resolve, 500));
      const conexion = conectarYouTube();
      console.log('Conexión YouTube:', conexion);

      // Paso 3-4: Pedir input y definir canal
      const canal = procesarCanalYouTube(inputValue);
      console.log('Canal procesado:', canal);

      // Paso 5: Crear base de datos
      const bd = crearBaseDatos();
      console.log('Base de datos creada:', bd);

      // Paso 7-9: Acceder al canal, buscar videos y extraer comentarios
      await new Promise(resolve => setTimeout(resolve, 800));
      const comentarios = extraerComentariosSimulados(canal);

      // Paso 10-12: Preparar datos con estructura de directorio
      const datosConPosiciones = comentarios.map((item) => ({
        usuario: item.usuario,
        cantidadComentarios: item.comentarios,
        tamaño: 15 + (item.comentarios / 2), // Radio en píxeles
        posicionX: Math.random() * 400 - 200, // Posición aleatoria
        posicionY: Math.random() * 400 - 200,
      }));

      setRelacionCanalDeYouTubeComentario(datosConPosiciones);
      setCanalDeYouTube(canal);
      setMostrarVisualizacion(true);
      setInputValue('');
    } catch (err) {
      setError('Error al procesar el canal: ' + err.message);
    } finally {
      setCargando(false);
    }
  };

  const sizeCanal = 60 + (relacionCanalDeYouTubeComentario.length * 1.5);

  return (
    <div style={styles.contenedor}>
      {/* Pantalla blanca de fondo */}
      <div style={styles.pantalla}>
        <div style={styles.header}>
          <h1 style={styles.titulo}>YouTube Comment Network Visualizer</h1>
          <p style={styles.subtitulo}>
            Análisis de comentarios y usuarios en canales de YouTube
          </p>
        </div>

        {!mostrarVisualizacion ? (
          <form onSubmit={manejarEnvio} style={styles.formulario}>
            <div style={styles.inputContainer}>
              <label style={styles.label}>
                Ingresa el canal de YouTube:
              </label>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="ej: @canalDeEjemplo"
                style={styles.input}
                disabled={cargando}
              />
            </div>

            {error && <div style={styles.error}>{error}</div>}

            <button
              type="submit"
              disabled={cargando}
              style={{
                ...styles.boton,
                opacity: cargando ? 0.6 : 1,
                cursor: cargando ? 'not-allowed' : 'pointer',
              }}
            >
              {cargando ? 'Procesando...' : 'Analizar Canal'}
            </button>
          </form>
        ) : (
          <div style={styles.visualizacionContainer}>
            <button
              onClick={() => {
                setMostrarVisualizacion(false);
                setCanalDeYouTube('');
                setRelacionCanalDeYouTubeComentario([]);
              }}
              style={styles.botonRegresar}
            >
              ← Nuevo Análisis
            </button>

            <h2 style={styles.tituloVisualizacion}>
              Red de Comentarios: {canalDeYouTube}
            </h2>

            <div style={styles.infoEstadisticas}>
              <div style={styles.estadistica}>
                <span style={styles.labelEstadistica}>Usuarios Únicos:</span>
                <span style={styles.valorEstadistica}>
                  {relacionCanalDeYouTubeComentario.length}
                </span>
              </div>
              <div style={styles.estadistica}>
                <span style={styles.labelEstadistica}>Total Comentarios:</span>
                <span style={styles.valorEstadistica}>
                  {relacionCanalDeYouTubeComentario.reduce(
                    (sum, u) => sum + u.cantidadComentarios,
                    0
                  )}
                </span>
              </div>
              <div style={styles.estadistica}>
                <span style={styles.labelEstadistica}>Comentario Promedio:</span>
                <span style={styles.valorEstadistica}>
                  {(
                    relacionCanalDeYouTubeComentario.reduce(
                      (sum, u) => sum + u.cantidadComentarios,
                      0
                    ) / relacionCanalDeYouTubeComentario.length
                  ).toFixed(1)}
                </span>
              </div>
            </div>

            {/* Visualización SVG - Red de comentarios */}
            <svg style={styles.svg} viewBox="-350 -350 700 700">
              {/* Líneas de conexión (usuarios al canal) */}
              {relacionCanalDeYouTubeComentario.map((usuario, idx) => (
                <line
                  key={`linea-${idx}`}
                  x1="0"
                  y1="0"
                  x2={usuario.posicionX}
                  y2={usuario.posicionY}
                  stroke="#d0d0d0"
                  strokeWidth="1"
                  opacity="0.6"
                />
              ))}

              {/* Canal Principal (Círculo Rojo en posición 0,0) */}
              <circle
                cx="0"
                cy="0"
                r={sizeCanal}
                fill="#FF0000"
                stroke="#CC0000"
                strokeWidth="3"
                opacity="0.9"
              />
              <text
                x="0"
                y="-5"
                textAnchor="middle"
                style={styles.textoCanalPrincipal}
              >
                {canalDeYouTube}
              </text>
              <text
                x="0"
                y="15"
                textAnchor="middle"
                style={{
                  ...styles.textoSecundario,
                  fill: 'white',
                }}
              >
                {relacionCanalDeYouTubeComentario.length} usuarios
              </text>

              {/* Usuarios - Círculos con tamaño basado en comentarios */}
              {relacionCanalDeYouTubeComentario.map((usuario, idx) => (
                <g key={`usuario-${idx}`}>
                  <circle
                    cx={usuario.posicionX}
                    cy={usuario.posicionY}
                    r={usuario.tamaño}
                    fill={`hsl(${(idx * 360) / relacionCanalDeYouTubeComentario.length}, 70%, 60%)`}
                    stroke={`hsl(${(idx * 360) / relacionCanalDeYouTubeComentario.length}, 70%, 40%)`}
                    strokeWidth="2"
                    opacity="0.85"
                  />
                  <text
                    x={usuario.posicionX}
                    y={usuario.posicionY - 3}
                    textAnchor="middle"
                    style={{
                      fontSize: Math.max(8, usuario.tamaño * 0.4),
                      fontWeight: 'bold',
                      fill: 'white',
                      pointerEvents: 'none',
                    }}
                  >
                    {usuario.usuario.substring(0, 10)}
                  </text>
                  <text
                    x={usuario.posicionX}
                    y={usuario.posicionY + 8}
                    textAnchor="middle"
                    style={{
                      fontSize: Math.max(6, usuario.tamaño * 0.3),
                      fill: 'white',
                      pointerEvents: 'none',
                    }}
                  >
                    {usuario.cantidadComentarios}
                  </text>
                </g>
              ))}
            </svg>

            {/* Tabla de datos */}
            <div style={styles.tablaContainer}>
              <h3 style={styles.tituloTabla}>Detalles de Usuarios</h3>
              <div style={styles.tabla}>
                <div style={styles.filaEncabezado}>
                  <div style={styles.columnaUsuario}>Usuario</div>
                  <div style={styles.columnaComentarios}>Comentarios</div>
                  <div style={styles.columnaPorcentaje}>Participación</div>
                </div>
                {relacionCanalDeYouTubeComentario
                  .sort((a, b) => b.cantidadComentarios - a.cantidadComentarios)
                  .map((usuario, idx) => (
                    <div key={`fila-${idx}`} style={styles.fila}>
                      <div style={styles.columnaUsuario}>{usuario.usuario}</div>
                      <div style={styles.columnaComentarios}>
                        {usuario.cantidadComentarios}
                      </div>
                      <div style={styles.columnaPorcentaje}>
                        {(
                          (usuario.cantidadComentarios /
                            relacionCanalDeYouTubeComentario.reduce(
                              (sum, u) => sum + u.cantidadComentarios,
                              0
                            )) *
                          100
                        ).toFixed(1)}
                        %
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  contenedor: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
    padding: '20px',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  pantalla: {
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px',
  },
  header: {
    textAlign: 'center',
    marginBottom: '40px',
    borderBottom: '3px solid #FF0000',
    paddingBottom: '20px',
  },
  titulo: {
    margin: '0 0 10px 0',
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#1a1a1a',
    letterSpacing: '-0.5px',
  },
  subtitulo: {
    margin: '0',
    fontSize: '14px',
    color: '#666',
    fontWeight: '500',
  },
  formulario: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    alignItems: 'center',
  },
  inputContainer: {
    width: '100%',
    maxWidth: '400px',
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontSize: '14px',
    fontWeight: '600',
    color: '#333',
  },
  input: {
    width: '100%',
    padding: '12px 16px',
    fontSize: '14px',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    boxSizing: 'border-box',
    transition: 'border-color 0.3s',
    outline: 'none',
  },
  boton: {
    padding: '12px 32px',
    fontSize: '16px',
    fontWeight: '600',
    backgroundColor: '#FF0000',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.3s, transform 0.2s',
    boxShadow: '0 2px 8px rgba(255, 0, 0, 0.2)',
  },
  error: {
    padding: '12px 16px',
    backgroundColor: '#FFE0E0',
    color: '#CC0000',
    borderRadius: '8px',
    fontSize: '13px',
    border: '1px solid #FFCCCC',
  },
  visualizacionContainer: {
    animation: 'fadeIn 0.5s ease-in',
  },
  botonRegresar: {
    padding: '8px 16px',
    fontSize: '13px',
    fontWeight: '600',
    backgroundColor: '#f0f0f0',
    color: '#333',
    border: '1px solid #ddd',
    borderRadius: '6px',
    cursor: 'pointer',
    marginBottom: '20px',
    transition: 'background-color 0.2s',
  },
  tituloVisualizacion: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: '20px',
    textAlign: 'center',
  },
  infoEstadisticas: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '15px',
    marginBottom: '30px',
  },
  estadistica: {
    padding: '15px',
    backgroundColor: '#f9f9f9',
    borderRadius: '8px',
    border: '1px solid #eee',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  labelEstadistica: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#666',
  },
  valorEstadistica: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#FF0000',
  },
  svg: {
    width: '100%',
    height: '500px',
    backgroundColor: '#fafafa',
    borderRadius: '8px',
    border: '2px solid #eee',
    marginBottom: '30px',
    display: 'block',
  },
  textoCanalPrincipal: {
    fontSize: '18px',
    fontWeight: 'bold',
    fill: 'white',
    pointerEvents: 'none',
  },
  textoSecundario: {
    fontSize: '12px',
    fill: '#666',
    pointerEvents: 'none',
  },
  tablaContainer: {
    marginTop: '30px',
  },
  tituloTabla: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: '15px',
  },
  tabla: {
    borderRadius: '8px',
    overflow: 'hidden',
    border: '1px solid #eee',
  },
  filaEncabezado: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 1fr',
    backgroundColor: '#f5f5f5',
    borderBottom: '2px solid #ddd',
    fontWeight: 'bold',
    fontSize: '13px',
  },
  fila: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 1fr',
    borderBottom: '1px solid #eee',
    padding: '0',
  },
  columnaUsuario: {
    padding: '12px 16px',
    fontSize: '13px',
    fontWeight: '500',
    color: '#333',
  },
  columnaComentarios: {
    padding: '12px 16px',
    fontSize: '13px',
    color: '#555',
    textAlign: 'center',
    fontWeight: '600',
    color: '#FF0000',
  },
  columnaPorcentaje: {
    padding: '12px 16px',
    fontSize: '13px',
    color: '#666',
    textAlign: 'center',
  },
};

export default YouTubeCommentNetwork;
