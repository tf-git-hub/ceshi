// 轮播图功能
let currentSlideIndex = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
    // 移除所有slide的active类
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // 添加当前slide的active类
    slides[index].classList.add('active');
    dots[index].classList.add('active');
}

function currentSlide(index) {
    currentSlideIndex = index;
    showSlide(currentSlideIndex);
}

function nextSlide() {
    currentSlideIndex = (currentSlideIndex + 1) % slides.length;
    showSlide(currentSlideIndex);
}

// 自动轮播 (5秒切换一次)
if (slides.length > 0) {
    setInterval(nextSlide, 5000);
}

// 搜索功能
const searchBox = document.querySelector('.search-box');
if (searchBox) {
    searchBox.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const keyword = this.value.trim();
            if (keyword) {
                console.log('搜索关键词:', keyword);
                alert('搜索功能开发中... 搜索关键词: ' + keyword);
            }
        }
    });
}

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 产品卡片点击事件
document.querySelectorAll('.btn-secondary').forEach(btn => {
    btn.addEventListener('click', function() {
        const carName = this.closest('.product-card').querySelector('h3').textContent;
        console.log('查看详情:', carName);
        // 可以改成实际跳转到详情页
        // window.location.href = 'product-detail.html?name=' + carName;
        alert('跳转到: ' + carName + ' 的详情页面（开发中）');
    });
});

// 优惠卡片点击事件
document.querySelectorAll('.promo-card').forEach(card => {
    card.addEventListener('click', function() {
        const promoTitle = this.querySelector('h3').textContent;
        console.log('点击优惠:', promoTitle);
        alert('优惠详情: ' + promoTitle + '（开发中）');
    });
});

// ========== 商品列表页交互 ==========

// 排序功能
document.querySelectorAll('.sort-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        // 移除其他按钮的active类
        document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
        // 添加当前按钮的active类
        this.classList.add('active');
        
        const sortType = this.getAttribute('data-sort');
        console.log('排序方式:', sortType);
        
        // 这里可以添加实际的排序逻辑
        sortProducts(sortType);
    });
});

// 视图切换
document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        const viewType = this.getAttribute('data-view');
        const grid = document.getElementById('productsGrid');
        
        if (viewType === 'list') {
            grid.parentElement.classList.add('list-view');
        } else {
            grid.parentElement.classList.remove('list-view');
        }
    });
});

// 产品排序函数
function sortProducts(sortType) {
    const grid = document.getElementById('productsGrid');
    const products = Array.from(document.querySelectorAll('.product-card'));
    
    if (sortType === 'price-asc') {
        products.sort((a, b) => {
            const priceA = parseInt(a.getAttribute('data-price'));
            const priceB = parseInt(b.getAttribute('data-price'));
            return priceA - priceB;
        });
    } else if (sortType === 'price-desc') {
        products.sort((a, b) => {
            const priceA = parseInt(a.getAttribute('data-price'));
            const priceB = parseInt(b.getAttribute('data-price'));
            return priceB - priceA;
        });
    }
    
    // 重新排列产品
    grid.innerHTML = '';
    products.forEach(product => {
        grid.appendChild(product);
    });
}

// 筛选功能
document.querySelectorAll('.filter-checkbox').forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        filterProducts();
    });
});

