(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={escuela:{nombre:`Escuela secundaria`,descripcion:`Base simple para practicar estudiantes, materias, docentes y calificaciones.`,scripts:[`CREATE TABLE estudiantes (
            id_estudiante INTEGER PRIMARY KEY,
            nombre TEXT,
            apellido TEXT,
            edad INTEGER,
            curso TEXT,
            ciudad TEXT
          );`,`CREATE TABLE materias (
            id_materia INTEGER PRIMARY KEY,
            nombre_materia TEXT,
            area TEXT
          );`,`CREATE TABLE docentes (
            id_docente INTEGER PRIMARY KEY,
            nombre_docente TEXT,
            materia_id INTEGER,
            FOREIGN KEY (materia_id) REFERENCES materias(id_materia)
          );`,`CREATE TABLE calificaciones (
            id_calificacion INTEGER PRIMARY KEY,
            estudiante_id INTEGER,
            materia_id INTEGER,
            nota REAL,
            trimestre INTEGER,
            FOREIGN KEY (estudiante_id) REFERENCES estudiantes(id_estudiante),
            FOREIGN KEY (materia_id) REFERENCES materias(id_materia)
          );`,`INSERT INTO estudiantes VALUES
            (1, 'Ana', 'Gómez', 16, '4A', 'CABA'),
            (2, 'Bruno', 'Pérez', 17, '4A', 'Lanús'),
            (3, 'Camila', 'López', 16, '4B', 'CABA'),
            (4, 'Diego', 'Martínez', 18, '5A', 'Avellaneda'),
            (5, 'Elena', 'Torres', 17, '5A', 'CABA'),
            (6, 'Facundo', 'Ruiz', 16, '4B', 'Quilmes');`,`INSERT INTO materias VALUES
            (1, 'Base de Datos', 'Tecnología'),
            (2, 'Lengua', 'Comunicación'),
            (3, 'Matemática', 'Ciencias Exactas'),
            (4, 'Historia', 'Ciencias Sociales');`,`INSERT INTO docentes VALUES
            (1, 'María Fernández', 1),
            (2, 'Carlos Ríos', 2),
            (3, 'Lucía Sosa', 3),
            (4, 'Jorge Medina', 4);`,`INSERT INTO calificaciones VALUES
            (1, 1, 1, 9, 1),
            (2, 2, 1, 7, 1),
            (3, 3, 1, 8, 1),
            (4, 4, 3, 6, 1),
            (5, 5, 2, 10, 2),
            (6, 6, 4, 7, 2),
            (7, 1, 3, 8, 2),
            (8, 2, 2, 6, 2);`],ejemplos:[{titulo:`Ver todos los estudiantes`,sql:`SELECT * FROM estudiantes;`},{titulo:`Elegir columnas`,sql:`SELECT nombre, apellido, curso FROM estudiantes;`},{titulo:`Filtrar por ciudad`,sql:`SELECT nombre, apellido, ciudad FROM estudiantes WHERE ciudad = 'CABA';`},{titulo:`Ordenar por nota`,sql:`SELECT estudiante_id, materia_id, nota FROM calificaciones ORDER BY nota DESC;`},{titulo:`Unir estudiantes y calificaciones`,sql:`SELECT estudiantes.nombre, estudiantes.apellido, calificaciones.nota
FROM estudiantes
JOIN calificaciones ON estudiantes.id_estudiante = calificaciones.estudiante_id
WHERE calificaciones.nota >= 8;`}]},biblioteca:{nombre:`Biblioteca escolar`,descripcion:`Base para consultar libros, socios y préstamos de una biblioteca.`,scripts:[`CREATE TABLE libros (
            id_libro INTEGER PRIMARY KEY,
            titulo TEXT,
            autor TEXT,
            genero TEXT,
            anio INTEGER
          );`,`CREATE TABLE socios (
            id_socio INTEGER PRIMARY KEY,
            nombre TEXT,
            apellido TEXT,
            curso TEXT
          );`,`CREATE TABLE prestamos (
            id_prestamo INTEGER PRIMARY KEY,
            libro_id INTEGER,
            socio_id INTEGER,
            fecha_prestamo TEXT,
            devuelto TEXT,
            FOREIGN KEY (libro_id) REFERENCES libros(id_libro),
            FOREIGN KEY (socio_id) REFERENCES socios(id_socio)
          );`,`INSERT INTO libros VALUES
            (1, 'El principito', 'Antoine de Saint-Exupéry', 'Narrativa', 1943),
            (2, 'Ficciones', 'Jorge Luis Borges', 'Cuentos', 1944),
            (3, 'Rayuela', 'Julio Cortázar', 'Novela', 1963),
            (4, 'Frankenstein', 'Mary Shelley', 'Ciencia ficción', 1818),
            (5, 'Las venas abiertas de América Latina', 'Eduardo Galeano', 'Ensayo', 1971);`,`INSERT INTO socios VALUES
            (1, 'Sofía', 'Méndez', '3A'),
            (2, 'Tomás', 'Herrera', '4B'),
            (3, 'Valentina', 'Acosta', '5A'),
            (4, 'Mateo', 'Silva', '2C');`,`INSERT INTO prestamos VALUES
            (1, 1, 1, '2026-03-10', 'Sí'),
            (2, 2, 2, '2026-03-14', 'No'),
            (3, 4, 3, '2026-04-02', 'No'),
            (4, 3, 1, '2026-04-12', 'Sí'),
            (5, 5, 4, '2026-04-20', 'No');`],ejemplos:[{titulo:`Ver todos los libros`,sql:`SELECT * FROM libros;`},{titulo:`Libros posteriores a 1950`,sql:`SELECT titulo, autor, anio FROM libros WHERE anio > 1950;`},{titulo:`Préstamos sin devolver`,sql:`SELECT * FROM prestamos WHERE devuelto = 'No';`},{titulo:`Libros por género`,sql:`SELECT titulo, genero FROM libros ORDER BY genero;`},{titulo:`Socios con libros prestados`,sql:`SELECT socios.nombre, socios.apellido, libros.titulo, prestamos.devuelto
FROM prestamos
JOIN socios ON prestamos.socio_id = socios.id_socio
JOIN libros ON prestamos.libro_id = libros.id_libro;`}]},kiosco:{nombre:`Kiosco escolar`,descripcion:`Base para practicar productos, ventas y vendedores con datos cotidianos.`,scripts:[`CREATE TABLE productos (
            id_producto INTEGER PRIMARY KEY,
            nombre_producto TEXT,
            categoria TEXT,
            precio REAL,
            stock INTEGER
          );`,`CREATE TABLE vendedores (
            id_vendedor INTEGER PRIMARY KEY,
            nombre TEXT,
            turno TEXT
          );`,`CREATE TABLE ventas (
            id_venta INTEGER PRIMARY KEY,
            producto_id INTEGER,
            vendedor_id INTEGER,
            cantidad INTEGER,
            fecha TEXT,
            FOREIGN KEY (producto_id) REFERENCES productos(id_producto),
            FOREIGN KEY (vendedor_id) REFERENCES vendedores(id_vendedor)
          );`,`INSERT INTO productos VALUES
            (1, 'Alfajor', 'Golosinas', 800, 35),
            (2, 'Agua mineral', 'Bebidas', 950, 20),
            (3, 'Barrita de cereal', 'Golosinas', 700, 18),
            (4, 'Sándwich', 'Comida', 2200, 12),
            (5, 'Jugo', 'Bebidas', 1100, 16);`,`INSERT INTO vendedores VALUES
            (1, 'Nadia', 'Mañana'),
            (2, 'Pedro', 'Tarde'),
            (3, 'Rocío', 'Mañana');`,`INSERT INTO ventas VALUES
            (1, 1, 1, 3, '2026-04-01'),
            (2, 2, 1, 2, '2026-04-01'),
            (3, 4, 2, 1, '2026-04-02'),
            (4, 3, 3, 4, '2026-04-03'),
            (5, 5, 2, 2, '2026-04-03'),
            (6, 1, 3, 5, '2026-04-04');`],ejemplos:[{titulo:`Ver productos`,sql:`SELECT * FROM productos;`},{titulo:`Productos con poco stock`,sql:`SELECT nombre_producto, stock FROM productos WHERE stock < 20;`},{titulo:`Ordenar por precio`,sql:`SELECT nombre_producto, precio FROM productos ORDER BY precio DESC;`},{titulo:`Calcular total vendido`,sql:`SELECT productos.nombre_producto, ventas.cantidad, productos.precio, ventas.cantidad * productos.precio AS total
FROM ventas
JOIN productos ON ventas.producto_id = productos.id_producto;`},{titulo:`Ventas del turno mañana`,sql:`SELECT vendedores.nombre, productos.nombre_producto, ventas.cantidad
FROM ventas
JOIN vendedores ON ventas.vendedor_id = vendedores.id_vendedor
JOIN productos ON ventas.producto_id = productos.id_producto
WHERE vendedores.turno = 'Mañana';`}]}},t,n,r=`escuela`,i=``,a=null,o=document.querySelector(`#baseSelect`),s=document.querySelector(`#exampleSelect`),c=document.querySelector(`#loadExampleBtn`),l=document.querySelector(`#resetBtn`),u=document.querySelector(`#queryEditor`),ee=document.querySelector(`#runBtn`),te=document.querySelector(`#clearBtn`),ne=document.querySelector(`#copyBtn`),d=document.querySelector(`#diagnostic`),f=document.querySelector(`#resultTable`),p=document.querySelector(`#resultSummary`),m=document.querySelector(`#schemaList`),re=document.querySelector(`#baseDescription`),h=document.querySelector(`#manageTableSelect`),g=document.querySelector(`#manageTableInfo`),_=document.querySelector(`#renameTableInput`),v=document.querySelector(`#renameTableBtn`),y=document.querySelector(`#newTableName`),ie=document.querySelector(`#newTableColumns`),b=document.querySelector(`#createTableBtn`),x=document.querySelector(`#recordForm`),S=document.querySelector(`#recordsTable`),C=document.querySelector(`#recordSummary`),ae=document.querySelector(`#refreshRecordsBtn`);async function oe(){I(`warning`,`Cargando motor SQL`,`La base se está preparando dentro del navegador.`),t=await window.initSqlJs({locateFile:e=>`https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/${e}`}),w(),T(r);let e=localStorage.getItem(`consulta_sql_escolar_editable`);e?u.value=e:E(0),N()}function w(){o.innerHTML=Object.entries(e).map(([e,t])=>`<option value="${e}">${t.nombre}</option>`).join(``),o.value=r}function T(i){r=i,a=null,n&&n.close();let o=de(i);o?n=new t.Database(o):(n=new t.Database,e[i].scripts.forEach(e=>n.run(e)),Q()),re.textContent=e[i].descripcion,se(),k(),I(`ok`,`Base cargada`,`Ya podés consultar y editar la base: ${e[i].nombre}.`)}function se(){s.innerHTML=e[r].ejemplos.map((e,t)=>`<option value="${t}">${e.titulo}</option>`).join(``)}function E(t=Number(s.value)){let n=e[r].ejemplos[t];n&&(u.value=n.sql,Z(),P(n.sql))}function D(){let e=n.exec(`SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name;`);return e.length?e[0].values.map(e=>e[0]):[]}function O(e){let t=n.exec(`PRAGMA table_info(${X(e)});`);return t.length?t[0].values.map(e=>({cid:e[0],nombre:e[1],tipo:e[2]||`TEXT`,notNull:e[3]===1,valorDefault:e[4],pk:e[5]===1})):[]}function k(e=i){A(),j(e),z()}function A(e=[]){let t=D(),n=new Set(e.map(e=>e.toLowerCase()));if(!t.length){m.innerHTML=`<div class="empty">La base no tiene tablas. Creá una tabla nueva desde el panel de administración.</div>`;return}m.innerHTML=t.map(e=>{let t=O(e),r=t.map(e=>`<span class="field">${J(e.nombre)} ${J(e.tipo)}${e.pk?` 🔑`:``}</span>`).join(``);return`
          <div class="schema-card ${n.has(e.toLowerCase())?`active`:``}" data-tabla="${J(e)}">
            <strong>${J(e)}<span class="pill">${t.length} campos</span></strong>
            <div class="fields">${r}</div>
          </div>
        `}).join(``),document.querySelectorAll(`.schema-card`).forEach(e=>{e.addEventListener(`click`,()=>{i=e.dataset.tabla,j(i),z(),document.querySelector(`#manageTableSelect`).scrollIntoView({behavior:`smooth`,block:`center`})})})}function j(e=``){let t=D();if(h.innerHTML=t.map(e=>`<option value="${J(e)}">${J(e)}</option>`).join(``),!t.length){i=``,g.textContent=`No hay tablas para administrar.`;return}e&&t.includes(e)?i=e:(!i||!t.includes(i))&&(i=t[0]),h.value=i,g.textContent=`${O(i).length} campo(s) disponibles para cargar o editar registros.`}function M(e){let t=e.replace(/--.*$/gm,``).replace(/\/\*[\s\S]*?\*\//g,``).trim();if(!t)return{ok:!1,mensaje:`La consulta está vacía.`,ayuda:`Escribí una consulta. Por ejemplo: SELECT * FROM estudiantes;`};let n=t.replace(/;\s*$/,``);return n.includes(`;`)?{ok:!1,mensaje:`Hay más de una consulta.`,ayuda:`Para evitar confusión, ejecutá una sola consulta SELECT por vez.`}:/^select\s+/i.test(n)?/\b(insert|update|delete|drop|alter|create|replace|attach|detach|pragma|vacuum|truncate)\b/i.test(n)?{ok:!1,mensaje:`La consulta contiene una operación no permitida en el editor.`,ayuda:`El editor de arriba es solo para SELECT. Usá los botones de abajo para modificar la base.`}:{ok:!0,sql:n}:{ok:!1,mensaje:`La consulta debe empezar con SELECT.`,ayuda:`Para crear tablas o editar datos usá los formularios de administración.`}}function N(){let e=M(u.value);if(u.classList.remove(`error-border`),!e.ok){u.classList.add(`error-border`),I(`error`,`Error de construcción SQL`,`${e.mensaje} ${e.ayuda}`),f.innerHTML=`<div class="empty">Corregí la consulta para ver resultados.</div>`,p.textContent=`La consulta no se pudo ejecutar.`;return}try{let t=performance.now(),r=n.exec(e.sql),i=performance.now();if(Z(),P(e.sql),!r.length){I(`ok`,`Consulta válida`,`La consulta se ejecutó correctamente, pero no devolvió filas.`),f.innerHTML=`<div class="empty">La consulta no devolvió datos.</div>`,p.textContent=`0 filas · ${Math.round(i-t)} ms`;return}let a=r[0];ue(f,a.columns,a.values),I(`ok`,`Consulta válida`,`La construcción SQL es correcta.`),p.textContent=`${a.values.length} fila(s) · ${a.columns.length} columna(s) · ${Math.round(i-t)} ms`}catch(e){u.classList.add(`error-border`),I(`error`,`Error de construcción SQL`,F(e.message)),f.innerHTML=`<div class="empty">La consulta tiene un error. Revisá el diagnóstico.</div>`,p.textContent=`La consulta no se pudo ejecutar.`}}function P(e){let t=D().map(e=>e.toLowerCase()),n=[],r=/\b(?:from|join)\s+([a-zA-Z_áéíóúÁÉÍÓÚñÑ][\wáéíóúÁÉÍÓÚñÑ]*)/gi,i;for(;(i=r.exec(e))!==null;){let e=i[1].replace(/["'`]/g,``);t.includes(e.toLowerCase())&&!n.includes(e)&&n.push(e)}return A(n),n}function F(e){let t=e||`Error desconocido`;return/no such table/i.test(t)?`La tabla indicada no existe. Revisá el nombre al final, en 'Estructura de la base'.`:/no such column/i.test(t)?`Una columna no existe o está mal escrita. Revisá los campos disponibles en la estructura de la base.`:/already exists/i.test(t)?`Ya existe una tabla o campo con ese nombre. Elegí otro nombre.`:/near .* syntax error/i.test(t)||/syntax error/i.test(t)?`Hay un problema de sintaxis. Revisá palabras clave como SELECT, FROM, WHERE, ORDER BY y las comas entre columnas.`:/ambiguous column name/i.test(t)?`Una columna aparece en más de una tabla. Usá el nombre de la tabla antes del campo, por ejemplo: estudiantes.nombre.`:/incomplete input/i.test(t)?`La consulta parece incompleta. Verificá que tenga SELECT, columnas y FROM con una tabla.`:`SQLite informa: ${t}`}function I(e,t,n){d.className=`diagnostic show ${e}`,d.innerHTML=`<strong>${J(t)}</strong><span>${J(n)}</span>`}function ce(){let e=y.value.trim(),t=G(e);if(!t.ok){I(`error`,`No se pudo crear la tabla`,t.mensaje),y.classList.add(`error-border`);return}if(y.classList.remove(`error-border`),D().some(t=>t.toLowerCase()===e.toLowerCase())){I(`error`,`No se pudo crear la tabla`,`Ya existe una tabla con ese nombre.`);return}let r=L(ie.value);if(!r.ok){I(`error`,`No se pudo crear la tabla`,r.mensaje);return}try{let t=r.columnas.map(e=>`${X(e.nombre)} ${e.definicion}`).join(`, `);n.run(`CREATE TABLE ${X(e)} (${t});`),Q(),i=e,k(e),I(`ok`,`Tabla creada`,`Se creó la tabla ${e}. Ya podés cargar registros.`),y.value=``}catch(e){I(`error`,`No se pudo crear la tabla`,F(e.message))}}function L(e){let t=e.split(`
`).map(e=>e.trim()).filter(Boolean);if(!t.length)return{ok:!1,mensaje:`Escribí al menos un campo. Ejemplo: id INTEGER PRIMARY KEY`};let n=new Set,r=[],i=[`TEXT`,`INTEGER`,`REAL`,`NUMERIC`];for(let e of t){if(/[;()]/.test(e))return{ok:!1,mensaje:`No uses punto y coma ni paréntesis en los campos. Escribí un campo por línea.`};let t=e.split(/\s+/),a=t.shift(),o=G(a);if(!o.ok)return{ok:!1,mensaje:`El campo "${a||``}" no es válido. ${o.mensaje}`};if(n.has(a.toLowerCase()))return{ok:!1,mensaje:`El campo "${a}" está repetido.`};n.add(a.toLowerCase());let s=t.join(` `).trim();s||=`TEXT`;let c=s.split(/\s+/)[0].toUpperCase();if(!i.includes(c))return{ok:!1,mensaje:`El campo "${a}" usa un tipo no permitido. Usá TEXT, INTEGER, REAL o NUMERIC.`};if(!/^[A-Za-z0-9_áéíóúÁÉÍÓÚñÑ\s.'-]+$/.test(s))return{ok:!1,mensaje:`La definición del campo "${a}" tiene caracteres no permitidos.`};r.push({nombre:a,definicion:s})}return{ok:!0,columnas:r}}function R(){let e=i,t=_.value.trim();if(!e){I(`error`,`No se pudo renombrar`,`Primero seleccioná una tabla.`);return}let r=G(t);if(!r.ok){I(`error`,`No se pudo renombrar`,r.mensaje);return}if(D().some(e=>e.toLowerCase()===t.toLowerCase())){I(`error`,`No se pudo renombrar`,`Ya existe una tabla con ese nombre.`);return}try{n.run(`ALTER TABLE ${X(e)} RENAME TO ${X(t)};`),Q(),i=t,_.value=``,k(t),I(`ok`,`Tabla renombrada`,`La tabla ${e} ahora se llama ${t}.`)}catch(e){I(`error`,`No se pudo renombrar`,F(e.message))}}function z(){a=null;let e=i;if(!e){x.innerHTML=``,S.innerHTML=`<div class="empty">No hay una tabla seleccionada.</div>`,C.textContent=`Elegí una tabla para cargar sus registros.`;return}let t=O(e);B(e,t),V(e,t)}function B(e,t,n=null,r=null){a=r;let i=n||{};x.innerHTML=`
        ${t.map(e=>{let t=i[e.nombre]??``;return`
          <div>
            <label for="campo_${Y(e.nombre)}">${J(e.nombre)} <span class="pill">${J(e.tipo)}</span></label>
            <input id="campo_${Y(e.nombre)}" data-campo="${J(e.nombre)}" data-tipo="${J(e.tipo)}" value="${Y(t)}" placeholder="${e.pk?`se puede dejar vacío`:`valor`}" />
          </div>
        `}).join(``)}
        <div class="record-actions">
          <button class="btn-ok" id="saveRecordBtn">${r===null?`Agregar registro`:`Guardar cambios`}</button>
          <button class="btn-muted" id="cancelEditBtn" ${r===null?`disabled`:``}>Cancelar edición</button>
        </div>
      `,document.querySelector(`#saveRecordBtn`).addEventListener(`click`,H),document.querySelector(`#cancelEditBtn`).addEventListener(`click`,()=>z()),C.textContent=r===null?`Cargar nuevo registro en ${e}.`:`Editando una fila de ${e}.`}function V(e,t){try{let t=n.exec(`SELECT rowid AS __fila_id__, * FROM ${X(e)} LIMIT 100;`);if(!t.length||!t[0].values.length){S.innerHTML=`<div class="empty">La tabla ${J(e)} no tiene registros todavía.</div>`;return}let r=t[0].columns,i=r.indexOf(`__fila_id__`),a=r.filter(e=>e!==`__fila_id__`);S.innerHTML=`
          <table>
            <thead><tr>${a.map(e=>`<th>${J(e)}</th>`).join(``)+`<th>Acciones</th>`}</tr></thead>
            <tbody>${t[0].values.map(e=>{let t=e[i];return`
            <tr>
              ${a.map(t=>`<td>${J(q(e[r.indexOf(t)]))}</td>`).join(``)}
              <td>
                <button class="btn-secondary" data-accion="editar" data-rowid="${t}">Editar</button>
                <button class="btn-danger" data-accion="eliminar" data-rowid="${t}">Eliminar</button>
              </td>
            </tr>
          `}).join(``)}</tbody>
          </table>
        `,S.querySelectorAll(`button[data-accion='editar']`).forEach(e=>{e.addEventListener(`click`,()=>U(Number(e.dataset.rowid)))}),S.querySelectorAll(`button[data-accion='eliminar']`).forEach(e=>{e.addEventListener(`click`,()=>W(Number(e.dataset.rowid)))})}catch(e){S.innerHTML=`<div class="empty">No se pudieron cargar los registros.</div>`,I(`error`,`Error al mostrar registros`,F(e.message))}}function H(){let e=i;if(!e)return;let t=O(e),r=Array.from(x.querySelectorAll(`input[data-campo]`)).map(e=>le(e.value,e.dataset.tipo));try{if(a===null){let i=t.map(e=>X(e.nombre)).join(`, `),a=t.map(()=>`?`).join(`, `);n.run(`INSERT INTO ${X(e)} (${i}) VALUES (${a});`,r),I(`ok`,`Registro agregado`,`Se agregó un registro en ${e}.`)}else{let i=t.map(e=>`${X(e.nombre)} = ?`).join(`, `);n.run(`UPDATE ${X(e)} SET ${i} WHERE rowid = ?;`,[...r,a]),I(`ok`,`Registro actualizado`,`Se guardaron los cambios en ${e}.`)}Q(),z(),A(),K()}catch(e){I(`error`,`No se pudo guardar`,F(e.message))}}function U(e){let t=i,r=O(t);try{let i=n.exec(`SELECT * FROM ${X(t)} WHERE rowid = ${Number(e)};`);if(!i.length||!i[0].values.length)return;let a={};i[0].columns.forEach((e,t)=>{a[e]=i[0].values[0][t]}),B(t,r,a,e),x.scrollIntoView({behavior:`smooth`,block:`center`})}catch(e){I(`error`,`No se pudo editar`,F(e.message))}}function W(e){let t=i;if(window.confirm(`¿Eliminar este registro de ${t}?`))try{n.run(`DELETE FROM ${X(t)} WHERE rowid = ?;`,[e]),Q(),z(),A(),K(),I(`ok`,`Registro eliminado`,`Se eliminó una fila de ${t}.`)}catch(e){I(`error`,`No se pudo eliminar`,F(e.message))}}function le(e,t){let n=e.trim();if(n===``)return null;if(/^(INTEGER|INT)$/i.test(t)){let e=Number(n);return Number.isFinite(e)?Math.trunc(e):n}if(/^(REAL|NUMERIC|FLOAT|DOUBLE)$/i.test(t)){let e=Number(n.replace(`,`,`.`));return Number.isFinite(e)?e:n}return n}function G(e){return e?/^[A-Za-z_áéíóúÁÉÍÓÚñÑ][A-Za-z0-9_áéíóúÁÉÍÓÚñÑ]*$/.test(e)?{ok:!0}:{ok:!1,mensaje:`Usá letras, números y guion bajo. No uses espacios ni signos.`}:{ok:!1,mensaje:`El nombre no puede estar vacío.`}}function K(){M(u.value).ok&&N()}function ue(e,t,n){if(!n.length){e.innerHTML=`<div class="empty">No hay filas para mostrar.</div>`;return}e.innerHTML=`
        <table>
          <thead><tr>${t.map(e=>`<th>${J(e)}</th>`).join(``)}</tr></thead>
          <tbody>${n.map(e=>`
        <tr>${e.map(e=>`<td>${J(q(e))}</td>`).join(``)}</tr>
      `).join(``)}</tbody>
        </table>
      `}function q(e){return e==null?`NULL`:String(e)}function J(e){return String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#039;`)}function Y(e){return J(e)}function X(e){return`"${String(e).replace(/"/g,`""`)}"`}function Z(){localStorage.setItem(`consulta_sql_escolar_editable`,u.value)}function Q(){let e=n.export(),t=``,i=8192;for(let n=0;n<e.length;n+=i)t+=String.fromCharCode(...e.slice(n,n+i));localStorage.setItem($(r),btoa(t))}function de(e){let t=localStorage.getItem($(e));if(!t)return null;try{let e=atob(t),n=new Uint8Array(e.length);for(let t=0;t<e.length;t++)n[t]=e.charCodeAt(t);return n}catch{return null}}function $(e){return`sql_aula_db_${e}_v2`}function fe(){window.confirm(`¿Reiniciar la base actual? Se perderán las tablas y registros creados en este navegador.`)&&(localStorage.removeItem($(r)),T(r),E(0),N(),I(`warning`,`Base reiniciada`,`La base volvió a su estado inicial.`))}o.addEventListener(`change`,()=>{T(o.value),E(0),N()}),c.addEventListener(`click`,()=>{E(),N()}),l.addEventListener(`click`,fe),ee.addEventListener(`click`,N),b.addEventListener(`click`,ce),v.addEventListener(`click`,R),ae.addEventListener(`click`,z),h.addEventListener(`change`,()=>{i=h.value,z(),A([i])}),te.addEventListener(`click`,()=>{u.value=``,Z(),u.focus(),I(`warning`,`Editor vacío`,`Escribí una consulta SELECT para comenzar.`),f.innerHTML=`<div class="empty">Ejecutá una consulta para ver el resultado.</div>`,p.textContent=`Todavía no se ejecutó ninguna consulta.`}),ne.addEventListener(`click`,async()=>{await navigator.clipboard.writeText(u.value),I(`ok`,`Consulta copiada`,`El SQL fue copiado al portapapeles.`)}),u.addEventListener(`input`,Z),u.addEventListener(`keydown`,e=>{(e.ctrlKey||e.metaKey)&&e.key===`Enter`&&N()}),oe().catch(e=>{I(`error`,`No se pudo iniciar SQL`,`Revisá la conexión a internet o el CDN de sql.js. Detalle: ${e.message}`),f.innerHTML=`<div class="empty">No se pudo cargar el motor SQL.</div>`});