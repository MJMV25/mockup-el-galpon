/* ==========================================
   EL GALPÓN - SISTEMA DE INVENTARIO
   JavaScript Principal v2.0
   ========================================== */

// ==========================================
// DATOS SIMULADOS (Base de Datos Mock)
// ==========================================

const DB = {
    usuarios: [
        {
            id: 1,
            nombre: 'Manuela Gómez',
            username: 'manuela',
            password: 'admin123',
            email: 'manuela.gomez@elgalpon-alcala.com',
            rol: 'admin',
            activo: true,
            permisos: {
                verInventario: true,
                agregarProductos: true,
                editarProductos: true,
                eliminarProductos: true,
                verPresupuesto: true,
                generarReportes: true,
                gestionarUsuarios: true,
                configuracion: true,
                verProveedores: true,
                gestionarProveedores: true
            }
        },
        {
            id: 2,
            nombre: 'Carlos Manuel Gómez',
            username: 'carlos',
            password: 'admin123',
            email: 'carlos.gomez@elgalpon-alcala.com',
            rol: 'admin',
            activo: true,
            permisos: {
                verInventario: true,
                agregarProductos: true,
                editarProductos: true,
                eliminarProductos: true,
                verPresupuesto: true,
                generarReportes: true,
                gestionarUsuarios: true,
                configuracion: true,
                verProveedores: true,
                gestionarProveedores: true
            }
        },
        {
            id: 3,
            nombre: 'Sebastián Rodríguez',
            username: 'sebastian',
            password: 'emp123',
            email: 'sebastian.rodriguez@elgalpon-alcala.com',
            rol: 'empleado',
            activo: true,
            permisos: {
                verInventario: true,
                agregarProductos: false,
                editarProductos: false,
                eliminarProductos: false,
                verPresupuesto: true,
                generarReportes: true,
                gestionarUsuarios: false,
                configuracion: false,
                verProveedores: true,
                gestionarProveedores: false
            }
        }
    ],

    proveedores: [
        { id: 1, nombre: 'Purina Colombia', contacto: 'ventas@purina.com.co', telefono: '+57 310 123 4567', productos: 8, deuda: 0 },
        { id: 2, nombre: 'Mars Colombia', contacto: 'pedidos@mars.com.co', telefono: '+57 315 987 6543', productos: 5, deuda: 450000 },
        { id: 3, nombre: 'Bayer Animal Health', contacto: 'colombia@bayer.com', telefono: '+57 320 456 7890', productos: 12, deuda: 0 },
        { id: 4, nombre: 'Zoetis', contacto: 'info@zoetis.com.co', telefono: '+57 318 222 3333', productos: 7, deuda: 0 },
        { id: 5, nombre: 'Italcol', contacto: 'ventas@italcol.com', telefono: '+57 312 555 6666', productos: 10, deuda: 280000 },
        { id: 6, nombre: 'Syngenta', contacto: 'agro@syngenta.com', telefono: '+57 314 777 8888', productos: 6, deuda: 0 }
    ],

    movimientos: [
        { id: 1, tipo: 'entrada', producto: 'Cat Chow Gatitos 8kg', codigo: 'ALI-002', cantidad: 50, usuario: 'Manuela Gómez', fecha: new Date(2026, 1, 4, 10, 45), motivo: 'Compra a proveedor' },
        { id: 2, tipo: 'salida', producto: 'Semillas Maíz Híbrido 25kg', codigo: 'INS-002', cantidad: 5, usuario: 'Carlos Manuel Gómez', fecha: new Date(2026, 1, 4, 8, 15), motivo: 'Venta' },
        { id: 3, tipo: 'ajuste', producto: 'Vacuna Triple Canina', codigo: 'MED-002', cantidad: -2, usuario: 'Sebastián Rodríguez', fecha: new Date(2026, 1, 4, 9, 30), motivo: 'Corrección de inventario' },
        { id: 4, tipo: 'entrada', producto: 'Cama Ortopédica Perro XL', codigo: 'ACC-002', cantidad: 10, usuario: 'Manuela Gómez', fecha: new Date(2026, 1, 3, 15, 20), motivo: 'Compra a proveedor' }
    ],

    productos: [
        // ALIMENTOS PARA MASCOTAS
        { codigo: 'ALI-001', nombre: 'Dog Chow Adulto Razas Medianas 21kg', categoria: 'alimentos', subcategoria: 'Perros', stock: 45, stockMin: 20, precioCompra: 85000, precioVenta: 98000, proveedor: 'Purina Colombia', ubicacion: 'A-1' },
        { codigo: 'ALI-002', nombre: 'Cat Chow Gatitos 8kg', categoria: 'alimentos', subcategoria: 'Gatos', stock: 132, stockMin: 30, precioCompra: 62000, precioVenta: 75000, proveedor: 'Purina Colombia', ubicacion: 'A-2' },
        { codigo: 'ALI-003', nombre: 'Pedigree Adulto Carne 17kg', categoria: 'alimentos', subcategoria: 'Perros', stock: 3, stockMin: 20, precioCompra: 78000, precioVenta: 92000, proveedor: 'Mars Colombia', ubicacion: 'A-1' },
        { codigo: 'ALI-004', nombre: 'Whiskas Pollo Adulto 10kg', categoria: 'alimentos', subcategoria: 'Gatos', stock: 58, stockMin: 25, precioCompra: 55000, precioVenta: 68000, proveedor: 'Mars Colombia', ubicacion: 'A-2' },
        { codigo: 'ALI-005', nombre: 'Alimento Peces Tropicales 100g', categoria: 'alimentos', subcategoria: 'Peces', stock: 89, stockMin: 40, precioCompra: 8500, precioVenta: 12000, proveedor: 'TetraMin', ubicacion: 'A-4' },
        { codigo: 'ALI-006', nombre: 'Semillas Mixtas Aves 1kg', categoria: 'alimentos', subcategoria: 'Aves', stock: 67, stockMin: 30, precioCompra: 12000, precioVenta: 18000, proveedor: 'Agrícola del Valle', ubicacion: 'A-3' },
        { codigo: 'ALI-007', nombre: 'Concentrado Equinos 40kg', categoria: 'alimentos', subcategoria: 'Equinos', stock: 25, stockMin: 10, precioCompra: 95000, precioVenta: 115000, proveedor: 'Italcol', ubicacion: 'B-1' },
        { codigo: 'ALI-008', nombre: 'Concentrado Ganado Lechero 40kg', categoria: 'alimentos', subcategoria: 'Bovinos', stock: 48, stockMin: 15, precioCompra: 72000, precioVenta: 88000, proveedor: 'Italcol', ubicacion: 'B-1' },

        // MEDICAMENTOS VETERINARIOS
        { codigo: 'MED-001', nombre: 'Ivermectina 3.15% 50ml', categoria: 'medicamentos', subcategoria: 'Antiparasitarios', stock: 5, stockMin: 15, precioCompra: 28000, precioVenta: 35000, proveedor: 'Bayer Animal Health', ubicacion: 'C-1' },
        { codigo: 'MED-002', nombre: 'Vacuna Triple Canina', categoria: 'medicamentos', subcategoria: 'Vacunas', stock: 42, stockMin: 20, precioCompra: 18000, precioVenta: 25000, proveedor: 'Zoetis', ubicacion: 'C-2' },
        { codigo: 'MED-003', nombre: 'Antibiótico Amoxicilina 250mg', categoria: 'medicamentos', subcategoria: 'Antibióticos', stock: 78, stockMin: 30, precioCompra: 22000, precioVenta: 32000, proveedor: 'Bayer Animal Health', ubicacion: 'C-1' },
        { codigo: 'MED-004', nombre: 'Vacuna Antirrábica', categoria: 'medicamentos', subcategoria: 'Vacunas', stock: 65, stockMin: 25, precioCompra: 15000, precioVenta: 22000, proveedor: 'Zoetis', ubicacion: 'C-2' },
        { codigo: 'MED-005', nombre: 'Desparasitante Interno Canino', categoria: 'medicamentos', subcategoria: 'Antiparasitarios', stock: 95, stockMin: 40, precioCompra: 8500, precioVenta: 14000, proveedor: 'Bayer Animal Health', ubicacion: 'C-1' },
        { codigo: 'MED-006', nombre: 'Antibiótico Oxitetraciclina 100ml', categoria: 'medicamentos', subcategoria: 'Antibióticos', stock: 34, stockMin: 15, precioCompra: 45000, precioVenta: 58000, proveedor: 'Zoetis', ubicacion: 'C-1' },

        // SUPLEMENTOS ANIMALES
        { codigo: 'SUP-001', nombre: 'Vitamina E + Selenio Equinos 1L', categoria: 'suplementos', subcategoria: 'Vitaminas', stock: 6, stockMin: 8, precioCompra: 85000, precioVenta: 105000, proveedor: 'Vetoquinol', ubicacion: 'C-3' },
        { codigo: 'SUP-002', nombre: 'Calcio + Fósforo Bovinos 5kg', categoria: 'suplementos', subcategoria: 'Minerales', stock: 28, stockMin: 10, precioCompra: 42000, precioVenta: 55000, proveedor: 'Premex', ubicacion: 'C-3' },
        { codigo: 'SUP-003', nombre: 'Probióticos Caninos 60 tabs', categoria: 'suplementos', subcategoria: 'Probióticos', stock: 45, stockMin: 20, precioCompra: 35000, precioVenta: 48000, proveedor: 'Nutramax', ubicacion: 'C-4' },
        { codigo: 'SUP-004', nombre: 'Omega 3 Perros y Gatos 120ml', categoria: 'suplementos', subcategoria: 'Ácidos Grasos', stock: 52, stockMin: 25, precioCompra: 28000, precioVenta: 38000, proveedor: 'Nordic Naturals', ubicacion: 'C-4' },
        { codigo: 'SUP-005', nombre: 'Complejo B Inyectable 100ml', categoria: 'suplementos', subcategoria: 'Vitaminas', stock: 38, stockMin: 15, precioCompra: 32000, precioVenta: 45000, proveedor: 'Vetoquinol', ubicacion: 'C-3' },

        // INSUMOS AGRÍCOLAS
        { codigo: 'INS-001', nombre: 'Fertilizante NPK 15-15-15 50kg', categoria: 'insumos', subcategoria: 'Fertilizantes', stock: 8, stockMin: 10, precioCompra: 58000, precioVenta: 72000, proveedor: 'Yara Colombia', ubicacion: 'D-1' },
        { codigo: 'INS-002', nombre: 'Semillas Maíz Híbrido 25kg', categoria: 'insumos', subcategoria: 'Semillas', stock: 35, stockMin: 12, precioCompra: 180000, precioVenta: 220000, proveedor: 'Syngenta', ubicacion: 'D-2' },
        { codigo: 'INS-003', nombre: 'Herbicida Glifosato 20L', categoria: 'insumos', subcategoria: 'Herbicidas', stock: 22, stockMin: 8, precioCompra: 125000, precioVenta: 155000, proveedor: 'Bayer CropScience', ubicacion: 'D-3' },
        { codigo: 'INS-004', nombre: 'Insecticida Cipermetrina 1L', categoria: 'insumos', subcategoria: 'Insecticidas', stock: 45, stockMin: 20, precioCompra: 42000, precioVenta: 55000, proveedor: 'Syngenta', ubicacion: 'D-3' },
        { codigo: 'INS-005', nombre: 'Abono Orgánico Compostaje 40kg', categoria: 'insumos', subcategoria: 'Fertilizantes', stock: 68, stockMin: 25, precioCompra: 25000, precioVenta: 35000, proveedor: 'Bioagrícola', ubicacion: 'D-1' },
        { codigo: 'INS-006', nombre: 'Semillas Pasto Ryegrass 10kg', categoria: 'insumos', subcategoria: 'Semillas', stock: 42, stockMin: 15, precioCompra: 85000, precioVenta: 105000, proveedor: 'Semillas del Valle', ubicacion: 'D-2' },

        // ACCESORIOS PARA MASCOTAS
        { codigo: 'ACC-001', nombre: 'Collar Antipulgas Perro L', categoria: 'accesorios', subcategoria: 'Collares', stock: 12, stockMin: 15, precioCompra: 22000, precioVenta: 32000, proveedor: 'Seresto', ubicacion: 'E-1' },
        { codigo: 'ACC-002', nombre: 'Cama Ortopédica Perro XL', categoria: 'accesorios', subcategoria: 'Camas', stock: 18, stockMin: 8, precioCompra: 125000, precioVenta: 165000, proveedor: 'PetHome', ubicacion: 'E-2' },
        { codigo: 'ACC-003', nombre: 'Juguete Mordedor Resistente', categoria: 'accesorios', subcategoria: 'Juguetes', stock: 85, stockMin: 30, precioCompra: 18000, precioVenta: 28000, proveedor: 'Kong', ubicacion: 'E-3' },
        { codigo: 'ACC-004', nombre: 'Transportadora Gato Mediana', categoria: 'accesorios', subcategoria: 'Transportadoras', stock: 24, stockMin: 10, precioCompra: 65000, precioVenta: 85000, proveedor: 'Petmate', ubicacion: 'E-4' },
        { codigo: 'ACC-005', nombre: 'Correa Retráctil 5m', categoria: 'accesorios', subcategoria: 'Correas', stock: 56, stockMin: 25, precioCompra: 35000, precioVenta: 48000, proveedor: 'Flexi', ubicacion: 'E-1' },
        { codigo: 'ACC-006', nombre: 'Bebedero Automático Gatos', categoria: 'accesorios', subcategoria: 'Comederos', stock: 32, stockMin: 15, precioCompra: 75000, precioVenta: 98000, proveedor: 'Catit', ubicacion: 'E-5' },
        { codigo: 'ACC-007', nombre: 'Rascador Torre Gatos 120cm', categoria: 'accesorios', subcategoria: 'Rascadores', stock: 14, stockMin: 6, precioCompra: 145000, precioVenta: 185000, proveedor: 'PetHome', ubicacion: 'E-2' }
    ],

    categorias: {
        alimentos: {
            nombre: 'Alimentos para Mascotas',
            icono: 'fa-bone',
            color: '#3B82F6',
            subcategorias: ['Perros', 'Gatos', 'Aves', 'Peces', 'Roedores', 'Equinos', 'Bovinos', 'Porcinos']
        },
        medicamentos: {
            nombre: 'Medicamentos Veterinarios',
            icono: 'fa-pills',
            color: '#F59E0B',
            subcategorias: ['Vacunas', 'Antiparasitarios', 'Antibióticos', 'Antiinflamatorios', 'Analgésicos', 'Dermatológicos']
        },
        suplementos: {
            nombre: 'Suplementos Animales',
            icono: 'fa-capsules',
            color: '#EC4899',
            subcategorias: ['Vitaminas', 'Minerales', 'Probióticos', 'Ácidos Grasos', 'Aminoácidos']
        },
        insumos: {
            nombre: 'Insumos Agrícolas',
            icono: 'fa-tractor',
            color: '#10B981',
            subcategorias: ['Fertilizantes', 'Semillas', 'Herbicidas', 'Insecticidas', 'Fungicidas', 'Herramientas']
        },
        accesorios: {
            nombre: 'Accesorios para Mascotas',
            icono: 'fa-paw',
            color: '#8B5CF6',
            subcategorias: ['Collares', 'Correas', 'Camas', 'Juguetes', 'Transportadoras', 'Comederos', 'Rascadores', 'Ropa']
        }
    }
};

