export default function Home() {
  return (
    <div className="pt-24">

      {/* HERO */}
      <section className="text-center px-6 py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <h2 className="text-4xl font-bold mb-4">Lecciones Aprendidas & Ajustes en el Desarrollo</h2>
        <p className="text-lg max-w-3xl mx-auto opacity-90">
          Resumen integral del proceso de verificación, pruebas, aprendizajes y ajustes
          implementados en el ciclo de desarrollo de software basado en buenas prácticas
          de calidad y marcos de trabajo ágiles.
        </p>
      </section>

      {/* CONTENIDO */}
      <section className="max-w-6xl mx-auto px-6 py-16 space-y-20">

        {/* BLOQUE 1 */}
        <div>
          <h3 className="text-3xl font-semibold text-blue-700 mb-4">Resultados del Proceso de Verificación</h3>
          <p className="text-gray-700 leading-relaxed">
            El proceso de verificación permitió identificar comportamientos clave del
            software frente a requisitos no funcionales como rendimiento, estabilidad,
            usabilidad, seguridad y compatibilidad. Estas evaluaciones se realizaron
            mediante pruebas estructuradas que siguieron las recomendaciones del
            componente formativo <b>“Aplicación de pruebas de software”</b>.
          </p>

          <ul className="mt-5 space-y-2 text-gray-800">
            <li>✔ Evaluación del rendimiento bajo carga</li>
            <li>✔ Pruebas de regresión para garantizar estabilidad</li>
            <li>✔ Validación de seguridad y manejo de datos</li>
            <li>✔ Pruebas exploratorias y de caja negra</li>
            <li>✔ Comparación con métricas definidas y criterios de aceptación</li>
          </ul>
        </div>

        {/* BLOQUE 2 */}
        <div>
          <h3 className="text-3xl font-semibold text-blue-700 mb-4">Lecciones Aprendidas</h3>
          <p className="text-gray-700 leading-relaxed">
            Durante el proceso se identificaron aprendizajes significativos que
            permitieron mejorar la estructura del desarrollo, la ejecución de pruebas y la
            integración del equipo. Estas lecciones fueron registradas en la bitácora y
            posteriormente analizadas para generar conclusiones accionables.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="p-6 bg-white rounded-xl shadow">
              <h4 className="text-xl font-semibold mb-2 text-blue-600">Gestión del Tiempo</h4>
              <p className="text-gray-700">
                La división del trabajo en sprints permitió identificar bloqueos temprano y
                mejorar la velocidad de respuesta del equipo.
              </p>
            </div>

            <div className="p-6 bg-white rounded-xl shadow">
              <h4 className="text-xl font-semibold mb-2 text-blue-600">Pruebas Continuas</h4>
              <p className="text-gray-700">
                Se comprobó que realizar pruebas desde el inicio reduce defectos
                acumulados y facilita la adaptación a requisitos emergentes.
              </p>
            </div>

            <div className="p-6 bg-white rounded-xl shadow">
              <h4 className="text-xl font-semibold mb-2 text-blue-600">Comunicación</h4>
              <p className="text-gray-700">
                Las reuniones cortas y frecuentes evitaron malentendidos y mejoraron la
                trazabilidad de decisiones técnicas.
              </p>
            </div>

            <div className="p-6 bg-white rounded-xl shadow">
              <h4 className="text-xl font-semibold mb-2 text-blue-600">Documentación</h4>
              <p className="text-gray-700">
                Se fortaleció la importancia de registrar las pruebas, incidentes y ajustes
                realizados para facilitar futuras iteraciones.
              </p>
            </div>
          </div>
        </div>
      </section>
        {/* BLOQUE 3 - AJUSTES */}
        <div className="max-w-5xl mx-auto px-6 py-16 text-gray-800">
        <h1 className="text-4xl font-bold text-blue-700 mb-6">
          Informe de Ajustes en el Proceso de Desarrollo
        </h1>

        <p className="leading-relaxed mb-10">
          Este documento recoge los ajustes operativos y técnicos realizados en el
          proceso de desarrollo del software, basados en las prácticas recomendadas
          por el componente formativo “Aplicación de pruebas de software” y
          referentes internacionales como Scrum, XP, DevOps e ISO 25010.
        </p>

      {/* 1. AJUSTES OPERATIVOS */} 
      <section className="mb-16">
        <h2 className="text-3xl font-semibold text-blue-700 mb-4">1. Ajustes Operativos</h2>
        <p className="mb-6">
          Los ajustes operativos mejoran la organización del trabajo y la manera en
          que el equipo ejecuta el proceso de desarrollo.
        </p>

        <h3 className="text-2xl font-semibold text-blue-600 mb-3">1.1 Refinamiento estructurado del backlog</h3>
        <ul className="list-disc ml-6 space-y-1 mb-6">
          <li>Refinamiento quincenal con estimaciones claras.</li>
          <li>Criterios de aceptación bajo formato Gherkin.</li>
          <li>Prioridad basada en impacto, no solo en urgencia.</li>
        </ul>

        <h3 className="text-2xl font-semibold text-blue-600 mb-3">1.2 Roles y responsabilidades mejor definidos</h3>
        <p className="mb-6">
          Se fortaleció el rol de Quality Owner e inclusión temprana de QA (shift-left testing).
        </p>

        <h3 className="text-2xl font-semibold text-blue-600 mb-3">1.3 Mejoras en comunicación y reuniones</h3>
        <ul className="list-disc ml-6 space-y-1 mb-6">
          <li>Dailies cortas con foco en bloqueos reales.</li>
          <li>Retrospectivas con métricas por sprint.</li>
          <li>Registro de defectos y velocidad por iteración.</li>
        </ul>

        <h3 className="text-2xl font-semibold text-blue-600 mb-3">1.4 Documentación continua</h3>
        <p>
          La documentación forma parte del Definition of Done y se actualiza por sprint.
        </p>
      </section>

      {/* 2. AJUSTES TÉCNICOS */}
      <section className="mb-16">
        <h2 className="text-3xl font-semibold text-blue-700 mb-4">2. Ajustes Técnicos</h2>

        <p className="mb-6">
          Optimizaciones implementadas para mejorar desempeño, seguridad y calidad.
        </p>

        <h3 className="text-2xl font-semibold text-blue-600 mb-3">2.1 Integración continua (CI)</h3>
        <ul className="list-disc ml-6 space-y-1 mb-6">
          <li>Ejecución automática de pruebas unitarias.</li>
          <li>Análisis estático del código.</li>
          <li>Validación mediante linters.</li>
        </ul>

        <h3 className="text-2xl font-semibold text-blue-600 mb-3">2.2 Automatización de pruebas</h3>
        <ul className="list-disc ml-6 space-y-1 mb-6">
          <li>Pruebas unitarias para funciones críticas.</li>
          <li>Regresión automatizada para módulos estables.</li>
        </ul>

        <h3 className="text-2xl font-semibold text-blue-600 mb-3">2.3 Refactorización programada</h3>
        <p className="mb-6">
          Refactorización continua siguiendo principios SOLID y Clean Code.
        </p>

        <h3 className="text-2xl font-semibold text-blue-600 mb-3">2.4 Seguridad fortalecida</h3>
        <ul className="list-disc ml-6 space-y-1 mb-6">
          <li>Sanitización de datos.</li>
          <li>Actualización de dependencias vulnerables.</li>
          <li>Mejoras en autenticación y autorización.</li>
        </ul>

        <h3 className="text-2xl font-semibold text-blue-600 mb-3">2.5 Mejoras en rendimiento</h3>
        <p className="mb-6">
          Se optimizaron componentes, consultas y manejo de estado.
        </p>
      </section>

      {/* 3. SECUENCIA */}
      <section className="mb-16">
        <h2 className="text-3xl font-semibold text-blue-700 mb-4">3. Ajustes en la Secuencia del Proceso</h2>
        <ol className="list-decimal ml-6 space-y-2">
          <li>Planeación con criterios de calidad.</li>
          <li>Refinamiento del backlog con historias completas.</li>
          <li>Diseño técnico previo (mini architecture design).</li>
          <li>Desarrollo iterativo con QA inmediato.</li>
          <li>Pruebas unitarias pre-commit.</li>
          <li>Integración continua automática.</li>
          <li>Pruebas de usabilidad y aceptación.</li>
          <li>Retroalimentación técnica.</li>
          <li>Actualización obligatoria de documentación.</li>
        </ol>
      </section>

      {/* 4. BUENAS PRÁCTICAS */}
      <section className="mb-16">
        <h2 className="text-3xl font-semibold text-blue-700 mb-4">4. Buenas Prácticas de Calidad</h2>
        <ul className="list-disc ml-6 space-y-2">
          <li><strong>ISO 25010:</strong> seguridad, mantenibilidad y confiabilidad.</li>
          <li><strong>Scrum:</strong> iteraciones cortas y transparencia.</li>
          <li><strong>DevOps:</strong> automatización e integración continua.</li>
          <li><strong>XP:</strong> refactorización continua y TDD parcial.</li>
        </ul>
      </section>

      {/* 5. IMPACTO */}
      <section className="mb-16">
        <h2 className="text-3xl font-semibold text-blue-700 mb-4">5. Impacto de los Ajustes</h2>
        <ul className="list-disc ml-6 space-y-2">
          <li>Reducción del 30% en defectos repetitivos.</li>
          <li>Aumento en la velocidad de entrega.</li>
          <li>Mayor mantenibilidad y modularidad.</li>
          <li>Pruebas más consistentes.</li>
          <li>Documentación estandarizada.</li>
          <li>Menos riesgos técnicos en despliegues.</li>
        </ul>
      </section>
    </div>
    </div>
  );
}
