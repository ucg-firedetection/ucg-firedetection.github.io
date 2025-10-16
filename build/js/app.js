const secciones = {
    seccion0: `
        <h2>Beca Leonardo</h2>
        <div class="linea-separador"></div>
        <div class="linea-separador"></div>
        <p>Las Becas Leonardo de la Fundación BBVA están destinadas a apoyar el trabajo de investigadores y creadores culturales que, encontrándose en estadios intermedios de su carrera, se caractericen por una trayectoria científica, tecnológica o cultural altamente innovadora.</p>
        <p>Al dotar a estas becas con el nombre propio de Leonardo da Vinci se quiere enfatizar los atributos característicos de esa figura universal de la cultura, destacadamente la pasión por el conocimiento, la apertura y exploración de nuevos campos y problemas, la interacción entre trabajo teórico y observacional o experimental, así como el diálogo y realimentación entre los dominios de las ciencias de la naturaleza y de la vida, la tecnología, las humanidades y las artes.</p>
        <p>En correspondencia con su nombre, las «Becas Leonardo» se dirigen a facilitar el desarrollo de proyectos individuales que aborden facetas significativas y novedosas de objetos y cuestiones científicas, tecnológicas y culturales del presente, elegidas libremente por sus autores.</p>
        <p>Para más información: becas-leonardo@fbbva.es.</p>
    `,
    seccion1: `
        <h2>UCG-FireDetection: Unidad de Cambio Global en la detección, evaluación y protección de ecosistemas frente a incendios forestales mediante el uso de Teledetección</h2>
        <div class="linea-separador"></div>
        <div class="linea-separador"></div>
        <p>Los incendios forestales son uno de los problemas más importantes en España. En esta zona geográfica, los veranos son cada vez más calurosos y secos, y el aumento de los combustibles fósiles está provocando un aumento significativo de la superficie afectada por los incendios, produciendo graves pérdidas ambientales y económicas, así como un aumento de las emisiones de CO<sub>2</sub> y su consiguiente impacto en el calentamiento global. Nos encontramos en un marco histórico, donde la preocupación por la naturaleza es básica en cualquier política territorial. En este sentido, los incendios forestales se presentan como un fenómeno con graves repercusiones, cuya preocupación ha provocado que una problemática forestal afecte a otras muchas áreas (ambiental, agrícola, seguridad, …).</p>
        <p>Las metodologías relacionadas con el cartografiado y análisis de zonas quemadas, previas a las nuevas tecnologías, se caracterizaban por su lentitud y coste. Sin embargo, se ha demostrado que los datos satelitales son la única manera de monitorear las superficies quemadas a escala regional o global. Además, estos datos permiten realizar estimaciones rápidas, fiables y económicas para planificar los trabajos de restauración. El proyecto UCG-FireDetection ofrece una novedosa metodología para el estudio de las áreas quemadas y severidad ocasionadas por incendios forestales ocurridos en España. Además, se evaluarán los efectos del fuego en el suelo (riesgo de erosión), el desarrollo de la vegetación a posteriori y los niveles de gases generados tras la ocurrencia de un incendio. Se incorporarán conocimientos relacionados con el mundo de la Teledetección (imágenes de satélite, LiDAR) y datos medidos in situ (parcelas in situ, medidas radiométricas), para generar una gestión anticipada optimizada. Todos los resultados obtenidos se basarán en imágenes de libre acceso y adaptables fácilmente a cualquier Sistema de Información Geográfica (SIG).</p>
    `,
    seccion2: `
        <h2>Unidad de Cambio Global</h2>
        <div class="linea-separador"></div>
        <div class="linea-separador"></div>
        <p>La Unidad de Cambio Global (UCG) es un grupo de investigación de la Universidad de Valencia desde 1996, año de su creación por su actual director, José A. Sobrino, catedrático en Física de la Tierra.</p>
        <p>La UCG enfoca sus investigaciones a los cambios que afectan nuestro planeta, analizados gracias a la teledetección y al tratamiento de imágenes. El propósito de este grupo de investigación es el desarrollo de algoritmos operacionales para estimar varios parámetros biofísicos (Temperatura de Superficie Terrestre, Temperatura de Superficie del Mar, emisividad de la superficie, albedo, inercia térmica, evapotranspiratión, radiación, contenido total de la atmósfera en vapor de agua, etc), así como el estudio de su evolución reciente. Para ello, se usan diferentes instrumentos abordo de plataformas científicas (AVHRR, TM, AATSR, MODIS, SEVIRI, METOP, ASTER, S2, VIIRS) y abordo de aviones (DAIS, AHS, etc.).</p>
        <p>Además, la UCG organiza y lleva a cabo regularmente campañas de medida para caracterizar los diferentes parámetros mencionados anteriormente gracias a radiómetros, cámaras térmicas y otros instrumentos propios. Finalmente, la UCG caracteriza en continuo varios lugares de la Penísula Ibérica a través de sus diferentes estaciones de medida permanentes, con fines de calibración y validación de los parámetros anteriores.</p>
        <section class="ficha-producto--apps">
            <a href="https://www.uv.es/ucg/index2.html" target="_blank" class="geoportal_boton">
                <div class="geoportal_boton--txt">Web de la UCG</div>
            </a>
        </section>
    `,
    seccion3: `
        <h2>Área quemada y severidad</h2>
        <div class="linea-separador"></div>
        <div class="linea-separador"></div>
        <p>La siguiente aplicación utiliza la metodología desarrollada y validada por la Unidad de Cambio Global (UCG) para calcular el área quemada y la severidad del incendio. Para ello, se emplean imágenes Sentinel-2 (Level-2A) con una resolución de 20 m, corregidas atmosféricamente (herramienta sen2cor) y usando la banda SLC (Figura 1)<span class="sup">1</span>, se eliminan todos los píxeles que no son “Dark Area Pixels”, “Vegetation”, “Not vegetated” o “Unclassified”.</p>
        <img src="./build/img/quemada1.png" alt="Banda SCL" class="img-alto30">
        <p class="ref_img">Figura 1. Banda SCL, incluida en la carpeta de descarga, donde se clasifican los píxeles de Sentinel-2.</p>
        <p>La Tabla 1, representa toda la información sobre las bandas Sentinel-2. En negrita, se encuentran aquellas bandas utilizadas en el estudio de los incendios forestales.</p>
        <p class="ref_tabla">Tabla 1. Información espectral y espacial de las bandas Sentinel-2. En negrita, se encuentran las bandas utilizadas en el estudio de los incendios forestales. Las siglas RE, NIR y SWIR, hacen referencia a las bandas “Red Edge”, “Near InfraRed” y Short Wave InfraRed”.</p>
        <img src="./build/img/quemada2.PNG" alt="Bandas Sentinel-2" class="img-alto50">
        <p>Para calcular el área total quemada se aplicó el índice dNBR2 (Ecuación 1)<span class="sup">2</span>, restando el NBR2 antes del incendio y el después. Se consideró área quemada el área con valores de dNBR2 superiores a 0.10, de acuerdo a:</p>
        <img src="./build/img/quemada3.PNG" alt="Ecuación NBR2 y dNBR2" class="img-alto15">
        <p>Una vez identificada el área de interés, se realizó una clasificación de la vegetación en base al índice Normalized Difference Vegetation Index (NDVI) (Ecuación 2)<span class="sup">3</span>. De hecho, el NDVI se utiliza para cuantificar el verdor de la vegetación y es útil para comprender la densidad de la vegetación y evaluar los cambios en la salud de las plantas.</p>
        <img src="./build/img/quemada4.PNG" alt="Ecuación NDVI" class="img-alto10">
        <p>En particular, se utilizaron específicos rangos de valores para definir la vegetación como de baja densidad, densidad mixta y completamente densa, como se muestra en la Tabla 2. Además, se han enmascarado todos los píxeles con valores NDVI inferiores a 0, para eliminar zonas de agua, que pueden producir ruido en el producto final.</p>
        <p class="ref_tabla">Tabla 2. Clasificación de la densidad de vegetación en función de los valores de NDVI (Ecuación 2).</p>
        <img src="./build/img/quemada5.PNG" alt="Clasificación NDVI" class="img-alto15">
        <p>En áreas de baja densidad de vegetación se aplicó el índice Burned Area Index for Sentinel-2 (BAIS2)<span class="sup">4</span> (Ecuación 3), donde había vegetación mixta se aplicó el NBR (Ecuación 4)<span class="sup">5</span> y en las áreas que tenían una alta densidad de vegetación, se aplicó el índice NBR3 (Ecuación 5)<span class="sup">2</span>. La elección de los índices se hizo en base a cuál tenía mayor índice de separabilidad para una determinada densidad de vegetación.</p>
        <img src="./build/img/quemada6.PNG" alt="Ecuación BAIS2" class="img-alto10">
        <img src="./build/img/quemada7.PNG" alt="Ecuación NBR" class="img-alto9">
        <img src="./build/img/quemada8.PNG" alt="Ecuación NBR3" class="img-alto9">
        <p>De esta forma, para cada índice se establece unos límites que definen el nivel de severidad del incendio, como se muestra en la Tabla 3.</p>
        <p class="ref_tabla">Tabla 3. Umbrales utilizados para cada grado de severidad (Baja, Moderada y Alta) en función de la densidad de vegetación existente (Tabla 2).</p>
        <img src="./build/img/quemada9.PNG" alt="Umbrales severidad" class="img-alto20">
        <div class="linea-separador"></div>
        <div class="linea-separador"></div>
        <p class="subtitulo">Resultados:</p>
        <p>La Figura 2 representa la severidad del fuego, aplicando la metodología UCG, de los incendios ocurridos en la provincia de Ourense en agosto de 2025. Para su obtención se emplearon imágenes antes y después de la ocurrencia de los incendios (1 de agosto y 5 de septiembre 2025), en cuatro teselas diferentes de Sentinel-2 (toda la provincia de Ourense; teselas Sentinel-2: 29TPG, 29TNG, 29TPH y 29 TNH. Se estimó un área quemada de 98095.92 Ha, siendo 10267 Ha severidad baja (10.6%), 28923.96 Ha severidad moderada (22.2%) y 63957.28 Ha severidad alta (67.2%). Esto resultados concluyen que los incendios de Ourense ocurrido en agosto calcinaron el 13.5% de toda la provincia de Ourense (aproximadamente el 10% de toda la superficie forestal de la provincia).</p>
        <img src="./build/img/quemada10.png" alt="Mapa de severidad" class="img-alto60">
        <p class="ref_img">Figura 2. Mapa de severidad de los incendios de Ourense (Galicia) ocurridos en agosto 2025 y utilizando imágenes Sentinel-2 del día 1 de agosto (antes) y 5 de septiembre (después).</p>
        <div class="linea-separador"></div>
        <div class="linea-separador"></div>
        <p class="subtitulo">Limitaciones:</p>
        <p>A pesar de los resultados satisfactorios obtenidos, deben considerarse algunas limitaciones. En primer lugar, todos los análisis se basaron en incendios forestales ocurridos en España, la mayoría de ellos en Galicia, lo que limita la aplicabilidad de la metodología a otras regiones<span class="sup">6</span>. En segundo lugar, las campañas de campo se realizaron con ciertas restricciones, principalmente debidas a la topografía del terreno y a las condiciones meteorológicas. Además, dado que las parcelas de campo se seleccionaron visualmente siguiendo el protocolo de Ruiz-Gallardo et al. (2004)<span class="sup">7</span>, solo se consideraron válidas aquellas que representaban claramente una de las cuatro clases de severidad (nula, baja, moderada o alta).</p>
    `,
    seccion4: `
        <h2>Severidad del fuego en el suelo</h2>
        <div class="linea-separador"></div>
        <div class="linea-separador"></div>
        <p>Este trabajo representa la primera aplicación de mediciones radiométricas convolucionadas con datos de teledetección para generar mapas de severidad de incendios en suelos<span class="sup">8, 9, 10</span>. La originalidad radica en el uso combinado de espectroradiómetros de campo y laboratorio con convolución a bandas satelitales de Sentinel-2, algo inédito hasta la fecha en el ámbito del suelo. Aunque existen numerosos estudios que emplean índices derivados de satélite (como NBR, dNBR o NDWI) o sensores instalados en UAVs, este trabajo introduce por primera vez una metodología centrada en radiometría de suelo posincendio.</p>
        <p>En trabajos previos, se hace referencia al Composite Burn Index (CBI), un índice muy extendido para relacionar parcelas de campo con teledetección. Sin embargo, la literatura científica subraya que vegetación y suelo deben analizarse por separado, ya que la respuesta al fuego difiere significativamente entre ambos. En esta línea, se destacan metodologías que proponen clasificaciones específicas para el suelo basadas en métricas como: color superficial, profundidad y estructura del horizonte, estado de las raíces o repelencia al agua, entre otros. Este enfoque rápido y operativo se ajusta mejor al objetivo de evaluar el daño directo sobre el suelo<span class="sup">11</span>.</p>
        <div class="linea-separador"></div>
        <div class="linea-separador"></div>
        <p class="subtitulo">Resultados:</p>
        <p><span class="bold">- Emisividad térmica (CIMEL CE-312):</span> Se observaron diferencias claras entre niveles de severidad. Sin embargo, la baja resolución de los satélites térmicos actuales (ej. ASTER: 90 m) impide validar su uso operativo en la escala de parcelas. Se plantea como línea futura el uso de misiones de nueva generación como Copernicus LSTM.</p>
        <p><span class="bold">- Reflectancia espectral (ASD FieldSpec®):</span> Las mayores diferencias entre niveles de severidad se localizaron en las regiones NIR (Infrarrojo cercano) y SWIR (Infrarrojo de onda corta). Los experimentos de laboratorio mostraron mayor capacidad discriminante que las mediciones de campo, debido a la eliminación de interferencias externas (sombra, pendiente, viento). Ambas condiciones fueron adecuadas para convolucionar los espectros con Sentinel-2, que finalmente se seleccionó sobre Landsat por su mejor resolución espacial, espectral y temporal (Ver Figura 1).</p>
        <img src="./build/img/severidad1.png" alt="Mediciones ASD" class="img-alto40">
        <p class="ref_img">Figura 1. Mediciones de ASD de laboratorio convolucionadas a la configuración de bandas espectrales de Sentinel-2 utilizando la función de respuesta espectral de Sentinel-2.</p>
        <p><span class="bold">- Índices espectrales y clasificación de severidad:</span> Tras la aplicación del filtro de convolución de Sentinel-2, se generó una lista de índices espectrales relevantes en estudios de incendios y suelos. Entre ellos destacan aquellos que integran NIR y SWIR, pero también se comprobó la importancia de la banda azul para reducir interferencias atmosféricas y detectar cambios en clorofila (ver Ecuación 1).</p>
        <img src="./build/img/severidad2.PNG" alt="Ecuación IOR" class="img-alto10">
        <p>La selección de los índices más eficaces se realizó mediante el Índice de Separabilidad Ponderado (SIw), reteniendo únicamente los que mostraron SIw ≥ 1. De todos ellos, el Iron Oxide Ratio (IOR)<span class="sup">12</span> fue el más robusto (Ver Tabla 1).</p>
        <p class="ref_tabla">Tabla 1. Comparación de índices espectrales para severidad del suelo.</p>
        <img src="./build/img/severidad3.PNG" alt="Índices espectrales" class="img-alto30">
        <p>En términos de sensibilidad y especificidad, el IOR alcanzó: 0.81 en baja severidad, 0.72 en severidad moderada (la clase más difícil de discriminar) y 0.77 en alta severidad.</p>
        <div class="linea-separador"></div>
        <div class="linea-separador"></div>
        <p class="subtitulo">Conclusiones:</p>
        <p>La metodología propuesta es rápida, operativa y de bajo coste, basada en imágenes gratuitas de Sentinel-2 y una única toma posincendio. El IOR se consolida como el mejor predictor de severidad del suelo, al superar en exactitud y robustez a índices clásicos como NBR o NDWI. El uso combinado de bandas NIR, SWIR y azul mejora la precisión de los mapas y reduce los errores derivados de la atmósfera. Los mapas generados son de gran utilidad para gestores forestales, al facilitar la planificación de tareas de restauración y la evaluación de riesgos de erosión posincendio (Figura 2). Se recomienda que en futuros trabajos se incluyan mediciones radiométricas de vegetación sana dentro de áreas quemadas, con el fin de obtener un contexto pre-incendio y mejorar el análisis de cambios. Las misiones de observación de próxima generación, como Copernicus LSTM, permitirán integrar información térmica de alta resolución en estas evaluaciones, ampliando las capacidades de análisis.</p>
        <img src="./build/img/severidad4.png" alt="Mapa severidad" class="img-alto60">
        <p class="ref_img">Figura 2. Ejemplo de mapa severidad en el suelo obtenido mediante los umbrales óptimos del índice espectral IOR centrado en el incendio forestal de San Millao (fecha de campo: 10/09/2020).</p>
        `,
        seccion5: `
        <h2>Biomasa</h2>
        <div class="linea-separador"></div>
        <div class="linea-separador"></div>
        <p>El estudio se desarrolló en matorrales de tojo (Ulex europaeus L.) de Galicia afectados por incendios de alta severidad (2009-2016)<span class="sup">13</span>. Se establecieron 22 parcelas de muestreo distribuidas en cinco áreas experimentales, con edades de rebrote entre 2,5 y 10 años tras el fuego.</p>
        <p><span class="bold">Trabajo de campo y laboratorio:</span></p>
        <ul>
            <li>Transectos de 20 m para estimar cobertura y altura<span class="sup">14</span>.</li>
            <li>Parcelas destructivas de 4 m² para recolectar biomasa aérea, fraccionada por diámetro (0-6, 6-25, 25-75 y >75 mm) y estado (vivo/muerto).</li>
            <li>Biomasa secada en estufa (105 ºC) para obtener peso seco.</li>
        </ul>
        <p><span class="bold">Datos LiDAR:</span></p>
        <ul>
            <li>Vuelos del Plan Básico Autonómico (2019, densidad ≈ 4 puntos/m²).</li>
            <li>Procesados con FUSION: altura media, percentiles, máximos, mínimos.</li>
        </ul>
        <p><span class="bold">Imágenes Sentinel-2:</span></p>
        <ul>
            <li>Nivel 2A (BOA reflectance), corregidas con Sen2Cor.</li>
            <li>Cálculo de índices espectrales: NDVI, NBR, EVI, RVI, SAVI.</li>
        </ul>
        <p><span class="bold">Modelización estadística:</span></p>
        <ul>
            <li>Modelos de regresión múltiple (forma exponencial).</li>
            <li>Evaluación mediante R² ajustado, RMSE y RRMSE.</li>
        </ul>
        <div class="linea-separador"></div>
        <div class="linea-separador"></div>
        <p class="subtitulo">Resultados:</p>
        <p>La cobertura alcanzó valores muy altos (media: 220%), reflejando rápida regeneración tras los incendios. La biomasa aérea total osciló entre 1,1 y 5,9 kg/m², con un 77% de fracción viva. Con respecto a los datos de Sentinel-2, el índice NDVI mostró limitaciones por saturación, mientras que los índices EVI y NBR ofrecieron mejores predicciones de biomasa. Los datos LiDAR demostraron alta capacidad predictiva de variables estructurales verticales, como altura (R²adj = 0,62) y biomasa muerta (R²adj = 0,73). Se demostró que la combinación de datos LiDAR y Sentinel-2 ofrecieron los mejores resultados estadísticos (Ver Tabla 1).</p>
        <p class="ref_tabla">Tabla 1. Comparación de modelos predictivos. Los resultados de RMSE tienen las mismas unidades que las variables. Los resultados RRMSE, están expresados en porcentajes.</p>
        <img src="./build/img/biomasa1.PNG" alt="Modelos predictivos" class="img-alto50">
        <div class="linea-separador"></div>
        <div class="linea-separador"></div>
        <p class="subtitulo">Conclusiones:</p>
        <p>La combinación de LiDAR y Sentinel-2 ofrece los mejores resultados para modelar la estructura posincendio de matorrales de tojo. Los datos Sentinel-2 aportaron sensibilidad espectral y frecuencia temporal, mientras que el LiDAR caracterizó con precisión la estructura vertical<span class="sup">15</span>. Los modelos calculados (Figura 1) permiten estimar con fiabilidad variables clave como la biomasa aérea total, la biomasa viva y muerta, la biomasa fina y la cobertura arbustiva. La metodología tiene gran valor para la gestión posincendio, ya que identifica cargas de combustible y facilita la planificación de medidas de restauración y prevención. Los resultados contribuyen al análisis del papel de los matorrales como reservorios de carbono, sin embargo, se recomienda validar estos modelos en otras comunidades vegetales y diferentes etapas de sucesión posincendio para ampliar su aplicabilidad.</p>
        <img src="./build/img/biomasa2.png" alt="Valores observados y previstos" class="img-alto100">
        <p class="ref_img">Figura 1. Valores observados y previstos de las variables objeto de estudio utilizando métricas LiDAR y Sentinel-2. La línea roja corresponde a la línea diagonal y la línea azul a la línea de tendencia.</p>
    `,
    seccion6: `
        <h2>Contaminación de CO</h2>
        <div class="linea-separador"></div>
        <div class="linea-separador"></div>
        <p>Los incendios forestales no solo destruyen ecosistemas y amenazan comunidades, sino que también liberan grandes cantidades de contaminantes atmosféricos. Entre ellos, el monóxido de carbono (CO) destaca como uno de los principales indicadores de la actividad del fuego y de su impacto en la calidad del aire.</p>
        <p>Mediante datos del satélite Sentinel-5P de la Agencia Espacial Europea (ESA), y su sensor TROPOMI (TROPOspheric Monitoring Instrument), es posible monitorizar en tiempo casi real la concentración de CO en la atmósfera. Este gas, producto de la combustión incompleta de biomasa, se mantiene durante semanas en la troposfera y puede transportarse a grandes distancias, afectando regiones muy alejadas del foco del incendio.</p>
        <p>El análisis conjunto de los niveles de CO y la localización de incendios permite identificar patrones espaciales y temporales entre la contaminación atmosférica y la propagación del fuego. El uso de teledetección facilita así una visión global y precisa del fenómeno, apoyando la gestión del riesgo, la predicción de eventos extremos y la evaluación de sus efectos en la salud y el clima.</p>
        <p>La combinación de observaciones de TROPOMI con otros sensores ópticos y térmicos abre nuevas oportunidades para comprender cómo los incendios modifican la composición atmosférica y cómo la contaminación, a su vez, puede influir en las condiciones que favorecen su aparición.</p>
        <div class="linea-separador"></div>
        <div class="linea-separador"></div>
        <p class="subtitulo">Conclusiones:</p>
        <p>En Europa, casi una de cada diez muertes está relacionada con la contaminación atmosférica, según la Agencia Europea de Medio Ambiente. La teledetección se ha convertido en una herramienta fundamental para el desarrollo de estrategias destinadas a reducir dicha contaminación.</p>
        <p>El satélite Sentinel-5P proporciona información diaria sobre la calidad del aire, la capa de ozono y el cambio climático, lo que permite monitorizar la atmósfera de forma continua y precisa.</p>
        <p>Un ejemplo de su aplicación es el incendio de Montanejos (Comunidad Valenciana, España), ocurrido entre el 23 y el 31 de marzo, que afectó a 4.600 hectáreas (EFFIS) (Figura 1). Dado que el monóxido de carbono (CO) permanece en la atmósfera durante un largo periodo de tiempo, su acumulación tiene un efecto negativo sobre toda la población, especialmente en las personas con problemas respiratorios.</p>
        <div class='img-doble'>
            <img src="./build/img/contaminacion1.gif" alt="Mapa severidad">
            <img src="./build/img/contaminacion3.gif" alt="Mapa severidad">
        </div>
        <p class="ref_img">Figura 1. Incendio de Montanejos (Comunidad Valenciana, España), ocurrido entre el 23 y el 31 de marzo, que afectó a 4.600 hectáreas. A la izquierda, GIF de la evolución del incendio en falso color infrarrojo utilizando imágenes Sentinel-2. A la derecha, GIF de la evolución del incendio a partir de la variable monóxido de carbono (CO, mol/m²) y utilizando los datos TROPOMI (Sentinel-5p).</p>
        <p>La integración de los satélites Sentinel-2 y Sentinel-5P permite estudiar de manera conjunta los efectos atmosféricos y la pérdida de biomasa tras un incendio, proporcionando una visión completa del impacto ambiental y facilitando la toma de decisiones en materia de gestión del riesgo, salud pública y conservación del medio ambiente.</p>
    `,
    seccion7: `
        <h2>Geoportal</h2>
        <div class="linea-separador"></div>
        <div class="linea-separador"></div>
        <p>En esta sección se presenta el Geoportal diseñado por la UCG dentro del proyecto UCG-Fire-Detection, financiado por la Beca Leonardo BBVA. En el siguiente enlace, los usuarios a partir de la definición de un polígono propio, encontraran acceso a mapas de áreas quemadas, severidad del fuego, severidad del fuego en el suelo y los valores máximos de monóxido de carbono generados tras la ocurrencia de un incendio. Además, podrán consultar las estadísticas de área quemada en función del grado de severidad (en hectáreas; 1 Ha = 10000 m²) y descargar el mapa final de severidad en formato “tiff”.</p>
        <section class="ficha-producto--apps">
            <a href="https://valensatproject.users.earthengine.app/view/geoportal" target="_blank" class="geoportal_boton">
                <div class="geoportal_boton--txt">Accede al geoportal</div>
            </a>
        </section>
    `,
    seccion8: `
        <h2>Referencias</h2>
        <div class="linea-separador"></div>
        <div class="linea-separador"></div>
        <p class="ref">1. Richter, R., & Schläpfer, D. (2005). Atmospheric/topographic correction for satellite imagery. DLR report DLR-IB, 565.</p>
        <p class="ref">2. Sobrino, J. A., Llorens, R., Fernández, C., Fernández-Alonso, J. M., & Vega, J. A. (2024). Methodology for burned areas delimitation and fire severity assessment using Sentinel-2 data. A case study of forest fires occurred in Spain between 2018 and 2023. Recent Adv. Remote Sens., 2, 1-13.</p>
        <p class="ref">3. Rouse Jr, J. W., Haas, R. H., Deering, D. W., Schell, J. A., & Harlan, J. C. (1974). Monitoring the vernal advancement and retrogradation (green wave effect) of natural vegetation (No. E75-10354).</p>
        <p class="ref">4. Filipponi, F. (2018). BAIS2: Burned area index for Sentinel-2. In Multidisciplinary Digital Publishing Institute Proceedings (Vol. 2, No. 7, p. 364).</p>
        <p class="ref">5. Key, C. H., & Benson, N. C. (2006). Landscape assessment (LA). In: Lutes, Duncan C.; Keane, Robert E.; Caratti, John F.; Key, Carl H.; Benson, Nathan C.; Sutherland, Steve; Gangi, Larry J. 2006. FIREMON: Fire effects monitoring and inventory system. Gen. Tech. Rep. RMRS-GTR-164-CD. Fort Collins, CO: US Department of Agriculture, Forest Service, Rocky Mountain Research Station. p. LA-1-55, 164.</p>
        <p class="ref">6. Llorens, R., Sobrino, J. A., Fernández, C., Fernández-Alonso, J. M., & Vega, J. A. (2021). A methodology to estimate forest fires burned areas and burn severity degrees using Sentinel-2 data. Application to the October 2017 fires in the Iberian Peninsula. International Journal of Applied Earth Observation and Geoinformation, 95, 102243.</p>
        <p class="ref">7. Ruiz-Gallardo, J. R., Castaño, S., & Calera, A. (2004). Application of remote sensing and GIS to locate priority intervention areas after wildland fires in Mediterranean systems: a case study from south-eastern Spain. International Journal of Wildland Fire, 13(3), 241-252.</p>
        <p class="ref">8. Llorens, R., Sobrino, J. A., Fernández, C., Fernández-Alonso, J. M., & Vega, J. A. (2024). Soil Burn Severity Assessment Using Sentinel-2 and Radiometric Measurements. Fire, 7(12), 487.</p>
        <p class="ref">9. Sobrino, J. A., Llorens, R., Fernández, C., Fernández-Alonso, J. M., & Vega, J. A. (2019). Relationship between soil burn severity in forest fires measured in situ and through spectral indices of remote detection. Forests, 10(5), 457.</p>
        <p class="ref">10. Fernández, C., Fernández-Alonso, J. M., Vega, J. A., Fontúrbel, T., Llorens, R., & Sobrino, J. A. (2021). Exploring the use of spectral indices to assess alterations in soil properties in pine stands affected by crown fire in Spain. Fire Ecology, 17(1), 2.</p>
        <p class="ref">11. Fernández, C., & Vega, J. A. (2016). Modelling the effect of soil burn severity on soil erosion at hillslope scale in the first year following wildfire in NW Spain. Earth Surface Processes and Landforms, 41(7), 928-935.</p>
        <p class="ref">12. Hewson, R. D., Cudahy, T. J., & Huntington, J. F. (2001, July). Geologic and alteration mapping at Mt Fitton, South Australia, using ASTER satellite-borne data. In IGARSS 2001. Scanning the Present and Resolving the Future. Proceedings. IEEE 2001 International Geoscience and Remote Sensing Symposium (Cat. No. 01CH37217) (Vol. 2, pp. 724-726). IEEE.</p>
        <p class="ref">13. Fernández-Alonso, J. M., Llorens, R., Sobrino, J. A., Ruiz-González, A. D., Alvarez-González, J. G., Vega, J. A., & Fernández, C. (2022). Exploring the potential of lidar and sentinel-2 data to model the post-fire structural characteristics of gorse shrublands in NW Spain. Remote Sensing, 14(23), 6063.</p>
        <p class="ref">14. Canfield, R. H. (1941). Application of the line interception method in sampling range vegetation. Journal of forestry, 39(4), 388-394.</p>
        <p class="ref">15. Meng, R., Wu, J., Zhao, F., Cook, B. D., Hanavan, R. P., & Serbin, S. P. (2018). Measuring short-term post-fire forest recovery across a burn severity gradient in a mixed pine-oak forest using multi-sensor remote sensing techniques. Remote Sensing of Environment, 210, 282-296.</p>
    `
};

function mostrarSeccion(seccion) {
    const contenido = document.getElementById("contenido");

    // transición de salida
    contenido.classList.add("oculto");

    setTimeout(() => {
        contenido.innerHTML = secciones[seccion]; // 👉 ya trae HTML
        contenido.classList.remove("oculto");
    }, 500);
}

(function(){
    var backToTop = document.querySelector(".back-to-top");

    window.addEventListener("scroll", function() {
    if (window.pageYOffset > 1000) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
    });

    backToTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
    });

})();