// ==========================================
// ESTADO DE LA APLICACIÓN
// ==========================================

const AppState = {
    currentUser: null,
    currentRole: null,
    currentUserData: null,
    currentSection: 'dashboard',
    sidebarOpen: true
};

// ==========================================
// INICIALIZACIÓN
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    setupEventListeners();
    updateDate();
    setInterval(updateDate, 60000); // Actualizar cada minuto
    initDarkMode(); // Inicializar modo oscuro

    // Mensaje de bienvenida en consola
    console.log('%c🐾 El Galpón - Sistema de Inventario', 'color: #059669; font-size: 20px; font-weight: bold;');
    console.log('%cDesarrollado por Samuel Gómez Jaramillo', 'color: #6B7280; font-style: italic;');
    console.log('%cAlcalá, Valle del Cauca, Colombia', 'color: #6B7280;');
    console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #059669;');
    console.log('%cVersión: 2.0 | Frontend Mockup', 'color: #10B981;');
    console.log('%cUsuarios de prueba:', 'color: #3B82F6; font-weight: bold;');
    console.log('  👑 Admin: manuela / admin123');
    console.log('  👑 Admin: carlos / admin123');
    console.log('  👤 Empleado: sebastian / emp123');
    console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #059669;');
}

function setupEventListeners() {
    // Login
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Logout
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }

    // Navegación
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            if (section) {
                navigateTo(section);
            }
        });
    });

    // Toggle sidebar móvil
    const menuToggle = document.getElementById('menuToggle');
    if (menuToggle) {
        menuToggle.addEventListener('click', toggleSidebar);
    }

    const sidebarClose = document.getElementById('sidebarClose');
    if (sidebarClose) {
        sidebarClose.addEventListener('click', toggleSidebar);
    }

    // Formulario de producto
    const productForm = document.getElementById('productForm');
    if (productForm) {
        productForm.addEventListener('submit', handleProductSubmit);
    }

    // Calculadora de margen
    const precioCompra = document.getElementById('prodPrecioCompra');
    const precioVenta = document.getElementById('prodPrecioVenta');
    if (precioCompra && precioVenta) {
        precioCompra.addEventListener('input', calculateMargin);
        precioVenta.addEventListener('input', calculateMargin);
    }

    // Búsqueda global
    const globalSearch = document.getElementById('globalSearch');
    if (globalSearch) {
        globalSearch.addEventListener('input', debounce(handleGlobalSearch, 300));
        globalSearch.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                performSearch(this.value);
            }
        });
    }

    // FILTROS DE PRODUCTOS
    const productSearch = document.getElementById('productSearch');
    if (productSearch) {
        productSearch.addEventListener('input', debounce(applyProductFilters, 300));
    }

    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', applyProductFilters);
    }

    const stockFilter = document.getElementById('stockFilter');
    if (stockFilter) {
        stockFilter.addEventListener('change', applyProductFilters);
    }

    const sortFilter = document.getElementById('sortFilter');
    if (sortFilter) {
        sortFilter.addEventListener('change', applyProductFilters);
    }

    // Atajos de teclado
    document.addEventListener('keydown', handleKeyboardShortcuts);

    // Notificaciones
    const notificationBtn = document.getElementById('notificationBtn');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', showNotificationsPanel);
    }

    // Modo oscuro
    const darkModeToggle = document.getElementById('darkModeToggle');
    if (darkModeToggle) {
        darkModeToggle.addEventListener('change', function() {
            toggleDarkMode(this.checked);
        });
    }
}

// ==========================================
// AUTENTICACIÓN
// ==========================================

function handleLogin(e) {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;

    if (!username || !password) {
        showToast('Por favor complete todos los campos', 'warning');
        return;
    }

    // Buscar usuario en la base de datos
    const user = DB.usuarios.find(u =>
        u.username.toLowerCase() === username.toLowerCase() &&
        u.password === password &&
        u.activo
    );

    if (!user) {
        showToast('Usuario o contraseña incorrectos', 'error');
        return;
    }

    // Guardar información del usuario
    AppState.currentUser = user.nombre;
    AppState.currentRole = user.rol;
    AppState.currentUserData = user;

    // Actualizar UI
    document.getElementById('displayUserName').textContent = user.nombre;
    document.getElementById('displayUserRole').textContent = user.rol === 'admin' ? 'Administrador' : 'Empleado';
    document.getElementById('welcomeUser').textContent = user.nombre.split(' ')[0];

    // Actualizar avatar con iniciales
    const avatar = document.getElementById('userAvatar');
    const initials = user.nombre.split(' ').map(n => n[0]).join('').substring(0, 2);
    avatar.innerHTML = `<span style="font-weight: 600;">${initials}</span>`;
    if (user.rol === 'admin') {
        avatar.style.background = 'linear-gradient(135deg, #059669, #10B981)';
    } else {
        avatar.style.background = 'linear-gradient(135deg, #3B82F6, #2563EB)';
    }

    // Aplicar permisos según rol
    applyRolePermissions(user.rol);

    // Transición
    showToast(`¡Bienvenido, ${user.nombre}!`, 'success');

    setTimeout(() => {
        document.getElementById('loginScreen').classList.add('hidden');
        document.getElementById('dashboard').classList.remove('hidden');
        loadDashboardData();
        animateStats();
    }, 500);
}

function handleLogout() {
    AppState.currentUser = null;
    AppState.currentRole = null;

    document.getElementById('loginForm').reset();
    document.getElementById('dashboard').classList.add('hidden');
    document.getElementById('loginScreen').classList.remove('hidden');

    showToast('Sesión cerrada correctamente', 'info');
    navigateTo('dashboard');
}

function applyRolePermissions(role) {
    const adminElements = document.querySelectorAll('.admin-only');

    if (role === 'admin') {
        adminElements.forEach(el => {
            el.style.display = '';
            el.classList.remove('hidden');
        });
    } else {
        adminElements.forEach(el => {
            el.style.display = 'none';
        });
    }
}

function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleBtn = document.querySelector('.toggle-password i');

    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.classList.remove('fa-eye');
        toggleBtn.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleBtn.classList.remove('fa-eye-slash');
        toggleBtn.classList.add('fa-eye');
    }
}

// ==========================================
// NAVEGACIÓN
// ==========================================

function navigateTo(sectionName) {
    AppState.currentSection = sectionName;

    // Actualizar navegación activa
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-section') === sectionName) {
            item.classList.add('active');
        }
    });

    // Mostrar sección
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });

    const targetSection = document.getElementById(`section-${sectionName}`);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // Actualizar breadcrumb
    const titles = {
        'dashboard': 'Dashboard',
        'productos': 'Gestión de Productos',
        'nuevo-producto': 'Agregar Producto',
        'categorias': 'Categorías',
        'stock-bajo': 'Stock Bajo',
        'presupuesto': 'Presupuesto',
        'reportes': 'Reportes',
        'usuarios': 'Usuarios',
        'proveedores': 'Proveedores',
        'cotizaciones': 'Cotizaciones',
        'nueva-cotizacion': 'Nueva Cotización',
        'detalle-cotizacion': 'Detalle de Cotización',
        'comparador': 'Comparador Inteligente',
        'configuracion': 'Configuración'
    };

    document.getElementById('currentSection').textContent = titles[sectionName] || 'Dashboard';

    // Cerrar sidebar en móvil
    if (window.innerWidth <= 992) {
        document.getElementById('sidebar').classList.remove('active');
    }

    // Cargar datos según sección
    if (sectionName === 'productos') {
        loadProductsTable();
    } else if (sectionName === 'dashboard') {
        animateStats();
    } else if (sectionName === 'cotizaciones') {
        loadCotizacionesTable();
    }
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('active');
}

// ==========================================
// DATOS Y CARGA
// ==========================================

function loadDashboardData() {
    loadProductsTable();
}

