/* ==========================================
   FUNCIONES AVANZADAS - SISTEMA COMPLETO
   El Galpón - Persistencia, Reportes y Más
   ========================================== */

// ==========================================
// PERSISTENCIA CON LOCAL STORAGE
// ==========================================

const DataPersistence = {
    // Guardar todos los datos
    saveAll() {
        try {
            localStorage.setItem('elgalpon_productos', JSON.stringify(DB.productos));
            localStorage.setItem('elgalpon_usuarios', JSON.stringify(DB.usuarios));
            localStorage.setItem('elgalpon_proveedores', JSON.stringify(DB.proveedores));
            localStorage.setItem('elgalpon_movimientos', JSON.stringify(DB.movimientos));
            localStorage.setItem('elgalpon_lastBackup', new Date().toISOString());
            return true;
        } catch (e) {
            console.error('Error al guardar datos:', e);
            return false;
        }
    },

    // Cargar todos los datos
    loadAll() {
        try {
            const productos = localStorage.getItem('elgalpon_productos');
            const usuarios = localStorage.getItem('elgalpon_usuarios');
            const proveedores = localStorage.getItem('elgalpon_proveedores');
            const movimientos = localStorage.getItem('elgalpon_movimientos');

            if (productos) DB.productos = JSON.parse(productos);
            if (usuarios) DB.usuarios = JSON.parse(usuarios);
            if (proveedores) DB.proveedores = JSON.parse(proveedores);
            if (movimientos) {
                DB.movimientos = JSON.parse(movimientos);
                // Convertir strings de fecha a objetos Date
                DB.movimientos.forEach(m => m.fecha = new Date(m.fecha));
            }
            return true;
        } catch (e) {
            console.error('Error al cargar datos:', e);
            return false;
        }
    },

    // Exportar datos a JSON
    exportToJSON() {
        const data = {
            version: '2.0',
            fecha: new Date().toISOString(),
            productos: DB.productos,
            usuarios: DB.usuarios,
            proveedores: DB.proveedores,
            movimientos: DB.movimientos
        };

        const dataStr = JSON.stringify(data, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = `elgalpon_backup_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
    },

    // Importar datos desde JSON
    importFromJSON(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const data = JSON.parse(e.target.result);
                    if (data.version && data.productos) {
                        DB.productos = data.productos;
                        DB.usuarios = data.usuarios || DB.usuarios;
                        DB.proveedores = data.proveedores || DB.proveedores;
                        DB.movimientos = data.movimientos || DB.movimientos;
                        this.saveAll();
                        resolve(true);
                    } else {
                        reject('Formato de archivo inválido');
                    }
                } catch (error) {
                    reject(error);
                }
            };
            reader.readAsText(file);
        });
    }
};

// ==========================================
// GENERACIÓN DE REPORTES PDF
// ==========================================

const ReportGenerator = {
    // Generar reporte de inventario
    async generateInventoryReport() {
        showToast('Preparando reporte de inventario...', 'info', 2000);

        await this.delay(1500);

        const reportData = this.prepareInventoryData();
        const html = this.createInventoryHTML(reportData);

        // Simular descarga de PDF
        this.downloadHTML(html, 'inventario_completo');

        showToast('Reporte de inventario generado exitosamente', 'success');

        // Registrar movimiento
        this.logReportGeneration('Inventario Completo');
    },

    // Generar reporte de stock bajo
    async generateLowStockReport() {
        showToast('Generando reporte de stock bajo...', 'info', 2000);

        await this.delay(1500);

        const lowStockProducts = DB.productos.filter(p => p.stock <= p.stockMin);
        const html = this.createLowStockHTML(lowStockProducts);

        this.downloadHTML(html, 'productos_stock_bajo');

        showToast('Reporte de stock bajo generado', 'success');
        this.logReportGeneration('Stock Bajo');
    },

    // Generar reporte de valoración
    async generateValuationReport() {
        showToast('Calculando valoración financiera...', 'info', 2000);

        await this.delay(1500);

        const valuation = this.calculateValuation();
        const html = this.createValuationHTML(valuation);

        this.downloadHTML(html, 'valoracion_financiera');

        showToast('Reporte de valoración generado', 'success');
        this.logReportGeneration('Valoración Financiera');
    },

    // Generar reporte de proveedores
    async generateSuppliersReport() {
        showToast('Preparando reporte de proveedores...', 'info', 2000);

        await this.delay(1500);

        const html = this.createSuppliersHTML();

        this.downloadHTML(html, 'reporte_proveedores');

        showToast('Reporte de proveedores generado', 'success');
        this.logReportGeneration('Proveedores');
    },

    // Preparar datos de inventario
    prepareInventoryData() {
        const totalValue = DB.productos.reduce((sum, p) => sum + (p.stock * p.precioCompra), 0);
        const totalSaleValue = DB.productos.reduce((sum, p) => sum + (p.stock * p.precioVenta), 0);
        const potentialProfit = totalSaleValue - totalValue;

        return {
            fecha: new Date().toLocaleString('es-CO'),
            totalProductos: DB.productos.length,
            valorCompra: totalValue,
            valorVenta: totalSaleValue,
            ganancia: potentialProfit,
            margen: ((potentialProfit / totalValue) * 100).toFixed(2),
            productos: DB.productos
        };
    },

    // Calcular valoración
    calculateValuation() {
        const byCategory = {};

        DB.productos.forEach(p => {
            if (!byCategory[p.categoria]) {
                byCategory[p.categoria] = {
                    nombre: DB.categorias[p.categoria].nombre,
                    productos: 0,
                    valorCompra: 0,
                    valorVenta: 0
                };
            }
            byCategory[p.categoria].productos++;
            byCategory[p.categoria].valorCompra += p.stock * p.precioCompra;
            byCategory[p.categoria].valorVenta += p.stock * p.precioVenta;
        });

        return byCategory;
    },

    // Crear HTML de inventario
    createInventoryHTML(data) {
        return `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Reporte de Inventario - El Galpón</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 40px; }
        .header { text-align: center; margin-bottom: 30px; }
        .header h1 { color: #059669; margin-bottom: 5px; }
        .header p { color: #666; margin: 0; }
        .summary { background: #f3f4f6; padding: 20px; border-radius: 8px; margin-bottom: 30px; }
        .summary-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; }
        .summary-item { text-align: center; }
        .summary-item .label { font-size: 12px; color: #666; }
        .summary-item .value { font-size: 24px; font-weight: bold; color: #059669; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { padding: 12px; text-align: left; border-bottom: 1px solid #e5e7eb; }
        th { background: #059669; color: white; font-weight: 600; }
        tr:hover { background: #f9fafb; }
        .footer { margin-top: 40px; text-align: center; color: #666; font-size: 12px; }
    </style>
</head>
<body>
    <div class="header">
        <h1>🐾 EL GALPÓN</h1>
        <p>Agropecuaria y Veterinaria - Alcalá, Valle del Cauca</p>
        <p>Calle 5 #4-33 | contacto@elgalpon-alcala.com</p>
        <h2>Reporte de Inventario Completo</h2>
        <p>${data.fecha}</p>
    </div>
    
    <div class="summary">
        <div class="summary-grid">
            <div class="summary-item">
                <div class="label">Total Productos</div>
                <div class="value">${data.totalProductos}</div>
            </div>
            <div class="summary-item">
                <div class="label">Valor de Compra</div>
                <div class="value">$${this.formatNumber(data.valorCompra)}</div>
            </div>
            <div class="summary-item">
                <div class="label">Valor de Venta</div>
                <div class="value">$${this.formatNumber(data.valorVenta)}</div>
            </div>
            <div class="summary-item">
                <div class="label">Ganancia Potencial</div>
                <div class="value">$${this.formatNumber(data.ganancia)}</div>
            </div>
            <div class="summary-item">
                <div class="label">Margen Promedio</div>
                <div class="value">${data.margen}%</div>
            </div>
        </div>
    </div>
    
    <table>
        <thead>
            <tr>
                <th>Código</th>
                <th>Producto</th>
                <th>Categoría</th>
                <th>Stock</th>
                <th>P. Compra</th>
                <th>P. Venta</th>
                <th>Valor Total</th>
            </tr>
        </thead>
        <tbody>
            ${data.productos.map(p => `
                <tr>
                    <td>${p.codigo}</td>
                    <td>${p.nombre}</td>
                    <td>${DB.categorias[p.categoria].nombre}</td>
                    <td>${p.stock}</td>
                    <td>$${this.formatNumber(p.precioCompra)}</td>
                    <td>$${this.formatNumber(p.precioVenta)}</td>
                    <td>$${this.formatNumber(p.stock * p.precioCompra)}</td>
                </tr>
            `).join('')}
        </tbody>
    </table>
    
    <div class="footer">
        <p>Generado por El Galpón - Sistema de Gestión de Inventario</p>
        <p>Desarrollado por Samuel Gómez Jaramillo</p>
    </div>
</body>
</html>
        `;
    },

    // Crear HTML de stock bajo
    createLowStockHTML(products) {
        const totalReposicion = products.reduce((sum, p) => {
            const faltante = p.stockMin - p.stock;
            return sum + (faltante * p.precioCompra);
        }, 0);

        return `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Reporte de Stock Bajo - El Galpón</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 40px; }
        .header { text-align: center; margin-bottom: 30px; }
        .header h1 { color: #F59E0B; margin-bottom: 5px; }
        .alert { background: #FEF3C7; padding: 20px; border-left: 4px solid #F59E0B; margin-bottom: 30px; }
        table { width: 100%; border-collapse: collapse; }
        th, td { padding: 12px; text-align: left; border-bottom: 1px solid #e5e7eb; }
        th { background: #F59E0B; color: white; }
        .critical { color: #EF4444; font-weight: bold; }
        .warning { color: #F59E0B; font-weight: bold; }
    </style>
</head>
<body>
    <div class="header">
        <h1>⚠️ PRODUCTOS CON STOCK BAJO</h1>
        <p>El Galpón - ${new Date().toLocaleString('es-CO')}</p>
    </div>
    
    <div class="alert">
        <h3>⚠️ Atención Requerida</h3>
        <p><strong>${products.length}</strong> productos requieren reabastecimiento</p>
        <p>Inversión necesaria: <strong>$${this.formatNumber(totalReposicion)}</strong></p>
    </div>
    
    <table>
        <thead>
            <tr>
                <th>Estado</th>
                <th>Código</th>
                <th>Producto</th>
                <th>Stock Actual</th>
                <th>Stock Mínimo</th>
                <th>Faltante</th>
                <th>Costo Reposición</th>
            </tr>
        </thead>
        <tbody>
            ${products.map(p => {
                const faltante = p.stockMin - p.stock;
                const costo = faltante * p.precioCompra;
                const status = p.stock <= p.stockMin * 0.3 ? 'critical' : 'warning';
                const statusText = status === 'critical' ? '🔴 Crítico' : '⚠️ Bajo';
                return `
                    <tr>
                        <td class="${status}">${statusText}</td>
                        <td>${p.codigo}</td>
                        <td>${p.nombre}</td>
                        <td>${p.stock}</td>
                        <td>${p.stockMin}</td>
                        <td>${faltante}</td>
                        <td>$${this.formatNumber(costo)}</td>
                    </tr>
                `;
            }).join('')}
        </tbody>
    </table>
    
    <div class="footer">
        <p>El Galpón - Alcalá, Valle del Cauca</p>
    </div>
</body>
</html>
        `;
    },

    // Crear HTML de valoración
    createValuationHTML(valuation) {
        return `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Valoración Financiera - El Galpón</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 40px; }
        .header { text-align: center; margin-bottom: 30px; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { padding: 15px; text-align: left; border-bottom: 1px solid #e5e7eb; }
        th { background: #059669; color: white; }
        .total-row { background: #f3f4f6; font-weight: bold; }
    </style>
</head>
<body>
    <div class="header">
        <h1>💰 VALORACIÓN FINANCIERA</h1>
        <p>El Galpón - ${new Date().toLocaleString('es-CO')}</p>
    </div>
    
    <table>
        <thead>
            <tr>
                <th>Categoría</th>
                <th>Productos</th>
                <th>Valor Compra</th>
                <th>Valor Venta</th>
                <th>Ganancia Potencial</th>
                <th>Margen</th>
            </tr>
        </thead>
        <tbody>
            ${Object.values(valuation).map(cat => {
                const ganancia = cat.valorVenta - cat.valorCompra;
                const margen = ((ganancia / cat.valorCompra) * 100).toFixed(1);
                return `
                    <tr>
                        <td>${cat.nombre}</td>
                        <td>${cat.productos}</td>
                        <td>$${this.formatNumber(cat.valorCompra)}</td>
                        <td>$${this.formatNumber(cat.valorVenta)}</td>
                        <td>$${this.formatNumber(ganancia)}</td>
                        <td>${margen}%</td>
                    </tr>
                `;
            }).join('')}
        </tbody>
    </table>
</body>
</html>
        `;
    },

    // Crear HTML de proveedores
    createSuppliersHTML() {
        return `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Reporte de Proveedores - El Galpón</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 40px; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { padding: 12px; text-align: left; border-bottom: 1px solid #e5e7eb; }
        th { background: #059669; color: white; }
        .deuda { color: #EF4444; font-weight: bold; }
    </style>
</head>
<body>
    <h1>Reporte de Proveedores</h1>
    <p>El Galpón - ${new Date().toLocaleString('es-CO')}</p>
    
    <table>
        <thead>
            <tr>
                <th>Proveedor</th>
                <th>Contacto</th>
                <th>Teléfono</th>
                <th>Productos</th>
                <th>Deuda Pendiente</th>
            </tr>
        </thead>
        <tbody>
            ${DB.proveedores.map(prov => `
                <tr>
                    <td>${prov.nombre}</td>
                    <td>${prov.contacto}</td>
                    <td>${prov.telefono}</td>
                    <td>${prov.productos}</td>
                    <td class="${prov.deuda > 0 ? 'deuda' : ''}">
                        ${prov.deuda > 0 ? '$' + this.formatNumber(prov.deuda) : 'Al día'}
                    </td>
                </tr>
            `).join('')}
        </tbody>
    </table>
</body>
</html>
        `;
    },

    // Descargar HTML como archivo
    downloadHTML(html, filename) {
        const blob = new Blob([html], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${filename}_${new Date().toISOString().split('T')[0]}.html`;
        a.click();
        URL.revokeObjectURL(url);
    },

    // Formatear números
    formatNumber(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    },

    // Registrar generación de reporte
    logReportGeneration(tipo) {
        DB.movimientos.unshift({
            id: DB.movimientos.length + 1,
            tipo: 'reporte',
            producto: tipo,
            codigo: 'REPORT',
            cantidad: 0,
            usuario: AppState.currentUser,
            fecha: new Date(),
            motivo: 'Generación de reporte'
        });
        DataPersistence.saveAll();
    },

    // Delay helper
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
};

// ==========================================
// GESTIÓN DE PERMISOS
// ==========================================

const PermissionsManager = {
    // Verificar permiso
    hasPermission(permission) {
        if (!AppState.currentUserData) return false;
        return AppState.currentUserData.permisos[permission] === true;
    },

    // Actualizar permisos de usuario
    updateUserPermissions(userId, permissions) {
        const user = DB.usuarios.find(u => u.id === userId);
        if (user) {
            user.permisos = { ...user.permisos, ...permissions };
            DataPersistence.saveAll();
            return true;
        }
        return false;
    },

    // Obtener permisos de usuario
    getUserPermissions(userId) {
        const user = DB.usuarios.find(u => u.id === userId);
        return user ? user.permisos : null;
    },

    // Aplicar restricciones de UI según permisos
    applyPermissionRestrictions() {
        const user = AppState.currentUserData;
        if (!user) return;

        // Ocultar elementos según permisos
        if (!user.permisos.agregarProductos) {
            document.querySelectorAll('[data-permission="agregarProductos"]').forEach(el => {
                el.style.display = 'none';
            });
        }

        if (!user.permisos.editarProductos) {
            document.querySelectorAll('[data-permission="editarProductos"]').forEach(el => {
                el.disabled = true;
                el.style.opacity = '0.5';
            });
        }

        if (!user.permisos.gestionarUsuarios) {
            document.querySelectorAll('[data-permission="gestionarUsuarios"]').forEach(el => {
                el.style.display = 'none';
            });
        }
    }
};

// ==========================================
// SISTEMA DE MOVIMIENTOS
// ==========================================

const MovementsTracker = {
    // Registrar entrada
    registerEntry(productCode, quantity, motivo = 'Compra a proveedor') {
        const product = DB.productos.find(p => p.codigo === productCode);
        if (!product) return false;

        product.stock += quantity;

        DB.movimientos.unshift({
            id: DB.movimientos.length + 1,
            tipo: 'entrada',
            producto: product.nombre,
            codigo: productCode,
            cantidad: quantity,
            usuario: AppState.currentUser,
            fecha: new Date(),
            motivo
        });

        DataPersistence.saveAll();
        return true;
    },

    // Registrar salida
    registerExit(productCode, quantity, motivo = 'Venta') {
        const product = DB.productos.find(p => p.codigo === productCode);
        if (!product || product.stock < quantity) return false;

        product.stock -= quantity;

        DB.movimientos.unshift({
            id: DB.movimientos.length + 1,
            tipo: 'salida',
            producto: product.nombre,
            codigo: productCode,
            cantidad: quantity,
            usuario: AppState.currentUser,
            fecha: new Date(),
            motivo
        });

        DataPersistence.saveAll();
        return true;
    },

    // Registrar ajuste
    registerAdjustment(productCode, adjustment, motivo = 'Ajuste de inventario') {
        const product = DB.productos.find(p => p.codigo === productCode);
        if (!product) return false;

        product.stock += adjustment;

        DB.movimientos.unshift({
            id: DB.movimientos.length + 1,
            tipo: 'ajuste',
            producto: product.nombre,
            codigo: productCode,
            cantidad: adjustment,
            usuario: AppState.currentUser,
            fecha: new Date(),
            motivo
        });

        DataPersistence.saveAll();
        return true;
    },

    // Obtener historial
    getHistory(limit = 50) {
        return DB.movimientos.slice(0, limit);
    },

    // Añadir método avanzado para registrar entradas con metadata (precio, lote, proveedor, referencia)
    registerEntryWithMeta(productCode, quantity, meta = {}) {
        const product = DB.productos.find(p => p.codigo === productCode);
        if (!product) return false;

        // Actualizar stock
        product.stock += quantity;

        const movimiento = {
            id: DB.movimientos.length + 1,
            tipo: 'entrada',
            producto: product.nombre,
            codigo: productCode,
            cantidad: quantity,
            usuario: AppState.currentUser || 'Sistema',
            fecha: new Date(),
            motivo: meta.motivo || 'Compra a proveedor',
            meta: {
                precioCompra: meta.precioCompra || product.precioCompra || 0,
                lote: meta.lote || null,
                proveedor: meta.proveedor || null,
                referencia: meta.referencia || null
            }
        };

        DB.movimientos.unshift(movimiento);

        // Actualizar precio de compra de referencia si se dio
        if (meta.precioCompra && meta.precioCompra > 0) {
            product.precioCompra = meta.precioCompra;
            // Mantener historial de precios de compra si se desea
            if (!product.precioCompraHistoria) product.precioCompraHistoria = [];
            product.precioCompraHistoria.push({ valor: meta.precioCompra, fecha: new Date().toISOString(), usuario: AppState.currentUser || 'Sistema' });
        }

        if (typeof DataPersistence !== 'undefined') {
            DataPersistence.saveAll();
        }

        return true;
    }
};

// Asegurar que MovementsTracker y DataPersistence existen en el scope global
window.MovementsTracker = typeof MovementsTracker !== 'undefined' ? MovementsTracker : MovementsTracker;
window.DataPersistence = typeof DataPersistence !== 'undefined' ? DataPersistence : DataPersistence;

// Inicializar persistencia al cargar
window.addEventListener('DOMContentLoaded', () => {
    DataPersistence.loadAll();
});

// Guardar antes de cerrar
window.addEventListener('beforeunload', () => {
    DataPersistence.saveAll();
});