// 产品筛选函数
function filterProducts() {
    const selectedFilters = {
        types: [],
        fuels: [],
        prices: [],
        seats: []
    };
    
    // 收集所有选中的筛选条件
    document.querySelectorAll('.filter-checkbox:checked').forEach(checkbox => {
        const value = checkbox.getAttribute('value');
        
        if (['suv', 'sedan', 'mpv', 'hatchback', 'pickup'].includes(value)) {
            selectedFilters.types.push(value);
        } else if (['gasoline', 'diesel', 'hybrid', 'electric', 'phev'].includes(value)) {
            selectedFilters.fuels.push(value);
        } else if (value.includes('-') || value === '50+') {
            selectedFilters.prices.push(value);
        } else if (['5', '7', '8+'].includes(value)) {
            selectedFilters.seats.push(value);
        }
    });
    
    // 如果没有任何筛选条件，显示所有产品
    const hasFilters = Object.values(selectedFilters).some(arr => arr.length > 0);
    
    if (!hasFilters) {
        document.querySelectorAll('.product-card').forEach(card => {
            card.style.display = 'block';
        });
        return;
    }
    
    // 筛选产品
    document.querySelectorAll('.product-card').forEach(card => {
        let show = true;
        
        // 类型筛选
        if (selectedFilters.types.length > 0) {
            if (!selectedFilters.types.includes(card.getAttribute('data-type'))) {
                show = false;
            }
        }
        
        // 燃料筛选
        if (show && selectedFilters.fuels.length > 0) {
            if (!selectedFilters.fuels.includes(card.getAttribute('data-fuel'))) {
                show = false;
            }
        }
        
        // 价格筛选
        if (show && selectedFilters.prices.length > 0) {
            const cardPrice = parseInt(card.getAttribute('data-price'));
            let priceMatch = false;
            
            selectedFilters.prices.forEach(priceRange => {
                if (priceRange === '0-10') {
                    if (cardPrice < 100000) priceMatch = true;
                } else if (priceRange === '10-20') {
                    if (cardPrice >= 100000 && cardPrice < 200000) priceMatch = true;
                } else if (priceRange === '20-30') {
                    if (cardPrice >= 200000 && cardPrice < 300000) priceMatch = true;
                } else if (priceRange === '30-50') {
                    if (cardPrice >= 300000 && cardPrice < 500000) priceMatch = true;
                } else if (priceRange === '50+') {
                    if (cardPrice >= 500000) priceMatch = true;
                }
            });
            
            if (!priceMatch) show = false;
        }
        
        // 座位数筛选
        if (show && selectedFilters.seats.length > 0) {
            const cardSeats = card.getAttribute('data-seats');
            let seatMatch = false;
            
            selectedFilters.seats.forEach(seat => {
                if (seat === cardSeats) seatMatch = true;
            });
            
            if (!seatMatch) show = false;
        }
        
        card.style.display = show ? 'block' : 'none';
    });
}

// 重置筛选按钮
const resetBtn = document.getElementById('resetFilterBtn');
if (resetBtn) {
    resetBtn.addEventListener('click', function() {
        document.querySelectorAll('.filter-checkbox').forEach(checkbox => {
            checkbox.checked = false;
        });
        filterProducts();
    });
}

// 加入对比功能
document.querySelectorAll('.btn-outline').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const carName = this.closest('.product-card').querySelector('h3').textContent;
        alert('已加入对比: ' + carName);
    });
});

// 分页功能
document.querySelectorAll('.page-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.page-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        const page = this.textContent;
        console.log('跳转到第', page, '页');
        // 这里可以添加实际的分页逻辑
    });
});

// ========== 商品详情页交互 ==========

// 选项卡功能
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        // 移除所有tab的active类
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
        
        // 添加当前tab的active类
        this.classList.add('active');
        const tabId = this.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('active');
    });
});

// 图片缩略图切换
document.querySelectorAll('.thumbnail').forEach(thumb => {
    thumb.addEventListener('click', function() {
        // 移除其他缩略图的active类
        document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
        // 添加当前缩略图的active类
        this.classList.add('active');
        
        // 更新主图片（这里可以实现真实的图片切换）
        const mainImage = document.querySelector('.product-main-image');
        mainImage.style.background = this.style.background;
    });
});

// 配置选择
document.querySelectorAll('.config-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        // 移除同组内其他按钮的active类
        const configItem = this.closest('.config-item');
        configItem.querySelectorAll('.config-btn').forEach(b => b.classList.remove('active'));
        // 添加当前按钮的active类
        this.classList.add('active');
        
        console.log('选择了:', this.textContent);
    });
});

// 立即购买
const buyBtn = document.querySelector('.action-buttons .btn-secondary');
if (buyBtn) {
    buyBtn.addEventListener('click', function() {
        const carName = document.querySelector('.product-header h1').textContent;
        alert('购买: ' + carName + ' (开发中)');
    });
}

// 加入收藏
const collectBtn = document.querySelector('.action-buttons .btn-outline');
if (collectBtn) {
    collectBtn.addEventListener('click', function() {
        const carName = document.querySelector('.product-header h1').textContent;
        alert('已加入收藏: ' + carName);
    });
}

console.log('✅ 页面脚本加载完成！');