function loadProductsTable(productsArray = null) {
    const tbody = document.getElementById('productsTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';

    const products = productsArray || DB.productos;

    products.forEach(producto => {
        const valorTotal = producto.stock * producto.precioCompra;
        const stockStatus = getStockStatus(producto.stock, producto.stockMin);
        const categoriaInfo = DB.categorias[producto.categoria];

        const row = document.createElement('tr');
        row.innerHTML = `
            <td><input type="checkbox" class="row-checkbox"></td>
            <td><span class="product-code">${producto.codigo}</span></td>
            <td>
                <div class="product-info">
                    <div class="product-img">
                        <i class="fas ${categoriaInfo.icono}"></i>
                    </div>
                    <div class="product-details">
                        <strong>${producto.nombre}</strong>
                        <span>${producto.subcategoria}</span>
                    </div>
                </div>
            </td>
            <td><span class="category-tag">${getCategoryEmoji(producto.categoria)} ${categoriaInfo.nombre.split(' ')[0]}</span></td>
            <td><span class="stock-indicator ${stockStatus.class}">${producto.stock}</span></td>
            <td>$${formatNumber(producto.precioCompra || 0)}</td>
            <td>$${formatNumber(producto.precioVenta)}</td>
            <td>$${formatNumber(valorTotal)}</td>
            <td class="admin-only">
                <div class="table-actions">
                    <button class="btn-icon" title="Ver detalle" onclick="viewProduct('${producto.codigo}')">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-icon" title="Ingreso" onclick="openIngresoModal('${producto.codigo}')">
                        <i class="fas fa-arrow-down"></i>
                    </button>
                    <button class="btn-icon" title="Editar" onclick="editProduct('${producto.codigo}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-icon danger" title="Eliminar" onclick="deleteProduct('${producto.codigo}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });

    // Reaplicar permisos
    if (AppState.currentRole) {
        applyRolePermissions(AppState.currentRole);
    }
}

function getStockStatus(stock, stockMin) {
    if (stock <= stockMin * 0.3) {
        return { class: 'critical', label: 'Crítico' };
    } else if (stock <= stockMin) {
        return { class: 'low', label: 'Bajo' };
    }
    return { class: 'normal', label: 'Normal' };
}

function getCategoryEmoji(categoria) {
    const emojis = {
        'alimentos': '🐕',
        'medicamentos': '💊',
        'suplementos': '💪',
        'insumos': '🌾',
        'accesorios': '🎀'
    };
    return emojis[categoria] || '📦';
}

// ==========================================
// PRODUCTOS - CRUD
// ==========================================

function viewProduct(codigo) {
    const producto = DB.productos.find(p => p.codigo === codigo);
    if (!producto) return;

    const categoriaInfo = DB.categorias[producto.categoria];
    const valorTotal = producto.stock * producto.precioCompra;
    const margen = ((producto.precioVenta - producto.precioCompra) / producto.precioCompra * 100).toFixed(1);

    const modal = document.getElementById('productDetailModal');
    const body = document.getElementById('productDetailBody');

    body.innerHTML = `
        <div class="product-detail">
            <div class="product-detail-header">
                <div class="product-detail-icon" style="background: ${categoriaInfo.color}20; color: ${categoriaInfo.color};">
                    <i class="fas ${categoriaInfo.icono}"></i>
                </div>
                <div>
                    <h2>${producto.nombre}</h2>
                    <span class="product-code">${producto.codigo}</span>
                </div>
            </div>
            
            <div class="product-detail-grid">
                <div class="detail-item">
                    <span class="detail-label">Categoría</span>
                    <span class="detail-value">${categoriaInfo.nombre}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Subcategoría</span>
                    <span class="detail-value">${producto.subcategoria}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Stock Actual</span>
                    <span class="detail-value">${producto.stock} unidades</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Stock Mínimo</span>
                    <span class="detail-value">${producto.stockMin} unidades</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Precio Compra</span>
                    <span class="detail-value">$${formatNumber(producto.precioCompra)}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Precio Venta</span>
                    <span class="detail-value">$${formatNumber(producto.precioVenta)}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Margen</span>
                    <span class="detail-value" style="color: var(--success);">${margen}%</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Valor en Inventario</span>
                    <span class="detail-value">$${formatNumber(valorTotal)}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Proveedor</span>
                    <span class="detail-value">${producto.proveedor}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Ubicación</span>
                    <span class="detail-value">${producto.ubicacion}</span>
                </div>
            </div>
        </div>
    `;

    modal.classList.add('active');
}

function editProduct(codigo) {
    const producto = DB.productos.find(p => p.codigo === codigo);
    if (!producto) return;

    navigateTo('nuevo-producto');

    // Llenar formulario
    setTimeout(() => {
        document.getElementById('prodCodigo').value = producto.codigo;
        document.getElementById('prodNombre').value = producto.nombre;
        document.getElementById('prodCategoria').value = producto.categoria;
        updateSubcategory();
        document.getElementById('prodSubcategoria').value = producto.subcategoria;
        // stock se gestiona mediante ingresos, mostrar como referencia en nota
        document.getElementById('prodStockMin').value = producto.stockMin;
        document.getElementById('prodPrecioCompra').value = producto.precioCompra || '';
        document.getElementById('prodPrecioVenta').value = producto.precioVenta;
        document.getElementById('prodUbicacion').value = producto.ubicacion;
        document.getElementById('prodFacturable').checked = !!producto.facturable;
        calculateMargin();
    }, 100);

    showToast(`Editando: ${producto.nombre}`, 'info');
}

function deleteProduct(codigo) {
    const producto = DB.productos.find(p => p.codigo === codigo);
    if (!producto) return;

    if (confirm(`¿Está seguro de eliminar "${producto.nombre}"?`)) {
        const index = DB.productos.findIndex(p => p.codigo === codigo);
        if (index > -1) {
            DB.productos.splice(index, 1);
            loadProductsTable();
            showToast('Producto eliminado correctamente', 'success');
        }
    }
}

function handleProductSubmit(e) {
    e.preventDefault();

    const formData = {
        codigo: document.getElementById('prodCodigo').value.trim(),
        nombre: document.getElementById('prodNombre').value.trim(),
        categoria: document.getElementById('prodCategoria').value,
        subcategoria: document.getElementById('prodSubcategoria').value,
        // stock siempre inicia en 0 cuando se crea nuevo producto
        stock: 0,
        stockMin: parseInt(document.getElementById('prodStockMin').value) || 10,
        precioCompra: parseInt(document.getElementById('prodPrecioCompra').value) || 0,
        precioVenta: parseInt(document.getElementById('prodPrecioVenta').value) || 0,
        proveedor: document.getElementById('prodProveedor').value || 'Sin especificar',
        ubicacion: document.getElementById('prodUbicacion').value || 'Sin asignar',
        descripcion: document.getElementById('prodDescripcion').value || '',
        facturable: document.getElementById('prodFacturable').checked || false
    };

    // Verificar si existe
    const existingIndex = DB.productos.findIndex(p => p.codigo === formData.codigo);

    if (existingIndex > -1) {
        // Mantener el stock existente
        formData.stock = DB.productos[existingIndex].stock;

        // Guardar historial de precio de venta si cambió
        if (DB.productos[existingIndex].precioVenta !== formData.precioVenta) {
            if (!DB.productos[existingIndex].precioHistoria) DB.productos[existingIndex].precioHistoria = [];
            DB.productos[existingIndex].precioHistoria.push({
                anterior: DB.productos[existingIndex].precioVenta,
                nuevo: formData.precioVenta,
                usuario: AppState.currentUser,
                fecha: new Date().toISOString()
            });
        }

        DB.productos[existingIndex] = { ...DB.productos[existingIndex], ...formData };

        showToast('Producto actualizado correctamente', 'success');
    } else {
        DB.productos.push(formData);

        showToast('Producto agregado correctamente (stock: 0). Registra ingresos para aumentar stock.', 'success');
    }

    // Guardar en localStorage
    if (typeof DataPersistence !== 'undefined') {
        DataPersistence.saveAll();
    }

    clearForm();
    navigateTo('productos');
}

// ==========================================
// INGRESOS - UI y Lógica
// ==========================================

function openIngresoModal(codigo) {
    const producto = DB.productos.find(p => p.codigo === codigo);
    if (!producto) return;

    document.getElementById('ingresoCodigo').value = codigo;
    document.getElementById('ingresoCantidad').value = '';
    document.getElementById('ingresoPrecio').value = '';
    document.getElementById('ingresoLote').value = '';
    document.getElementById('ingresoReferencia').value = '';

    // Poblar select de proveedores
    const proveedorSelect = document.getElementById('ingresoProveedor');
    proveedorSelect.innerHTML = '<option value="">Seleccionar proveedor...</option>';
    DB.proveedores.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p.nombre;
        opt.textContent = `${p.nombre} (${p.contacto})`;
        proveedorSelect.appendChild(opt);
    });

    const modal = document.getElementById('ingresoModal');
    modal.classList.add('active');
}

function registerIngresoFromModal() {
    const codigo = document.getElementById('ingresoCodigo').value;
    const cantidad = parseInt(document.getElementById('ingresoCantidad').value) || 0;
    const precio = parseFloat(document.getElementById('ingresoPrecio').value) || 0;
    const lote = document.getElementById('ingresoLote').value || '';
    const proveedor = document.getElementById('ingresoProveedor').value || 'Sin especificar';
    const referencia = document.getElementById('ingresoReferencia').value || '';

    if (!codigo || cantidad <= 0) {
        showToast('Complete cantidad y producto para registrar el ingreso', 'warning');
        return;
    }

    // Registrar entrada mediante MovementsTracker (que maneja Persistencia)
    if (typeof MovementsTracker !== 'undefined') {
        const success = MovementsTracker.registerEntryWithMeta(codigo, cantidad, {
            precioCompra: precio,
            lote,
            proveedor,
            referencia
        });

        if (success) {
            showToast('Ingreso registrado correctamente', 'success');
            DataPersistence.saveAll();
            closeModal();
            loadProductsTable();
        } else {
            showToast('Error registrando ingreso', 'error');
        }
    } else {
        showToast('Función de movimientos no disponible', 'error');
    }
}

// ==========================================
// BÚSQUEDA Y FILTROS
// ==========================================

function handleGlobalSearch(e) {
    const query = e.target.value.toLowerCase();
    if (query.length < 2) return;

    console.log('Buscando:', query);
}

function performSearch(query) {
    if (!query.trim()) return;

    const results = DB.productos.filter(p =>
        p.nombre.toLowerCase().includes(query.toLowerCase()) ||
        p.codigo.toLowerCase().includes(query.toLowerCase())
    );

    showToast(`${results.length} resultados encontrados`, 'info');
    navigateTo('productos');
}

function filterByCategory(categoria) {
    // Navegar a productos
    navigateTo('productos');

    // Aplicar filtro de categoría después de un pequeño delay para asegurar que la tabla se cargue
    setTimeout(() => {
        const categoryFilter = document.getElementById('categoryFilter');
        if (categoryFilter) {
            categoryFilter.value = categoria;
            applyProductFilters();
            showToast(`Filtrando por: ${DB.categorias[categoria]?.nombre || categoria}`, 'info', 2000);
        }
    }, 150);
}

function clearForm() {
    document.getElementById('productForm').reset();
    document.getElementById('marginPercent').textContent = '0%';
    document.getElementById('marginValue').textContent = '0';
}

function updateSubcategory() {
    const categoria = document.getElementById('prodCategoria').value;
    const subcategoriaSelect = document.getElementById('prodSubcategoria');

    subcategoriaSelect.innerHTML = '<option value="">Seleccionar subcategoría...</option>';

    if (categoria && DB.categorias[categoria]) {
        DB.categorias[categoria].subcategorias.forEach(sub => {
            const option = document.createElement('option');
            option.value = sub;
            option.textContent = sub;
            subcategoriaSelect.appendChild(option);
        });
    }
}

function calculateMargin() {
    const compra = parseFloat(document.getElementById('prodPrecioCompra').value) || 0;
    const venta = parseFloat(document.getElementById('prodPrecioVenta').value) || 0;

    if (compra > 0 && venta > 0) {
        const margen = ((venta - compra) / compra * 100).toFixed(1);
        const ganancia = venta - compra;

        document.getElementById('marginPercent').textContent = `${margen}%`;
        document.getElementById('marginValue').textContent = formatNumber(ganancia);
    } else {
        document.getElementById('marginPercent').textContent = '0%';
        document.getElementById('marginValue').textContent = '0';
    }
}

// Nueva función para aplicar todos los filtros de productos
function applyProductFilters() {
    const searchValue = document.getElementById('productSearch')?.value.toLowerCase() || '';
    const categoryValue = document.getElementById('categoryFilter')?.value || '';
    const stockValue = document.getElementById('stockFilter')?.value || '';
    const sortValue = document.getElementById('sortFilter')?.value || 'nombre';

    let filteredProducts = [...DB.productos];

    // Filtro de búsqueda
    if (searchValue) {
        filteredProducts = filteredProducts.filter(p =>
            p.nombre.toLowerCase().includes(searchValue) ||
            p.codigo.toLowerCase().includes(searchValue)
        );
    }

    // Filtro de categoría
    if (categoryValue) {
        filteredProducts = filteredProducts.filter(p => p.categoria === categoryValue);
    }

    // Filtro de stock
    if (stockValue === 'normal') {
        filteredProducts = filteredProducts.filter(p => p.stock > p.stockMin);
    } else if (stockValue === 'bajo') {
        filteredProducts = filteredProducts.filter(p => p.stock <= p.stockMin && p.stock > p.stockMin * 0.3);
    } else if (stockValue === 'critico') {
        filteredProducts = filteredProducts.filter(p => p.stock <= p.stockMin * 0.3);
    }

    // Ordenamiento
    switch (sortValue) {
        case 'nombre':
            filteredProducts.sort((a, b) => a.nombre.localeCompare(b.nombre));
            break;
        case 'precio-asc':
            filteredProducts.sort((a, b) => a.precioVenta - b.precioVenta);
            break;
        case 'precio-desc':
            filteredProducts.sort((a, b) => b.precioVenta - a.precioVenta);
            break;
        case 'stock':
            filteredProducts.sort((a, b) => b.stock - a.stock);
            break;
    }

    // Actualizar tabla con productos filtrados
    loadProductsTable(filteredProducts);

    // Mostrar resultado del filtrado
    const resultMessage = filteredProducts.length === DB.productos.length
        ? `Mostrando todos los ${filteredProducts.length} productos`
        : `Encontrados ${filteredProducts.length} de ${DB.productos.length} productos`;

    // Actualizar info de paginación
    const paginationInfo = document.querySelector('.pagination-info');
    if (paginationInfo) {
        const total = filteredProducts.length;
        const showing = Math.min(10, total);
        paginationInfo.innerHTML = `Mostrando <strong>1-${showing}</strong> de <strong>${total}</strong> productos`;
    }
}

// ==========================================
// REPORTES
// ==========================================

function generateReport(tipo) {
    const reportes = {
        'inventario': 'Inventario Completo',
        'stock-bajo': 'Productos Bajo Stock',
        'categorias': 'Análisis por Categoría',
        'valoracion': 'Valoración Financiera',
        'movimientos': 'Movimientos de Inventario',
        'proveedores': 'Reporte de Proveedores'
    };

    // Verificar permisos
    if (typeof PermissionsManager !== 'undefined' && !PermissionsManager.hasPermission('generarReportes')) {
        showToast('No tienes permisos para generar reportes', 'error');
        return;
    }

    showToast(`Generando: ${reportes[tipo]}...`, 'info', 2000);

    // Usar las funciones avanzadas de reportes
    setTimeout(async () => {
        try {
            if (typeof ReportGenerator !== 'undefined') {
                switch(tipo) {
                    case 'inventario':
                        await ReportGenerator.generateInventoryReport();
                        break;
                    case 'stock-bajo':
                        await ReportGenerator.generateLowStockReport();
                        break;
                    case 'valoracion':
                        await ReportGenerator.generateValuationReport();
                        break;
                    case 'proveedores':
                        await ReportGenerator.generateSuppliersReport();
                        break;
                    case 'categorias':
                        await ReportGenerator.generateValuationReport();
                        break;
                    case 'movimientos':
                        showToast('Generando reporte de movimientos...', 'info');
                        const movimientos = MovementsTracker.getHistory();
                        console.log('Movimientos:', movimientos);
                        showToast('Reporte de movimientos generado', 'success');
                        break;
                }
            } else {
                // Fallback si advanced-features no está cargado
                showToast(`${reportes[tipo]} generado exitosamente`, 'success');
            }
        } catch (error) {
            showToast('Error al generar reporte', 'error');
            console.error(error);
        }
    }, 500);
}

function exportProducts() {
    if (typeof PermissionsManager !== 'undefined' && !PermissionsManager.hasPermission('generarReportes')) {
        showToast('No tienes permisos para exportar datos', 'error');
        return;
    }

    showToast('Exportando productos...', 'info', 2000);

    setTimeout(() => {
        if (typeof DataPersistence !== 'undefined') {
            DataPersistence.exportToJSON();
            showToast('Datos exportados exitosamente', 'success');
        } else {
            showToast('Archivo exportado correctamente', 'success');
        }
    }, 1500);
}

// ==========================================
// GESTIÓN DE USUARIOS
// ==========================================

function openUserModal(userId = null) {
    const modal = document.getElementById('userModal');
    const form = document.getElementById('userForm');
    const title = document.getElementById('userModalTitle');

    if (userId) {
        // Editar usuario existente
        const user = DB.usuarios.find(u => u.id === userId);
        if (user) {
            title.textContent = 'Editar Usuario';
            document.getElementById('userName').value = user.nombre;
            document.getElementById('userEmail').value = user.email;
            document.getElementById('userUsername').value = user.username;
            document.getElementById('userPassword').value = user.password;
            document.getElementById('userRole').value = user.rol;
            document.getElementById('userActive').checked = user.activo;
            form.dataset.userId = userId;
        }
    } else {
        // Nuevo usuario
        title.textContent = 'Agregar Nuevo Usuario';
        form.reset();
        delete form.dataset.userId;
    }

    modal.classList.add('active');
}

function saveUser() {
    const form = document.getElementById('userForm');

    // Validar formulario
    if (!form.checkValidity()) {
        showToast('Por favor completa todos los campos requeridos', 'warning');
        return;
    }

    const userData = {
        nombre: document.getElementById('userName').value,
        email: document.getElementById('userEmail').value,
        username: document.getElementById('userUsername').value,
        password: document.getElementById('userPassword').value,
        rol: document.getElementById('userRole').value,
        activo: document.getElementById('userActive').checked
    };

    // Permisos por defecto según rol
    const permisos = userData.rol === 'admin' ? {
        verInventario: true,
        agregarProductos: true,
        editarProductos: true,
        eliminarProductos: true,
        verPresupuesto: true,
        generarReportes: true,
        gestionarUsuarios: true,
        configuracion: true,
        verProveedores: true,
        gestionarProveedores: true
    } : {
        verInventario: true,
        agregarProductos: false,
        editarProductos: false,
        eliminarProductos: false,
        verPresupuesto: true,
        generarReportes: true,
        gestionarUsuarios: false,
        configuracion: false,
        verProveedores: true,
        gestionarProveedores: false
    };

    userData.permisos = permisos;

    if (form.dataset.userId) {
        // Actualizar usuario existente
        const userId = parseInt(form.dataset.userId);
        const index = DB.usuarios.findIndex(u => u.id === userId);
        if (index > -1) {
            DB.usuarios[index] = { ...DB.usuarios[index], ...userData };
            showToast('Usuario actualizado correctamente', 'success');
        }
    } else {
        // Crear nuevo usuario
        const newUser = {
            id: DB.usuarios.length + 1,
            ...userData
        };
        DB.usuarios.push(newUser);
        showToast('Usuario creado correctamente', 'success');
    }

    // Guardar en localStorage
    if (typeof DataPersistence !== 'undefined') {
        DataPersistence.saveAll();
    }

    closeModal();
    refreshUsersList();
}

function refreshUsersList() {
    // Esta función actualizaría dinámicamente la lista de usuarios
    // Por ahora solo recargamos la página si estamos en la sección de usuarios
    if (AppState.currentSection === 'usuarios') {
        navigateTo('usuarios');
    }
}

function toggleUserStatus(userId) {
    const user = DB.usuarios.find(u => u.id === userId);
    if (user) {
        user.activo = !user.activo;
        showToast(`Usuario ${user.activo ? 'activado' : 'desactivado'}`, 'success');
        if (typeof DataPersistence !== 'undefined') {
            DataPersistence.saveAll();
        }
        refreshUsersList();
    }
}

function deleteUser(userId) {
    const user = DB.usuarios.find(u => u.id === userId);
    if (user && confirm(`¿Estás seguro de eliminar a ${user.nombre}?`)) {
        const index = DB.usuarios.findIndex(u => u.id === userId);
        if (index > -1) {
            DB.usuarios.splice(index, 1);
            showToast('Usuario eliminado correctamente', 'success');
            if (typeof DataPersistence !== 'undefined') {
                DataPersistence.saveAll();
            }
            refreshUsersList();
        }
    }
}

// ==========================================
// GESTIÓN DE IMÁGENES DE PRODUCTOS
// ==========================================

let currentProductImage = null;

function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    // Validar tamaño (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
        showToast('La imagen debe ser menor a 2MB', 'warning');
        return;
    }

    // Validar tipo
    if (!file.type.startsWith('image/')) {
        showToast('Por favor selecciona un archivo de imagen', 'warning');
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        currentProductImage = e.target.result;

        // Mostrar preview
        const preview = document.getElementById('imagePreview');
        const previewImg = document.getElementById('previewImg');
        const uploadArea = document.getElementById('fileUploadArea');

        previewImg.src = currentProductImage;
        preview.style.display = 'block';
        uploadArea.style.display = 'none';

        showToast('Imagen cargada correctamente', 'success', 2000);
    };

    reader.readAsDataURL(file);
}

function removeImage() {
    currentProductImage = null;

    const preview = document.getElementById('imagePreview');
    const previewImg = document.getElementById('previewImg');
    const uploadArea = document.getElementById('fileUploadArea');
    const fileInput = document.getElementById('prodImagen');

    previewImg.src = '';
    preview.style.display = 'none';
    uploadArea.style.display = 'block';
    fileInput.value = '';

    showToast('Imagen eliminada', 'info', 2000);
}

// Drag & Drop para imágenes
document.addEventListener('DOMContentLoaded', function() {
    const uploadArea = document.getElementById('fileUploadArea');
    if (uploadArea) {
        uploadArea.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.style.borderColor = 'var(--primary)';
            this.style.background = 'var(--primary-bg)';
        });

        uploadArea.addEventListener('dragleave', function(e) {
            e.preventDefault();
            this.style.borderColor = 'var(--gray-300)';
            this.style.background = 'var(--gray-50)';
        });

        uploadArea.addEventListener('drop', function(e) {
            e.preventDefault();
            this.style.borderColor = 'var(--gray-300)';
            this.style.background = 'var(--gray-50)';

            const file = e.dataTransfer.files[0];
            if (file) {
                const input = document.getElementById('prodImagen');
                const dataTransfer = new DataTransfer();
                dataTransfer.items.add(file);
                input.files = dataTransfer.files;

                handleImageUpload({ target: input });
            }
        });
    }
});

// ==========================================
// ACTIVIDAD Y TABS
// ==========================================

function filterActivity(periodo) {
    // Actualizar tabs activos
    document.querySelectorAll('.card-tabs .tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    const periodos = {
        'hoy': 'Hoy',
        'semana': 'Esta Semana',
        'mes': 'Este Mes'
    };

    showToast(`Mostrando actividad de: ${periodos[periodo]}`, 'info', 2000);
}

// ==========================================
// MODALES
// ==========================================

function showModal(tipo) {
    const modal = document.getElementById('confirmModal');
    modal.classList.add('active');
}

function closeModal() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
}

// Cerrar modal con click fuera
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal-overlay')) {
        closeModal();
    }
});

// Cerrar modal con Escape
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// ==========================================
// NOTIFICACIONES TOAST
// ==========================================

function showToast(message, type = 'info', duration = 4000) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icons = {
        success: 'fa-check',
        error: 'fa-times',
        warning: 'fa-exclamation',
        info: 'fa-info'
    };

    const titles = {
        success: 'Éxito',
        error: 'Error',
        warning: 'Advertencia',
        info: 'Información'
    };

    toast.innerHTML = `
        <div class="toast-icon">
            <i class="fas ${icons[type]}"></i>
        </div>
        <div class="toast-content">
            <span class="toast-title">${titles[type]}</span>
            <span class="toast-message">${message}</span>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;

    container.appendChild(toast);

    // Auto remover
    setTimeout(() => {
        toast.style.animation = 'toastSlide 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

function showNotificationsPanel() {
    // Obtener productos con bajo stock
    const lowStockProducts = DB.productos.filter(p => p.stock <= p.stockMin);
    const criticalProducts = lowStockProducts.filter(p => p.stock <= p.stockMin * 0.3);
    const warningProducts = lowStockProducts.filter(p => p.stock > p.stockMin * 0.3);

    // Crear panel de notificaciones
    const existingPanel = document.getElementById('notificationsPanel');
    if (existingPanel) {
        existingPanel.remove();
        return; // Toggle
    }

    const panel = document.createElement('div');
    panel.id = 'notificationsPanel';
    panel.className = 'notifications-panel';

    let notificationsHTML = `
        <div class="notifications-header">
            <h3><i class="fas fa-bell"></i> Notificaciones</h3>
            <button onclick="document.getElementById('notificationsPanel').remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
        <div class="notifications-body">
    `;

    if (lowStockProducts.length === 0) {
        notificationsHTML += `
            <div class="notification-empty">
                <i class="fas fa-check-circle"></i>
                <p>No hay notificaciones pendientes</p>
                <small>Todo el inventario está en niveles óptimos</small>
            </div>
        `;
    } else {
        if (criticalProducts.length > 0) {
            notificationsHTML += `<div class="notification-section">
                <h4><i class="fas fa-exclamation-circle"></i> Stock Crítico (${criticalProducts.length})</h4>`;
            criticalProducts.forEach(p => {
                notificationsHTML += `
                    <div class="notification-item critical">
                        <div class="notif-icon"><i class="fas fa-times-circle"></i></div>
                        <div class="notif-content">
                            <strong>${p.nombre}</strong>
                            <small>Stock: ${p.stock} | Mínimo: ${p.stockMin}</small>
                        </div>
                        <button class="notif-action" onclick="navigateTo('productos'); document.getElementById('notificationsPanel').remove();">
                            Ver
                        </button>
                    </div>
                `;
            });
            notificationsHTML += `</div>`;
        }

        if (warningProducts.length > 0) {
            notificationsHTML += `<div class="notification-section">
                <h4><i class="fas fa-exclamation-triangle"></i> Stock Bajo (${warningProducts.length})</h4>`;
            warningProducts.forEach(p => {
                notificationsHTML += `
                    <div class="notification-item warning">
                        <div class="notif-icon"><i class="fas fa-exclamation-circle"></i></div>
                        <div class="notif-content">
                            <strong>${p.nombre}</strong>
                            <small>Stock: ${p.stock} | Mínimo: ${p.stockMin}</small>
                        </div>
                        <button class="notif-action" onclick="navigateTo('productos'); document.getElementById('notificationsPanel').remove();">
                            Ver
                        </button>
                    </div>
                `;
            });
            notificationsHTML += `</div>`;
        }
    }

    notificationsHTML += `</div>
        <div class="notifications-footer">
            <button class="btn btn-sm btn-outline" onclick="document.getElementById('notificationsPanel').remove()">
                Cerrar
            </button>
            <button class="btn btn-sm btn-primary" onclick="navigateTo('stock-bajo'); document.getElementById('notificationsPanel').remove();">
                Ver todos
            </button>
        </div>
    `;

    panel.innerHTML = notificationsHTML;
    document.body.appendChild(panel);

    // Animación de entrada
    setTimeout(() => panel.classList.add('active'), 10);
}

// Función para modo oscuro
function toggleDarkMode(enabled) {
    if (enabled) {
        document.body.classList.add('dark-mode');
        localStorage.setItem('darkMode', 'enabled');
        showToast('Modo oscuro activado', 'success');
    } else {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('darkMode', 'disabled');
        showToast('Modo claro activado', 'success');
    }
}

// Función para el botón del header
function toggleThemeButton() {
    const isDark = document.body.classList.toggle('dark-mode');
    const btn = document.getElementById('themeToggleBtn');
    const icon = btn.querySelector('i');

    if (isDark) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
        localStorage.setItem('darkMode', 'enabled');
        showToast('Modo oscuro activado', 'success', 2000);
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
        localStorage.setItem('darkMode', 'disabled');
        showToast('Modo claro activado', 'success', 2000);
    }
}

// Inicializar modo oscuro guardado
function initDarkMode() {
    const darkMode = localStorage.getItem('darkMode');
    const toggle = document.getElementById('darkModeToggle');
    const headerBtn = document.getElementById('themeToggleBtn');

    if (darkMode === 'enabled') {
        document.body.classList.add('dark-mode');
        if (toggle) toggle.checked = true;
        if (headerBtn) {
            const icon = headerBtn.querySelector('i');
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    }
}

// ==========================================
// UTILIDADES
// ==========================================

function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function formatCurrency(num) {
    if (!num) return '0';
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString + 'T00:00:00');
    const options = { day: '2-digit', month: '2-digit', year: 'numeric' };
    return date.toLocaleDateString('es-CO', options);
}

function updateDate() {
    const dateEl = document.getElementById('currentDate');
    if (dateEl) {
        const now = new Date();
        const options = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
        dateEl.textContent = now.toLocaleDateString('es-CO', options);
    }
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function animateStats() {
    document.querySelectorAll('.stat-value[data-count]').forEach(el => {
        const target = parseInt(el.getAttribute('data-count'));
        animateNumber(el, 0, target, 1000);
    });
}

function animateNumber(element, start, end, duration) {
    const range = end - start;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 3); // Ease out cubic

        const current = Math.floor(start + range * easeProgress);
        element.textContent = formatNumber(current);

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

function handleKeyboardShortcuts(e) {
    // Ctrl + K para búsqueda
    if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        document.getElementById('globalSearch')?.focus();
    }

    // Escape para cerrar modales
    if (e.key === 'Escape') {
        closeModal();
    }
}

function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    showToast('Tema cambiado', 'info');
}

// ==========================================
// ESTILOS ADICIONALES DINÁMICOS
// ==========================================

const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    .product-code {
        font-family: 'Monaco', 'Consolas', monospace;
        font-size: 12px;
        padding: 4px 8px;
        background: var(--gray-100);
        border-radius: 4px;
        color: var(--gray-600);
    }
    
    .product-detail {
        padding: 8px 0;
    }
    
    .product-detail-header {
        display: flex;
        align-items: center;
        gap: 16px;
        margin-bottom: 24px;
        padding-bottom: 16px;
        border-bottom: 1px solid var(--gray-200);
    }
    
    .product-detail-icon {
        width: 56px;
        height: 56px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.5rem;
    }
    
    .product-detail-header h2 {
        font-size: 1.25rem;
        margin-bottom: 4px;
    }
    
    .product-detail-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 16px;
    }
    
    .detail-item {
        display: flex;
        flex-direction: column;
        gap: 4px;
    }
    
    .detail-label {
        font-size: 12px;
        color: var(--gray-500);
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }
    
    .detail-value {
        font-size: 15px;
        font-weight: 500;
        color: var(--gray-800);
    }
`;
document.head.appendChild(additionalStyles);

// ==========================================
// EXPORTAR FUNCIONES GLOBALES
// ==========================================

window.navigateTo = navigateTo;
window.viewProduct = viewProduct;
window.editProduct = editProduct;
window.deleteProduct = deleteProduct;
window.filterByCategory = filterByCategory;
window.generateReport = generateReport;
window.exportProducts = exportProducts;
window.showModal = showModal;
window.closeModal = closeModal;
window.togglePassword = togglePassword;
window.updateSubcategory = updateSubcategory;
window.clearForm = clearForm;
window.toggleTheme = toggleTheme;
window.openIngresoModal = openIngresoModal;
window.registerIngresoFromModal = registerIngresoFromModal;
window.filterActivity = filterActivity;
window.openUserModal = openUserModal;
window.saveUser = saveUser;
window.openSupplierModal = openSupplierModal;
window.viewSupplier = viewSupplier;
window.editSupplier = editSupplier;
window.contactSupplier = contactSupplier;
window.remindPayment = remindPayment;

// ==========================================
// FUNCIONES DE PROVEEDORES - GESTIÓN COMPLETA
// ==========================================

let currentSupplier = null;

function openSupplierModal(supplierId = null) {
    showToast('Abriendo formulario de proveedor...', 'info', 1500);
    // TODO: Implementar formulario de nuevo proveedor
}

function viewSupplier(id) {
    const supplier = DB.proveedores.find(s => s.id === id);
    if (!supplier) return;

    currentSupplier = supplier;

    const modal = document.getElementById('supplierDetailModal');
    const title = document.getElementById('supplierDetailTitle');
    const body = document.getElementById('supplierDetailBody');

    title.textContent = supplier.nombre;

    // Calcular historial simulado
    const comprasRealizadas = DB.movimientos.filter(m =>
        m.tipo === 'entrada' && m.meta && m.meta.proveedor === supplier.nombre
    );

    const totalCompras = comprasRealizadas.reduce((sum, m) =>
        sum + (m.meta.precioCompra * m.cantidad), 0
    );

    const productosComprados = [...new Set(comprasRealizadas.map(m => m.producto))];

    body.innerHTML = `
        <div class="supplier-detail">
            <div class="supplier-detail-header">
                <div class="supplier-avatar-large">${supplier.nombre.charAt(0)}</div>
                <div class="supplier-detail-info">
                    <h2>${supplier.nombre}</h2>
                    <p><i class="fas fa-envelope"></i> ${supplier.contacto}</p>
                    <p><i class="fas fa-phone"></i> ${supplier.telefono}</p>
                    <span class="status-badge ${supplier.deuda > 0 ? 'warning' : 'success'}">
                        ${supplier.deuda > 0 ? 'Con Deuda Pendiente' : 'Al Día'}
                    </span>
                </div>
            </div>

            <div class="supplier-metrics">
                <div class="metric-card">
                    <i class="fas fa-shopping-cart"></i>
                    <div>
                        <span class="metric-value">${comprasRealizadas.length}</span>
                        <span class="metric-label">Compras Realizadas</span>
                    </div>
                </div>
                <div class="metric-card">
                    <i class="fas fa-box"></i>
                    <div>
                        <span class="metric-value">${supplier.productos}</span>
                        <span class="metric-label">Productos Disponibles</span>
                    </div>
                </div>
                <div class="metric-card">
                    <i class="fas fa-dollar-sign"></i>
                    <div>
                        <span class="metric-value">$${formatNumber(totalCompras)}</span>
                        <span class="metric-label">Total Comprado</span>
                    </div>
                </div>
                <div class="metric-card ${supplier.deuda > 0 ? 'warning' : ''}">
                    <i class="fas fa-exclamation-circle"></i>
                    <div>
                        <span class="metric-value">$${formatNumber(supplier.deuda)}</span>
                        <span class="metric-label">Deuda Actual</span>
                    </div>
                </div>
            </div>

            <div class="tabs-container">
                <div class="tabs">
                    <button class="tab-btn active" onclick="showSupplierTab('compras')">Historial de Compras</button>
                    <button class="tab-btn" onclick="showSupplierTab('productos')">Productos</button>
                    <button class="tab-btn" onclick="showSupplierTab('pagos')">Pagos</button>
                </div>

                <div id="tab-compras" class="tab-content active">
                    <h4>Últimas Compras</h4>
                    ${comprasRealizadas.length > 0 ? `
                        <div class="table-container">
                            <table class="data-table">
                                <thead>
                                    <tr>
                                        <th>Fecha</th>
                                        <th>Producto</th>
                                        <th>Cantidad</th>
                                        <th>Precio Unit.</th>
                                        <th>Total</th>
                                        <th>Referencia</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${comprasRealizadas.slice(0, 10).map(m => `
                                        <tr>
                                            <td>${new Date(m.fecha).toLocaleDateString('es-CO')}</td>
                                            <td>${m.producto}</td>
                                            <td>${m.cantidad}</td>
                                            <td>$${formatNumber(m.meta.precioCompra)}</td>
                                            <td>$${formatNumber(m.meta.precioCompra * m.cantidad)}</td>
                                            <td>${m.meta.referencia || '-'}</td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    ` : '<p class="empty-state">No hay compras registradas con este proveedor</p>'}
                </div>

                <div id="tab-productos" class="tab-content">
                    <h4>Productos Comprados</h4>
                    ${productosComprados.length > 0 ? `
                        <div class="products-list">
                            ${productosComprados.map(prod => `
                                <div class="product-item">
                                    <i class="fas fa-box"></i>
                                    <span>${prod}</span>
                                </div>
                            `).join('')}
                        </div>
                    ` : '<p class="empty-state">No hay productos registrados</p>'}
                </div>

                <div id="tab-pagos" class="tab-content">
                    <h4>Historial de Pagos</h4>
                    ${supplier.pagos && supplier.pagos.length > 0 ? `
                        <div class="table-container">
                            <table class="data-table">
                                <thead>
                                    <tr>
                                        <th>Fecha</th>
                                        <th>Monto</th>
                                        <th>Método</th>
                                        <th>Referencia</th>
                                        <th>Usuario</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${supplier.pagos.map(p => `
                                        <tr>
                                            <td>${new Date(p.fecha).toLocaleDateString('es-CO')}</td>
                                            <td>$${formatNumber(p.monto)}</td>
                                            <td>${p.metodo}</td>
                                            <td>${p.referencia || '-'}</td>
                                            <td>${p.usuario}</td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    ` : '<p class="empty-state">No hay pagos registrados</p>'}
                </div>
            </div>
        </div>
    `;

    modal.classList.add('active');
}

function showSupplierTab(tabName) {
    // Cambiar tabs activos
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

    event.target.classList.add('active');
    document.getElementById(`tab-${tabName}`).classList.add('active');
}

function openPaymentModal() {
    if (!currentSupplier) return;

    const modal = document.getElementById('paymentModal');
    document.getElementById('paymentSupplierId').value = currentSupplier.id;
    document.getElementById('paymentSupplierName').value = currentSupplier.nombre;
    document.getElementById('paymentCurrentDebt').value = `$${formatNumber(currentSupplier.deuda)}`;
    document.getElementById('paymentAmount').value = '';
    document.getElementById('paymentMethod').value = '';
    document.getElementById('paymentReference').value = '';
    document.getElementById('paymentNotes').value = '';

    // Cerrar modal anterior
    document.getElementById('supplierDetailModal').classList.remove('active');

    modal.classList.add('active');
}

function registerPayment() {
    const supplierId = parseInt(document.getElementById('paymentSupplierId').value);
    const amount = parseFloat(document.getElementById('paymentAmount').value);
    const method = document.getElementById('paymentMethod').value;
    const reference = document.getElementById('paymentReference').value;
    const notes = document.getElementById('paymentNotes').value;

    if (!amount || amount <= 0 || !method) {
        showToast('Complete el monto y método de pago', 'warning');
        return;
    }

    const supplier = DB.proveedores.find(s => s.id === supplierId);
    if (!supplier) return;

    if (amount > supplier.deuda) {
        showToast('El monto no puede ser mayor a la deuda actual', 'warning');
        return;
    }

    // Registrar pago
    if (!supplier.pagos) supplier.pagos = [];
    supplier.pagos.push({
        fecha: new Date().toISOString(),
        monto: amount,
        metodo: method,
        referencia: reference,
        notas: notes,
        usuario: AppState.currentUser
    });

    // Actualizar deuda
    supplier.deuda -= amount;

    // Guardar
    if (typeof DataPersistence !== 'undefined') {
        DataPersistence.saveAll();
    }

    showToast(`Pago de $${formatNumber(amount)} registrado exitosamente`, 'success');
    closeModal();

    // Refrescar vista de proveedor
    setTimeout(() => viewSupplier(supplierId), 300);
}

function requestQuotation() {
    if (!currentSupplier) return;

    const modal = document.getElementById('quotationModal');
    document.getElementById('quotationSupplierId').value = currentSupplier.id;
    document.getElementById('quotationSupplierName').value = currentSupplier.nombre;
    document.getElementById('quotationProducts').value = '';
    document.getElementById('quotationDeliveryDate').value = '';
    document.getElementById('quotationNotes').value = '';

    // Cerrar modal anterior
    document.getElementById('supplierDetailModal').classList.remove('active');

    modal.classList.add('active');
}

function sendQuotation() {
    const supplierId = parseInt(document.getElementById('quotationSupplierId').value);
    const products = document.getElementById('quotationProducts').value;
    const deliveryDate = document.getElementById('quotationDeliveryDate').value;
    const notes = document.getElementById('quotationNotes').value;

    if (!products.trim()) {
        showToast('Especifica los productos a cotizar', 'warning');
        return;
    }

    const supplier = DB.proveedores.find(s => s.id === supplierId);
    if (!supplier) return;

    // Simular envío de cotización por email
    const emailBody = encodeURIComponent(`
Solicitud de Cotización - El Galpón

Productos solicitados:
${products}

Fecha de entrega requerida: ${deliveryDate || 'No especificada'}

Notas adicionales:
${notes || 'Ninguna'}

Por favor envíenos su mejor cotización.

Saludos,
${AppState.currentUser}
El Galpón - Alcalá, Valle del Cauca
    `);

    showToast('Abriendo cliente de email para enviar cotización...', 'info', 2000);

    setTimeout(() => {
        window.open(`mailto:${supplier.contacto}?subject=Solicitud de Cotización - El Galpón&body=${emailBody}`);
        showToast('Solicitud de cotización preparada', 'success');
        closeModal();
    }, 500);
}

function editSupplier(id) {
    const supplier = DB.proveedores.find(s => s.id === id);
    if (supplier) {
        showToast(`Función de edición de ${supplier.nombre} en desarrollo`, 'info');
    }
}

function contactSupplier(id) {
    const supplier = DB.proveedores.find(s => s.id === id);
    if (supplier) {
        showToast(`Abriendo contacto: ${supplier.contacto}`, 'success');
        setTimeout(() => {
            window.open(`mailto:${supplier.contacto}?subject=Consulta desde El Galpón`);
        }, 500);
    }
}

function remindPayment(id) {
    const supplier = DB.proveedores.find(s => s.id === id);
    if (supplier && supplier.deuda > 0) {
        const emailBody = encodeURIComponent(`
Estimados ${supplier.nombre},

Les recordamos que tienen un saldo pendiente de $${formatNumber(supplier.deuda)} con nuestra empresa.

Por favor, ponerse en contacto para coordinar el pago.

Atentamente,
El Galpón
Alcalá, Valle del Cauca
        `);

        showToast('Enviando recordatorio de pago...', 'info', 2000);
        setTimeout(() => {
            window.open(`mailto:${supplier.contacto}?subject=Recordatorio de Pago - El Galpón&body=${emailBody}`);
        }, 500);
    }
}

// Exportar nuevas funciones
window.showSupplierTab = showSupplierTab;
window.openPaymentModal = openPaymentModal;
window.registerPayment = registerPayment;
window.requestQuotation = requestQuotation;
window.sendQuotation = sendQuotation;

// ==========================================
// MÓDULO DE COTIZACIONES
// ==========================================

// Datos Mock de Cotizaciones
DB.cotizaciones = [
    {
        id: 1,
        numero: 'COT-2026-001',
        fecha: '2026-02-05',
        fechaLimite: '2026-02-12',
        estado: 'respondida',
        productos: [
            { id: 1, nombre: 'Alimento para Gallinas Ponedoras', categoria: 'Concentrados', cantidad: 50, unidad: 'Bultos' },
            { id: 2, nombre: 'Vitaminas para Aves', categoria: 'Medicamentos', cantidad: 10, unidad: 'Frascos' }
        ],
        proveedores: [1, 3, 4],
        respuestas: [
            {
                proveedorId: 1,
                estado: 'respondida',
                fecha: '2026-02-07',
                total: 1245000,
                tiempoEntrega: '3-5 días',
                calidad: 4.8,
                observaciones: 'Productos de primera calidad',
                productosDetalle: [
                    { productoId: 1, precioUnitario: 22000, subtotal: 1100000 },
                    { productoId: 2, precioUnitario: 14500, subtotal: 145000 }
                ]
            },
            {
                proveedorId: 3,
                estado: 'respondida',
                fecha: '2026-02-08',
                total: 1320000,
                tiempoEntrega: '2-3 días',
                calidad: 4.5,
                observaciones: 'Entrega inmediata disponible',
                productosDetalle: [
                    { productoId: 1, precioUnitario: 23500, subtotal: 1175000 },
                    { productoId: 2, precioUnitario: 14500, subtotal: 145000 }
                ]
            },
            {
                proveedorId: 4,
                estado: 'pendiente',
                fecha: null,
                total: null,
                tiempoEntrega: null,
                calidad: null,
                observaciones: null,
                productosDetalle: []
            }
        ],
        totalEstimado: 1245000,
        adjudicadoA: null
    },
    {
        id: 2,
        numero: 'COT-2026-002',
        fecha: '2026-02-08',
        fechaLimite: '2026-02-15',
        estado: 'respondida',
        productos: [
            { id: 1, nombre: 'Dog Chow Adulto Razas Medianas 21kg', categoria: 'Alimentos', cantidad: 30, unidad: 'Bultos' },
            { id: 2, nombre: 'Vacuna Triple Canina', categoria: 'Medicamentos', cantidad: 20, unidad: 'Frascos' },
            { id: 3, nombre: 'Antiparasitario Interno', categoria: 'Medicamentos', cantidad: 15, unidad: 'Frascos' }
        ],
        proveedores: [1, 2, 3],
        respuestas: [
            {
                proveedorId: 1,
                estado: 'respondida',
                fecha: '2026-02-09',
                total: 3825000,
                tiempoEntrega: '5-7 días',
                calidad: 4.7,
                observaciones: 'Excelente precio en alimentos',
                productosDetalle: [
                    { productoId: 1, precioUnitario: 89000, subtotal: 2670000 },
                    { productoId: 2, precioUnitario: 45000, subtotal: 900000 },
                    { productoId: 3, precioUnitario: 17000, subtotal: 255000 }
                ]
            },
            {
                proveedorId: 2,
                estado: 'respondida',
                fecha: '2026-02-09',
                total: 3950000,
                tiempoEntrega: '3-4 días',
                calidad: 4.6,
                observaciones: 'Medicamentos muy económicos',
                productosDetalle: [
                    { productoId: 1, precioUnitario: 92000, subtotal: 2760000 },
                    { productoId: 2, precioUnitario: 42000, subtotal: 840000 },
                    { productoId: 3, precioUnitario: 23333, subtotal: 350000 }
                ]
            },
            {
                proveedorId: 3,
                estado: 'respondida',
                fecha: '2026-02-10',
                total: 4100000,
                tiempoEntrega: '2-3 días',
                calidad: 4.9,
                observaciones: 'Productos premium, entrega rápida',
                productosDetalle: [
                    { productoId: 1, precioUnitario: 95000, subtotal: 2850000 },
                    { productoId: 2, precioUnitario: 48000, subtotal: 960000 },
                    { productoId: 3, precioUnitario: 19333, subtotal: 290000 }
                ]
            }
        ],
        totalEstimado: 3825000,
        adjudicadoA: null
    },
    {
        id: 3,
        numero: 'COT-2026-003',
        fecha: '2026-02-10',
        fechaLimite: '2026-02-17',
        estado: 'borrador',
        productos: [],
        proveedores: [],
        respuestas: [],
        totalEstimado: 0,
        adjudicadoA: null
    }
];

// Variables Globales del Módulo
let currentWizardStep = 1;
let currentCotizacion = null;
let selectedProducts = [];
let selectedSuppliers = [];

// Navegación Principal
function showCotizaciones() {
    navigateTo('cotizaciones');
}

function showNewCotizacion() {
    navigateTo('nueva-cotizacion');
    currentWizardStep = 1;
    selectedProducts = [];
    selectedSuppliers = [];
    initWizard();
    setDefaultDates();
}

function cancelNewCotizacion() {
    if (confirm('¿Está seguro de cancelar? Se perderán los cambios no guardados.')) {
        showCotizaciones();
    }
}

function backToCotizaciones() {
    showCotizaciones();
}

function backToDetalleCotizacion() {
    showDetalleCotizacion(currentCotizacion.id);
}

// Configurar Fechas por Defecto
function setDefaultDates() {
    const today = new Date().toISOString().split('T')[0];
    const limitDate = new Date();
    limitDate.setDate(limitDate.getDate() + 7);
    
    document.getElementById('fechaCotizacion').value = today;
    document.getElementById('fechaLimite').value = limitDate.toISOString().split('T')[0];
}

// Cargar Tabla de Cotizaciones
function loadCotizacionesTable() {
    console.log('[COTIZACIONES] Cargando tabla de cotizaciones...');
    console.log('[COTIZACIONES] Datos disponibles:', DB.cotizaciones);
    
    const tbody = document.getElementById('cotizacionesTableBody');
    console.log('[COTIZACIONES] Elemento tbody encontrado:', tbody);
    
    if (!tbody) {
        console.error('[COTIZACIONES] No se encontró el elemento cotizacionesTableBody');
        return;
    }
    
    tbody.innerHTML = '';
    
    if (!DB.cotizaciones || DB.cotizaciones.length === 0) {
        console.warn('[COTIZACIONES] No hay cotizaciones disponibles');
        tbody.innerHTML = '<tr><td colspan="7" class="text-center" style="padding: 40px;">No hay cotizaciones registradas</td></tr>';
        return;
    }
    
    console.log('[COTIZACIONES] Generando filas para', DB.cotizaciones.length, 'cotizaciones');
    
    DB.cotizaciones.forEach(cot => {
        const row = document.createElement('tr');
        
        const estadoBadge = getEstadoBadge(cot.estado);
        const respuestasRecibidas = cot.respuestas.filter(r => r.estado === 'respondida').length;
        
        row.innerHTML = `
            <td><strong>${cot.numero}</strong></td>
            <td>${formatDate(cot.fecha)}</td>
            <td>${cot.productos.length} producto(s)</td>
            <td>
                <span class="badge badge-info">${respuestasRecibidas}/${cot.proveedores.length}</span>
            </td>
            <td>${estadoBadge}</td>
            <td><strong>$${formatCurrency(cot.totalEstimado)}</strong></td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-sm btn-primary" onclick="showDetalleCotizacion(${cot.id})">
                        <i class="fas fa-eye"></i> Ver
                    </button>
                </div>
            </td>
        `;
        
        tbody.appendChild(row);
    });
}

function getEstadoBadge(estado) {
    const badges = {
        'borrador': '<span class="badge badge-secondary">Borrador</span>',
        'enviada': '<span class="badge badge-info">Enviada</span>',
        'respondida': '<span class="badge badge-success">Respondida</span>',
        'adjudicada': '<span class="badge badge-primary">Adjudicada</span>',
        'cancelada': '<span class="badge badge-danger">Cancelada</span>'
    };
    return badges[estado] || '<span class="badge badge-secondary">---</span>';
}

// Wizard Steps Management
function initWizard() {
    // Reset wizard
    document.querySelectorAll('.wizard-step').forEach((step, index) => {
        step.classList.remove('active', 'completed');
        if (index === 0) step.classList.add('active');
    });
    
    document.querySelectorAll('.wizard-content').forEach((content, index) => {
        content.classList.remove('active');
        if (index === 0) content.classList.add('active');
    });
}

function nextWizardStep() {
    if (!validateCurrentStep()) {
        showToast('Por favor complete todos los campos requeridos', 'error');
        return;
    }
    
    if (currentWizardStep < 4) {
        // Mark current as completed
        document.querySelector(`.wizard-step[data-step="${currentWizardStep}"]`).classList.add('completed');
        document.querySelector(`.wizard-step[data-step="${currentWizardStep}"]`).classList.remove('active');
        document.querySelector(`.wizard-content[data-content="${currentWizardStep}"]`).classList.remove('active');
        
        currentWizardStep++;
        
        // Activate next
        document.querySelector(`.wizard-step[data-step="${currentWizardStep}"]`).classList.add('active');
        document.querySelector(`.wizard-content[data-content="${currentWizardStep}"]`).classList.add('active');
        
        // Si es el paso 3, cargar proveedores
        if (currentWizardStep === 3) {
            loadSuppliersSelection();
        }
        
        // Si es el paso 4, cargar revisión
        if (currentWizardStep === 4) {
            loadReviewData();
        }
    }
}

function prevWizardStep() {
    if (currentWizardStep > 1) {
        document.querySelector(`.wizard-step[data-step="${currentWizardStep}"]`).classList.remove('active');
        document.querySelector(`.wizard-content[data-content="${currentWizardStep}"]`).classList.remove('active');
        
        currentWizardStep--;
        
        document.querySelector(`.wizard-step[data-step="${currentWizardStep}"]`).classList.add('active');
        document.querySelector(`.wizard-step[data-step="${currentWizardStep}"]`).classList.remove('completed');
        document.querySelector(`.wizard-content[data-content="${currentWizardStep}"]`).classList.add('active');
    }
}

function validateCurrentStep() {
    if (currentWizardStep === 1) {
        const fechaLimite = document.getElementById('fechaLimite').value;
        return fechaLimite !== '';
    }
    if (currentWizardStep === 2) {
        return selectedProducts.length > 0;
    }
    if (currentWizardStep === 3) {
        return selectedSuppliers.length > 0;
    }
    return true;
}

// Productos Management
function addProductToCotizacion() {
    const product = {
        id: Date.now(),
        nombre: '',
        categoria: '',
        cantidad: 1,
        unidad: 'Unidades'
    };
    
    selectedProducts.push(product);
    renderProductsTable();
}

function removeProductFromCotizacion(productId) {
    selectedProducts = selectedProducts.filter(p => p.id !== productId);
    renderProductsTable();
}

function renderProductsTable() {
    const tbody = document.getElementById('productsCotizacionTable');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    if (selectedProducts.length === 0) {
        tbody.innerHTML = `
            <tr class="empty-state">
                <td colspan="5" class="text-center">
                    <div class="empty-illustration">
                        <i class="fas fa-box-open"></i>
                        <p>No hay productos agregados</p>
                        <button class="btn btn-sm btn-primary" onclick="addProductToCotizacion()">
                            <i class="fas fa-plus"></i> Agregar Primer Producto
                        </button>
                    </div>
                </td>
            </tr>
        `;
        return;
    }
    
    selectedProducts.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <select class="form-control" onchange="updateProductField(${product.id}, 'nombre', this.value)">
                    <option value="">Seleccionar producto...</option>
                    ${DB.inventario.map(item => `
                        <option value="${item.nombre}" ${product.nombre === item.nombre ? 'selected' : ''}>
                            ${item.nombre}
                        </option>
                    `).join('')}
                </select>
            </td>
            <td>
                <input type="text" class="form-control" value="${product.categoria}" 
                    onchange="updateProductField(${product.id}, 'categoria', this.value)" 
                    placeholder="Categoría">
            </td>
            <td>
                <input type="number" class="form-control" value="${product.cantidad}" min="1"
                    onchange="updateProductField(${product.id}, 'cantidad', this.value)">
            </td>
            <td>
                <select class="form-control" onchange="updateProductField(${product.id}, 'unidad', this.value)">
                    <option ${product.unidad === 'Unidades' ? 'selected' : ''}>Unidades</option>
                    <option ${product.unidad === 'Bultos' ? 'selected' : ''}>Bultos</option>
                    <option ${product.unidad === 'Kilos' ? 'selected' : ''}>Kilos</option>
                    <option ${product.unidad === 'Litros' ? 'selected' : ''}>Litros</option>
                    <option ${product.unidad === 'Frascos' ? 'selected' : ''}>Frascos</option>
                </select>
            </td>
            <td>
                <button class="btn-remove" onclick="removeProductFromCotizacion(${product.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function updateProductField(productId, field, value) {
    const product = selectedProducts.find(p => p.id === productId);
    if (product) {
        product[field] = value;
        
        // Si se selecciona un producto del inventario, auto-llenar la categoría
        if (field === 'nombre') {
            const invItem = DB.inventario.find(item => item.nombre === value);
            if (invItem) {
                product.categoria = invItem.categoria;
                renderProductsTable();
            }
        }
    }
}

// Suppliers Selection
function loadSuppliersSelection() {
    const grid = document.getElementById('suppliersSelectionGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    DB.proveedores.forEach(supplier => {
        const card = document.createElement('div');
        card.className = 'supplier-card-selectable';
        if (selectedSuppliers.includes(supplier.id)) {
            card.classList.add('selected');
        }
        
        card.onclick = () => toggleSupplierSelection(supplier.id);
        
        card.innerHTML = `
            <div class="supplier-card-header">
                <div class="supplier-avatar">
                    <i class="fas fa-store"></i>
                </div>
                <div class="supplier-info">
                    <h4>${supplier.nombre}</h4>
                    <div class="supplier-rating">
                        <i class="fas fa-star"></i>
                        <span>${supplier.calificacion || 4.5}/5.0</span>
                    </div>
                </div>
            </div>
            <div class="supplier-meta-grid">
                <div class="meta-item">
                    <label>Tiempo Entrega</label>
                    <span>${supplier.tiempoEntrega || '5-7'} días</span>
                </div>
                <div class="meta-item">
                    <label>Pedidos</label>
                    <span>${supplier.pedidosRealizados || 0}</span>
                </div>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

function toggleSupplierSelection(supplierId) {
    const index = selectedSuppliers.indexOf(supplierId);
    if (index > -1) {
        selectedSuppliers.splice(index, 1);
    } else {
        selectedSuppliers.push(supplierId);
    }
    loadSuppliersSelection();
}

// Review Data
function loadReviewData() {
    // Fecha límite
    const fechaLimite = document.getElementById('fechaLimite').value;
    document.getElementById('reviewFechaLimite').textContent = formatDate(fechaLimite);
    
    // Productos
    const productsList = document.getElementById('reviewProductsList');
    if (productsList) {
        productsList.innerHTML = selectedProducts.map(p => `
            <div class="review-list-item">
                <i class="fas fa-box"></i>
                <span>${p.nombre} - ${p.cantidad} ${p.unidad}</span>
            </div>
        `).join('');
    }
    
    // Proveedores
    const suppliersList = document.getElementById('reviewSuppliersList');
    if (suppliersList) {
        suppliersList.innerHTML = selectedSuppliers.map(id => {
            const supplier = DB.proveedores.find(s => s.id === id);
            return `
                <div class="review-list-item">
                    <i class="fas fa-store"></i>
                    <span>${supplier.nombre}</span>
                </div>
            `;
        }).join('');
    }
}

// Enviar Cotización
function sendCotizacion() {
    const newCot = {
        id: DB.cotizaciones.length + 1,
        numero: `COT-2026-${String(DB.cotizaciones.length + 1).padStart(3, '0')}`,
        fecha: document.getElementById('fechaCotizacion').value,
        fechaLimite: document.getElementById('fechaLimite').value,
        estado: 'enviada',
        productos: selectedProducts,
        proveedores: selectedSuppliers,
        respuestas: selectedSuppliers.map(id => ({
            proveedorId: id,
            estado: 'pendiente',
            fecha: null,
            total: null,
            tiempoEntrega: null,
            calidad: null,
            observaciones: null
        })),
        totalEstimado: 0,
        adjudicadoA: null
    };
    
    DB.cotizaciones.push(newCot);
    
    showToast('Cotización enviada exitosamente a ' + selectedSuppliers.length + ' proveedores', 'success');
    
    setTimeout(() => {
        showCotizaciones();
    }, 1500);
}

function saveDraftCotizacion() {
    showToast('Borrador guardado correctamente', 'success');
}

// Ver Detalle de Cotización
function showDetalleCotizacion(cotId) {
    const cotizacion = DB.cotizaciones.find(c => c.id === cotId);
    if (!cotizacion) return;
    
    currentCotizacion = cotizacion;
    
    navigateTo('detalle-cotizacion');
    
    // Header info
    document.getElementById('cotizacionNumero').textContent = cotizacion.numero;
    document.getElementById('detalleFechaSolicitud').textContent = formatDate(cotizacion.fecha);
    document.getElementById('detalleFechaLimite').textContent = formatDate(cotizacion.fechaLimite);
    document.getElementById('detalleProveedores').textContent = cotizacion.proveedores.length;
    
    const respuestas = cotizacion.respuestas.filter(r => r.estado === 'respondida').length;
    document.getElementById('detalleRespuestas').textContent = `${respuestas} de ${cotizacion.proveedores.length}`;
    
    // Tabs
    initCotizacionTabs();
    loadDetalleProductos(cotizacion);
    loadSupplierResponses(cotizacion);
    loadComparison(cotizacion);
}

function initCotizacionTabs() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            
            // Remove active from all
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            
            // Add active to clicked
            this.classList.add('active');
            document.querySelector(`.tab-content[data-content="${tabName}"]`).classList.add('active');
        });
    });
}

