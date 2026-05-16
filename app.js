/* =============================================
   AutoTaller — app.js
   Lógica de navegación, modales, tablas y gráfica
   ============================================= */

/* ── Navegación ─────────────────────────────── */
const sectionTitles = {
  dashboard:   'Dashboard',
  clientes:    'Clientes',
  vehiculos:   'Vehículos',
  servicios:   'Servicio',
  mecanicos:   'Mecánicos',
  diagnosticos:'Diagnósticos',
  inventario:  'Inventario de refacciones',
  pagos:       'Facturación',
  reportes:    'Reportes',
  auditoria:   'Log de auditoría',
};

function goTo(id, el) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  const target = document.getElementById('sec-' + id);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  if (el) el.classList.add('active');

  const titleEl = document.getElementById('topbar-title');
  if (titleEl) titleEl.textContent = sectionTitles[id] || id;
}

/* ── Filtro de tablas ───────────────────────── */
function filterTable(tableId, query) {
  const table = document.getElementById(tableId);
  if (!table) return;
  const q = query.toLowerCase().trim();
  table.querySelectorAll('tbody tr').forEach(row => {
    const text = row.textContent.toLowerCase();
    row.style.display = text.includes(q) ? '' : 'none';
  });
}

function filterByStatus(tableId, status) {
  const table = document.getElementById(tableId);
  if (!table) return;
  table.querySelectorAll('tbody tr').forEach(row => {
    if (!status) { row.style.display = ''; return; }
    const text = row.textContent;
    row.style.display = text.includes(status) ? '' : 'none';
  });
}

