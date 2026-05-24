// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 获取所有导航链接
    const navLinks = document.querySelectorAll('nav a');
    const sections = document.querySelectorAll('.section');

    // 为每个导航链接添加点击事件
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // 检查链接是否为外部页面跳转
            const href = this.getAttribute('href');
            if (href && (href.startsWith('http') || href.includes('.html'))) {
                // 如果是外部页面跳转，直接返回，让默认行为执行
                return;
            }
            
            e.preventDefault();
            
            // 移除所有活动状态
            navLinks.forEach(l => l.classList.remove('active'));
            
            // 为当前链接添加活动状态
            this.classList.add('active');
            
            // 获取目标ID
            const targetId = this.getAttribute('href');
            
            // 平滑滚动到目标部分
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 监听页面滚动，更新导航高亮状态
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });

        // 控制回到顶部按钮显示/隐藏
        const topButton = document.getElementById('topButton');
        if (topButton) {
            if (window.pageYOffset > 300) {
                topButton.style.display = 'block';
            } else {
                topButton.style.display = 'none';
            }
        }
    });

    // 添加回到顶部按钮
    const topButton = document.createElement('button');
    topButton.innerHTML = '↑';
    topButton.id = 'topButton';
    topButton.title = '回到顶部';
    document.body.appendChild(topButton);

    // 设置回到顶部按钮样式
    topButton.style.position = 'fixed';
    topButton.style.bottom = '30px';
    topButton.style.right = '30px';
    topButton.style.padding = '15px';
    topButton.style.backgroundColor = '#2a5298';
    topButton.style.color = 'white';
    topButton.style.border = 'none';
    topButton.style.borderRadius = '50%';
    topButton.style.cursor = 'pointer';
    topButton.style.fontSize = '18px';
    topButton.style.boxShadow = '0 2px 10px rgba(0,0,0,0.3)';
    topButton.style.display = 'none';
    topButton.style.zIndex = '99';

    // 回到顶部按钮点击事件
    topButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 为表格行添加悬停效果
    const tableRows = document.querySelectorAll('.timeline-table tbody tr');
    tableRows.forEach(row => {
        row.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#e6f0ff';
        });
        
        row.addEventListener('mouseleave', function() {
            // 恢复交替行颜色
            const index = Array.from(this.parentNode.children).indexOf(this);
            if (index % 2 === 0) {
                this.style.backgroundColor = '#f9fbfd';
            } else {
                this.style.backgroundColor = 'transparent';
            }
        });
    });
});