function loadDetalleProductos(cotizacion) {
    const tbody = document.getElementById('detalleProductosTable');
    if (!tbody) return;
    
    tbody.innerHTML = cotizacion.productos.map(p => `
        <tr>
            <td>${p.nombre}</td>
            <td>${p.categoria}</td>
            <td>${p.cantidad}</td>
            <td>${p.unidad}</td>
        </tr>
    `).join('');
}

function loadSupplierResponses(cotizacion) {
    const grid = document.getElementById('suppliersResponsesGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    cotizacion.respuestas.forEach(resp => {
        const supplier = DB.proveedores.find(s => s.id === resp.proveedorId);
        if (!supplier) return;
        
        const card = document.createElement('div');
        card.className = 'supplier-response-card';
        
        const statusClass = resp.estado === 'pendiente' ? 'pendiente' : 'respondida';
        
        card.innerHTML = `
            <div class="supplier-response-header">
                <div class="supplier-response-info">
                    <h4>${supplier.nombre}</h4>
                    <div class="supplier-rating">
                        <i class="fas fa-star"></i>
                        <span>${supplier.calificacion || 4.5}/5.0</span>
                    </div>
                </div>
                <span class="response-status ${statusClass}">${resp.estado}</span>
            </div>
            <div class="supplier-response-body">
                ${resp.estado === 'respondida' ? `
                    <div class="response-detail">
                        <div class="response-detail-item">
                            <label>Precio Total</label>
                            <span class="value price">$${formatCurrency(resp.total)}</span>
                        </div>
                        <div class="response-detail-item">
                            <label>Tiempo Entrega</label>
                            <span class="value">${resp.tiempoEntrega}</span>
                        </div>
                    </div>
                    <div class="products-detail-table">
                        <h5><i class="fas fa-list"></i> Desglose por Producto</h5>
                        <table class="mini-table">
                            <thead>
                                <tr>
                                    <th>Producto</th>
                                    <th>Cant.</th>
                                    <th>Precio Unit.</th>
                                    <th>Subtotal</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${resp.productosDetalle.map(pd => {
                                    const producto = cotizacion.productos.find(p => p.id === pd.productoId);
                                    return `
                                        <tr>
                                            <td>${producto.nombre}</td>
                                            <td>${producto.cantidad}</td>
                                            <td>$${formatCurrency(pd.precioUnitario)}</td>
                                            <td>$${formatCurrency(pd.subtotal)}</td>
                                        </tr>
                                    `;
                                }).join('')}
                            </tbody>
                        </table>
                    </div>
                    <p><strong>Observaciones:</strong> ${resp.observaciones || 'Sin observaciones'}</p>
                ` : `
                    <p class="text-center">Esperando respuesta del proveedor...</p>
                `}
            </div>
            ${resp.estado === 'respondida' ? `
                <div class="supplier-response-footer">
                    <button class="btn btn-sm btn-primary" onclick="showComparadorInteligente(${cotizacion.id})">
                        Ver en Comparador
                    </button>
                </div>
            ` : ''}
        `;
        
        grid.appendChild(card);
    });
}