/* ── Contenido de modales ───────────────────── */
const modalContent = {

  servicio: {
    title: 'Nuevo servicio',
    body: `
      <div class="form-grid">
        <div class="form-group">
          <label>Cliente</label>
          <select>
            <option>— Seleccionar —</option>
            <option>Juan Perez Lopez</option>
            <option>Maria Gomez Torres</option>
            <option>Carlos Ramirez Hernandez</option>
            <option>Ana Martinez Diaz</option>
            <option>Luis Sanchez Cruz</option>
          </select>
        </div>
        <div class="form-group">
          <label>Vehículo</label>
          <select>
            <option>— Seleccionar —</option>
            <option>Honda Civic 2020 — ABC1234</option>
            <option>Toyota Corolla 2019 — DEF5678</option>
            <option>Ford Focus 2021 — GHI9012</option>
            <option>Nissan Sentra 2018 — JKL3456</option>
            <option>Mazda 3 2022 — MNO7890</option>
          </select>
        </div>
        <div class="form-group">
          <label>Mecánico asignado</label>
          <select>
            <option>— Sin asignar —</option>
            <option>Pedro Lopez (Mecánica General)</option>
            <option>Laura Fernandez (Electricidad)</option>
            <option>Jorge Mendoza (Motores)</option>
            <option>Sofia Reyes (Frenos)</option>
            <option>Miguel Ortega (Suspensión)</option>
          </select>
        </div>
        <div class="form-group">
          <label>Nivel de combustible</label>
          <select>
            <option>Vacío (E)</option>
            <option>¼</option>
            <option>½</option>
            <option>¾</option>
            <option>Lleno (F)</option>
          </select>
        </div>
        <div class="form-group">
          <label>Fecha</label>
          <input type="date" value="${new Date().toISOString().split('T')[0]}">
        </div>
        <div class="form-group">
          <label>Hora de entrada</label>
          <input type="time" value="09:00">
        </div>
        <div class="form-group full">
          <label>Motivo del servicio</label>
          <textarea placeholder="Describir el motivo de la visita..."></textarea>
        </div>
        <div class="form-group full">
          <label>Observaciones iniciales</label>
          <input type="text" placeholder="Estado general del vehículo al recibirlo...">
        </div>
      </div>`,
    footer: true,
  },

  cliente: {
    title: 'Nuevo cliente',
    body: `
      <div class="form-grid">
        <div class="form-group">
          <label>Nombre(s)</label>
          <input type="text" placeholder="Nombre(s)">
        </div>
        <div class="form-group">
          <label>Apellido paterno</label>
          <input type="text" placeholder="Apellido paterno">
        </div>
        <div class="form-group">
          <label>Apellido materno</label>
          <input type="text" placeholder="Apellido materno">
        </div>
        <div class="form-group">
          <label>Teléfono</label>
          <input type="tel" placeholder="10 dígitos" maxlength="10">
        </div>
        <div class="form-group full">
          <label>Correo electrónico</label>
          <input type="email" placeholder="correo@ejemplo.com">
        </div>
        <div class="form-group full">
          <label>Calle</label>
          <input type="text" placeholder="Nombre de la calle">
        </div>
        <div class="form-group">
          <label>Número</label>
          <input type="text" placeholder="Ext / Int">
        </div>
        <div class="form-group">
          <label>Colonia</label>
          <input type="text" placeholder="Colonia">
        </div>
        <div class="form-group">
          <label>Código postal</label>
          <input type="text" placeholder="CP" maxlength="5">
        </div>
        <div class="form-group">
          <label>Ciudad</label>
          <input type="text" placeholder="Ciudad">
        </div>
      </div>`,
    footer: true,
  },

  'cliente-edit': {
    title: 'Editar cliente',
    body: `
      <div class="form-grid">
        <div class="form-group">
          <label>Nombre(s)</label>
          <input type="text" value="Juan">
        </div>
        <div class="form-group">
          <label>Apellido paterno</label>
          <input type="text" value="Perez">
        </div>
        <div class="form-group">
          <label>Apellido materno</label>
          <input type="text" value="Lopez">
        </div>
        <div class="form-group">
          <label>Teléfono</label>
          <input type="tel" value="5551234567">
        </div>
        <div class="form-group full">
          <label>Correo electrónico</label>
          <input type="email" value="juan.perez@mail.com">
        </div>
        <div class="form-group full">
          <label>Calle</label>
          <input type="text" value="Reforma">
        </div>
        <div class="form-group">
          <label>Número</label>
          <input type="text" value="12">
        </div>
        <div class="form-group">
          <label>Colonia</label>
          <input type="text" value="Centro">
        </div>
        <div class="form-group">
          <label>Código postal</label>
          <input type="text" value="12345">
        </div>
        <div class="form-group">
          <label>Ciudad</label>
          <input type="text" value="Ciudad de México">
        </div>
      </div>`,
    footer: true,
  },

  vehiculo: {
    title: 'Nuevo vehículo',
    body: `
      <div class="form-grid">
        <div class="form-group">
          <label>Placa</label>
          <input type="text" placeholder="ABC1234" maxlength="7">
        </div>
        <div class="form-group">
          <label>Año</label>
          <input type="number" placeholder="2024" min="1990" max="2030">
        </div>
        <div class="form-group">
          <label>Marca</label>
          <select>
            <option>Honda</option><option>Toyota</option><option>Ford</option>
            <option>Nissan</option><option>Mazda</option>
          </select>
        </div>
        <div class="form-group">
          <label>Modelo</label>
          <select>
            <option>Civic</option><option>Corolla</option><option>Focus</option>
            <option>Sentra</option><option>Mazda 3</option>
          </select>
        </div>
        <div class="form-group">
          <label>Color</label>
          <input type="text" placeholder="Rojo, Azul...">
        </div>
        <div class="form-group">
          <label>Kilometraje</label>
          <input type="number" placeholder="0">
        </div>
        <div class="form-group full">
          <label>Número de serie (VIN)</label>
          <input type="text" placeholder="17 caracteres" maxlength="17">
        </div>
        <div class="form-group full">
          <label>Propietario</label>
          <select>
            <option>— Seleccionar cliente —</option>
            <option>Juan Perez Lopez</option>
            <option>Maria Gomez Torres</option>
            <option>Carlos Ramirez Hernandez</option>
            <option>Ana Martinez Diaz</option>
            <option>Luis Sanchez Cruz</option>
          </select>
        </div>
        <div class="form-group">
          <label>Tipo de vehículo (catálogo)</label>
          <select><option>Sedan</option><option>SUV</option><option>Hatchback</option><option>Pickup</option><option>Deportivo</option></select>
        </div>
      </div>`,
    footer: true,
  },

  mecanico: {
    title: 'Nuevo técnico',
    body: `
      <div class="form-grid">
        <div class="form-group">
          <label>Nombre(s)</label>
          <input type="text" placeholder="Nombre(s)">
        </div>
        <div class="form-group">
          <label>Apellido paterno</label>
          <input type="text">
        </div>
        <div class="form-group">
          <label>Apellido materno</label>
          <input type="text">
        </div>
        <div class="form-group">
          <label>Teléfono</label>
          <input type="tel" placeholder="10 dígitos">
        </div>
        <div class="form-group full">
          <label>Correo electrónico</label>
          <input type="email" placeholder="mecanico@taller.com">
        </div>
        <div class="form-group">
          <label>Hora de entrada</label>
          <input type="time" value="08:00">
        </div>
        <div class="form-group">
          <label>Hora de salida</label>
          <input type="time" value="17:00">
        </div>
        <div class="form-group full">
          <label>Especialidades</label>
          <select>
            <option>Mecanica General</option><option>Electricidad</option><option>Motores</option>
            <option>Frenos</option><option>Suspension</option>
          </select>
        </div>
      </div>`,
    footer: true,
  },

  diagnostico: {
    title: 'Nuevo diagnóstico',
    body: `
      <div class="form-grid">
        <div class="form-group full">
          <label>Servicio relacionado</label>
          <select>
            <option>— Seleccionar servicio —</option>
            <option>#0001 — Juan Perez (Honda Civic)</option>
            <option>#0002 — Maria Gomez (Toyota Corolla)</option>
            <option>#0003 — Carlos Ramirez (Ford Focus)</option>
            <option>#0004 — Ana Martinez (Nissan Sentra)</option>
            <option>#0005 — Luis Sanchez (Mazda 3)</option>
          </select>
        </div>
        <div class="form-group full">
          <label>Falla detectada</label>
          <textarea placeholder="Describir la falla encontrada..."></textarea>
        </div>
        <div class="form-group full">
          <label>Pieza afectada</label>
          <input type="text" placeholder="Ej: Bujias, Pastillas de freno...">
        </div>
        <div class="form-group">
          <label>Tiempo estimado de reparación</label>
          <input type="text" placeholder="Ej: 2 horas, 1 día">
        </div>
        <div class="form-group">
          <label>Costo estimado ($)</label>
          <input type="number" placeholder="0.00">
        </div>
      </div>`,
    footer: true,
  },

  refaccion: {
    title: 'Nueva refacción',
    body: `
      <div class="form-grid">
        <div class="form-group full">
          <label>Nombre de la refacción</label>
          <input type="text" placeholder="Nombre de la refacción">
        </div>
        <div class="form-group">
          <label>Código</label>
          <input type="text" placeholder="Ej. BUJ001">
        </div>
        <div class="form-group">
          <label>Cantidad en stock</label>
          <input type="number" min="0" value="0">
        </div>
        <div class="form-group">
          <label>Precio unitario ($)</label>
          <input type="number" placeholder="0.00" step="0.01">
        </div>
        <div class="form-group">
          <label>Stock mínimo (alerta)</label>
          <input type="number" min="0" value="5">
        </div>
        <div class="form-group full">
          <label>Proveedor</label>
          <input type="text" placeholder="Nombre del proveedor">
        </div>
      </div>`,
    footer: true,
  },

  pago: {
    title: 'Nueva facturación',
    body: `
      <div class="form-grid">
        <div class="form-group full">
          <label>Servicio</label>
          <select>
            <option>— Seleccionar servicio completado —</option>
            <option>#0001 — Juan Perez — Honda Civic</option>
            <option>#0002 — Maria Gomez — Toyota Corolla</option>
            <option>#0003 — Carlos Ramirez — Ford Focus</option>
            <option>#0004 — Ana Martinez — Nissan Sentra</option>
            <option>#0005 — Luis Sanchez — Mazda 3</option>
          </select>
        </div>
        <div class="form-group">
          <label>Mano de obra ($)</label>
          <input type="number" placeholder="0.00" step="0.01">
        </div>
        <div class="form-group">
          <label>Refacciones ($)</label>
          <input type="number" placeholder="0.00" step="0.01">
        </div>
        <div class="form-group full">
          <label>Servicios adicionales ($)</label>
          <input type="number" placeholder="0.00" step="0.01">
        </div>
        <div class="form-group full">
          <label>Notas</label>
          <textarea placeholder="Observaciones de la factura..."></textarea>
        </div>
      </div>`,
    footer: true,
  },

  'ver-servicio': {
    title: 'Detalle del servicio',
    body: `
      <div class="detail-row"><span class="detail-label">Cliente</span><span class="detail-value">Juan Perez Lopez</span></div>
      <div class="detail-row"><span class="detail-label">Vehículo</span><span class="detail-value">Honda Civic 2020 — ABC1234</span></div>
      <div class="detail-row"><span class="detail-label">Mecánico</span><span class="detail-value">Pedro Lopez</span></div>
      <div class="detail-row"><span class="detail-label">Fecha</span><span class="detail-value">01/05/2026</span></div>
      <div class="detail-row"><span class="detail-label">Hora entrada</span><span class="detail-value">09:00</span></div>
      <div class="detail-row"><span class="detail-label">Hora salida</span><span class="detail-value">11:00</span></div>
      <div class="detail-row"><span class="detail-label">Nivel combustible</span><span class="detail-value">½</span></div>
      <div class="detail-row"><span class="detail-label">Motivo</span><span class="detail-value">Afinacion</span></div>
      <div class="detail-row"><span class="detail-label">Observaciones</span><span class="detail-value">Cliente reporta falla</span></div>
      <div class="detail-row"><span class="detail-label">Estado</span><span class="detail-value"><span class="status status-done">Completado</span></span></div>`,
    footer: false,
    footerHtml: `<button class="btn" onclick="closeModal()">Cerrar</button><button class="btn btn-primary">Editar</button>`,
  },

  'confirm-delete': {
    title: 'Confirmar eliminación',
    body: `
      <div class="confirm-body">
        <p style="font-size:15px;font-weight:600;color:var(--text-primary);margin-bottom:8px">¿Seguro que desea eliminar este registro?</p>
        <p>Esta acción no se puede deshacer.</p>
      </div>`,
    footer: false,
    footerHtml: `<button class="btn" onclick="closeModal()">Cancelar</button><button class="btn btn-primary" style="background:#A32D2D;border-color:#A32D2D" onclick="closeModal()">Eliminar</button>`,
  },
};