function loadComparison(cotizacion) {
    const tbody = document.getElementById('comparisonTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    // Obtener respuestas con datos
    const responses = cotizacion.respuestas.filter(r => r.estado === 'respondida');
    
    if (responses.length === 0) {
        tbody.innerHTML = '<tr><td colspan="100%" class="text-center">No hay respuestas para comparar</td></tr>';
        return;
    }
    
    // Crear tabla de comparación por producto
    cotizacion.productos.forEach(producto => {
        // Obtener precios de cada proveedor para este producto
        const preciosPorProveedor = responses.map(resp => {
            const detalleProducto = resp.productosDetalle.find(pd => pd.productoId === producto.id);
            const supplier = DB.proveedores.find(s => s.id === resp.proveedorId);
            
            return {
                proveedorId: resp.proveedorId,
                proveedorNombre: supplier.nombre,
                precioUnitario: detalleProducto ? detalleProducto.precioUnitario : null,
                subtotal: detalleProducto ? detalleProducto.subtotal : null
            };
        }).filter(p => p.precioUnitario !== null);
        
        // Encontrar el mejor precio
        const mejorPrecio = Math.min(...preciosPorProveedor.map(p => p.precioUnitario));
        
        // Crear fila de encabezado del producto
        const headerRow = document.createElement('tr');
        headerRow.className = 'product-comparison-header';
        headerRow.innerHTML = `
            <td colspan="100%">
                <strong><i class="fas fa-box"></i> ${producto.nombre}</strong>
                <span class="product-meta">${producto.cantidad} ${producto.unidad} - Categoría: ${producto.categoria}</span>
            </td>
        `;
        tbody.appendChild(headerRow);
        
        // Crear fila para cada proveedor
        preciosPorProveedor.forEach(proveedor => {
            const isMejorPrecio = proveedor.precioUnitario === mejorPrecio;
            const row = document.createElement('tr');
            row.className = isMejorPrecio ? 'best-price-row' : '';
            
            row.innerHTML = `
                <td style="padding-left: 30px;">
                    ${isMejorPrecio ? '<i class="fas fa-trophy text-success"></i> ' : '<i class="fas fa-store"></i> '}
                    ${proveedor.proveedorNombre}
                    ${isMejorPrecio ? '<span class="badge badge-success ml-2">Mejor Precio</span>' : ''}
                </td>
                <td><strong>$${formatCurrency(proveedor.precioUnitario)}</strong></td>
                <td>$${formatCurrency(proveedor.subtotal)}</td>
                <td>${isMejorPrecio ? '<span class="recommendation-badge">RECOMENDADO</span>' : ''}</td>
            `;
            tbody.appendChild(row);
        });
        
        // Fila separadora
        const separatorRow = document.createElement('tr');
        separatorRow.className = 'separator-row';
        separatorRow.innerHTML = '<td colspan="100%"></td>';
        tbody.appendChild(separatorRow);
    });
    
    // Agregar resumen total al final
    const totalRow = document.createElement('tr');
    totalRow.className = 'total-comparison-header';
    totalRow.innerHTML = `
        <td colspan="100%">
            <strong><i class="fas fa-calculator"></i> RESUMEN TOTAL POR PROVEEDOR</strong>
        </td>
    `;
    tbody.appendChild(totalRow);
    
    // Calcular scores y ordenar
    const responsesWithScore = responses.map(r => {
        const supplier = DB.proveedores.find(s => s.id === r.proveedorId);
        const precioScore = 100 - ((r.total / Math.max(...responses.map(x => x.total))) * 40);
        const calidadScore = (r.calidad / 5) * 40;
        const tiempoScore = 20;
        const finalScore = precioScore + calidadScore + tiempoScore;
        
        return { ...r, supplier, finalScore };
    }).sort((a, b) => b.finalScore - a.finalScore);
    
    responsesWithScore.forEach((resp, index) => {
        const row = document.createElement('tr');
        row.className = index === 0 ? 'winner-total-row' : '';
        
        const scoreClass = resp.finalScore >= 85 ? 'excellent' : resp.finalScore >= 70 ? 'good' : 'average';
        
        row.innerHTML = `
            <td style="padding-left: 30px;">
                ${index === 0 ? '<i class="fas fa-trophy text-warning"></i> ' : ''}
                ${resp.supplier.nombre}
                ${index === 0 ? '<span class="badge badge-warning ml-2">Mejor Opción Global</span>' : ''}
            </td>
            <td colspan="2"><strong>$${formatCurrency(resp.total)}</strong></td>
            <td>
                <span class="score-badge ${scoreClass}">
                    Score: ${resp.finalScore.toFixed(1)}/100
                </span>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Comparador Inteligente
function showComparadorInteligente(cotId) {
    const cotizacion = DB.cotizaciones.find(c => c.id === cotId);
    if (!cotizacion) return;
    
    currentCotizacion = cotizacion;
    
    navigateTo('comparador');
    
    // Get winner
    const responses = cotizacion.respuestas
        .filter(r => r.estado === 'respondida')
        .map(r => {
            const supplier = DB.proveedores.find(s => s.id === r.proveedorId);
            const precioScore = 100 - ((r.total / Math.max(...cotizacion.respuestas.filter(x => x.total).map(x => x.total))) * 40);
            const calidadScore = (r.calidad / 5) * 40;
            const tiempoScore = 20;
            const finalScore = precioScore + calidadScore + tiempoScore;
            
            return { ...r, supplier, finalScore };
        })
        .sort((a, b) => b.finalScore - a.finalScore);
    
    const winner = responses[0];
    
    document.getElementById('winnerSupplierName').textContent = winner.supplier.nombre;
    document.getElementById('winnerPrice').textContent = '$' + formatCurrency(winner.total);
    
    // Load product comparison table
    loadComparadorProductosTable(cotizacion, responses);
    
    // Other offers
    loadOtherOffers(responses);
}

function loadComparadorProductosTable(cotizacion, responses) {
    const tbody = document.getElementById('comparadorProductosTable');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    // Para cada producto, mostrar comparación
    cotizacion.productos.forEach(producto => {
        // Obtener precios de cada proveedor
        const preciosPorProveedor = responses.map(resp => {
            const detalleProducto = resp.productosDetalle.find(pd => pd.productoId === producto.id);
            return {
                proveedorId: resp.proveedorId,
                proveedorNombre: resp.supplier.nombre,
                precioUnitario: detalleProducto ? detalleProducto.precioUnitario : null,
                subtotal: detalleProducto ? detalleProducto.subtotal : null
            };
        }).filter(p => p.precioUnitario !== null);
        
        // Encontrar el mejor precio
        const mejorPrecio = Math.min(...preciosPorProveedor.map(p => p.precioUnitario));
        
        // Crear fila de encabezado del producto
        const headerRow = document.createElement('tr');
        headerRow.className = 'product-comparison-header';
        headerRow.innerHTML = `
            <td colspan="4">
                <strong><i class="fas fa-box"></i> ${producto.nombre}</strong>
                <span class="product-meta">${producto.cantidad} ${producto.unidad} - ${producto.categoria}</span>
            </td>
        `;
        tbody.appendChild(headerRow);
        
        // Crear fila para cada proveedor
        preciosPorProveedor.forEach(proveedor => {
            const isMejorPrecio = proveedor.precioUnitario === mejorPrecio;
            const row = document.createElement('tr');
            row.className = isMejorPrecio ? 'best-price-row' : '';
            
            row.innerHTML = `
                <td style="padding-left: 30px;">
                    ${isMejorPrecio ? '<i class="fas fa-trophy text-success"></i> ' : '<i class="fas fa-store"></i> '}
                    ${proveedor.proveedorNombre}
                </td>
                <td><strong>$${formatCurrency(proveedor.precioUnitario)}</strong></td>
                <td>$${formatCurrency(proveedor.subtotal)}</td>
                <td>
                    ${isMejorPrecio ? '<span class="recommendation-badge">✓ MEJOR PRECIO</span>' : ''}
                </td>
            `;
            tbody.appendChild(row);
        });
        
        // Fila separadora
        const separatorRow = document.createElement('tr');
        separatorRow.className = 'separator-row';
        separatorRow.innerHTML = '<td colspan="4"></td>';
        tbody.appendChild(separatorRow);
    });
}

function loadOtherOffers(offers) {
    const grid = document.getElementById('otherOffersGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    offers.forEach((offer, index) => {
        const card = document.createElement('div');
        card.className = 'offer-card';
        if (index === 0) {
            card.style.border = '2px solid #f59e0b';
        }
        
        card.innerHTML = `
            <div class="offer-card-header">
                <h4>
                    ${index === 0 ? '<i class="fas fa-trophy" style="color: #f59e0b;"></i> ' : ''}
                    ${offer.supplier.nombre}
                </h4>
                <span class="offer-rank">#${index + 1}</span>
            </div>
            <div class="offer-details">
                <div class="offer-detail-row">
                    <span class="offer-detail-label">Precio Total</span>
                    <span class="offer-detail-value" style="color: ${index === 0 ? '#f59e0b' : '#059669'}; font-weight: 700;">$${formatCurrency(offer.total)}</span>
                </div>
                <div class="offer-detail-row">
                    <span class="offer-detail-label">Calidad</span>
                    <span class="offer-detail-value">
                        <i class="fas fa-star" style="color: #fbbf24;"></i> ${offer.calidad}/5.0
                    </span>
                </div>
                <div class="offer-detail-row">
                    <span class="offer-detail-label">Tiempo Entrega</span>
                    <span class="offer-detail-value"><i class="fas fa-truck"></i> ${offer.tiempoEntrega}</span>
                </div>
                <div class="offer-detail-row">
                    <span class="offer-detail-label">Score Final</span>
                    <span class="offer-detail-value">
                        <span class="score-badge ${offer.finalScore >= 85 ? 'excellent' : offer.finalScore >= 70 ? 'good' : 'average'}">
                            ${offer.finalScore.toFixed(1)}/100
                        </span>
                    </span>
                </div>
                <div class="offer-detail-row">
                    <span class="offer-detail-label" style="grid-column: 1 / -1;">Observaciones</span>
                    <span class="offer-detail-value" style="grid-column: 1 / -1; font-size: 0.85rem; color: #64748b;">
                        ${offer.observaciones || 'Sin observaciones'}
                    </span>
                </div>
            </div>
            ${index === 0 ? `
                <div style="padding: 12px; background: #fef3c7; text-align: center; font-size: 0.85rem; color: #92400e; font-weight: 600;">
                    <i class="fas fa-award"></i> MEJOR OPCIÓN RECOMENDADA
                </div>
            ` : ''}
        `;
        
        grid.appendChild(card);
    });
}

function showAdjudicarModal() {
    showToast('Función de adjudicación disponible próximamente', 'info');
}

function exportCotizacionPDF() {
    showToast('Exportando cotización a PDF...', 'info');
}

// Export Functions
window.showCotizaciones = showCotizaciones;
window.showNewCotizacion = showNewCotizacion;
window.cancelNewCotizacion = cancelNewCotizacion;
window.backToCotizaciones = backToCotizaciones;
window.backToDetalleCotizacion = backToDetalleCotizacion;
window.nextWizardStep = nextWizardStep;
window.prevWizardStep = prevWizardStep;
window.addProductToCotizacion = addProductToCotizacion;
window.removeProductFromCotizacion = removeProductFromCotizacion;
window.updateProductField = updateProductField;
window.sendCotizacion = sendCotizacion;
window.saveDraftCotizacion = saveDraftCotizacion;
window.showDetalleCotizacion = showDetalleCotizacion;
window.showComparadorInteligente = showComparadorInteligente;
window.showAdjudicarModal = showAdjudicarModal;
window.exportCotizacionPDF = exportCotizacionPDF;