/* ── Abrir modal ────────────────────────────── */
function openModal(type) {
  const cfg = modalContent[type];
  if (!cfg) return;

  document.getElementById('modal-title').textContent = cfg.title;
  document.getElementById('modal-body').innerHTML = cfg.body;

  const footer = document.getElementById('modal-footer');
  if (cfg.footer === false && cfg.footerHtml) {
    footer.innerHTML = cfg.footerHtml;
  } else {
    footer.innerHTML = `
      <button class="btn" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary">Guardar</button>`;
  }

  document.getElementById('modal-overlay').style.display = 'flex';
}

function closeModal() {
  document.getElementById('modal-overlay').style.display = 'none';
}

function closeOnBg(e) {
  if (e.target === document.getElementById('modal-overlay')) closeModal();
}

/* ── Gráfica de barras (dashboard) ─────────── */
function renderBarChart() {
  const months = ['E','F','M','A','M','J','J','A','S','O','N','D'];
  const vals   = [38, 42, 55, 61, 70, 58, 82, 76, 65, 71, 68, 84];
  const max    = Math.max(...vals);
  const bc     = document.getElementById('barChart');
  if (!bc) return;

  bc.innerHTML = months.map((m, i) => `
    <div class="bar-wrap">
      <div class="bar-val">${vals[i]}</div>
      <div class="bar ${i === vals.indexOf(max) ? 'highlight' : ''}"
           style="height:${Math.round(vals[i] / max * 90)}px"
           title="${vals[i]} servicios"></div>
      <div class="bar-label">${m}</div>
    </div>`).join('');
}

/* ── Inicialización ─────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  renderBarChart();

  // Cerrar modal con Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
});