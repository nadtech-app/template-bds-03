jQuery(document).ready(function(){
    // customCursor();  // da tat - dung con tro mac dinh
    headingZoom();
    AOSInit();
    searchFunction();
    bannerSlider();
    marqueeBox('.home2_box.swiper', 'auto');
    marqueeBox('.home10_slider.swiper', 3);
    home14Mobile();
    home10ListMobile();
    home12MobileSlider();
    activeGrowSlider();
    sideNav();
    home6Tabs();
    cityIconsMap();
    floorsReveal();
    bgSwitcher('.home7_nav');
    bgSwitcher('.home9_nav');
    phoneOnlyDigits();
    sitePopup();
    testFitPopup();
    // sliderCursor();  // da tat - bo hieu ung Prev/Next khi hover slider
})
function sitePopup(){
    // Popup banner: hiện sau khoảng thời gian (data-delay, ms) khi vừa vào trang
    var p = document.querySelector('.site-popup');
    if(!p) return;
    var delay = parseInt(p.getAttribute('data-delay'), 10);
    if(isNaN(delay)) delay = 3500;
    function openPopup(){ p.classList.add('open'); p.setAttribute('aria-hidden', 'false'); }
    function closePopup(){ p.classList.remove('open'); p.setAttribute('aria-hidden', 'true'); }
    setTimeout(openPopup, delay);
    p.addEventListener('click', function(e){
        if(e.target.closest('.site-popup__close') || e.target.classList.contains('site-popup__backdrop')){
            e.preventDefault();
            closePopup();
        }
    });
    document.addEventListener('keyup', function(e){ if(e.key === 'Escape') closePopup(); });
}
function testFitPopup(){
    // Popup test-fit tự viết bằng JS thuần (không dùng Fancybox -> không đổi URL, không giật).
    // Nội dung lấy từ các div .tf-popup ẩn sẵn; mỗi item là 1 nhóm (data-tf-group) để lướt prev/next.
    var links = document.querySelectorAll('.tf-link[data-tf-target]');
    if(!links.length) return;

    var group = [];   // mảng id popup của nhóm đang mở
    var index = 0;    // vị trí đang xem

    // Dựng lớp phủ dùng chung 1 lần
    var overlay = document.createElement('div');
    overlay.className = 'tf-modal';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML =
        '<div class="tf-modal__backdrop"></div>' +
        '<div class="tf-modal__dialog" role="dialog" aria-modal="true">' +
            '<button type="button" class="tf-modal__close" aria-label="' + ((window.ttI18n && ttI18n.close) || 'Close') + '">&times;</button>' +
            '<button type="button" class="tf-modal__nav tf-modal__prev" aria-label="' + ((window.ttI18n && ttI18n.prev) || 'Prev') + '">&#10094;</button>' +
            '<div class="tf-modal__content"></div>' +
            '<button type="button" class="tf-modal__nav tf-modal__next" aria-label="' + ((window.ttI18n && ttI18n.next) || 'Next') + '">&#10095;</button>' +
        '</div>';
    document.body.appendChild(overlay);
    var contentEl = overlay.querySelector('.tf-modal__content');

    function render(i){
        var n = group.length;
        if(!n) return;
        index = (i % n + n) % n;                 // quay vòng (loop)
        var src = document.getElementById(group[index]);
        contentEl.innerHTML = '';
        if(src){
            var clone = src.cloneNode(true);
            clone.removeAttribute('id');           // tránh trùng id với bản gốc ẩn
            clone.style.display = '';
            contentEl.appendChild(clone);
        }
        overlay.classList.toggle('tf-modal--single', n < 2); // 1 popup thì ẩn nút lướt
        contentEl.scrollTop = 0;
    }

    function open(ids, start){
        group = ids;
        render(start);
        overlay.setAttribute('aria-hidden', 'false');
        document.documentElement.classList.add('tf-modal-open');
    }
    function close(){
        overlay.setAttribute('aria-hidden', 'true');
        document.documentElement.classList.remove('tf-modal-open');
    }

    overlay.addEventListener('click', function(e){
        if(e.target.closest('.tf-modal__close') || e.target.classList.contains('tf-modal__backdrop')) close();
        else if(e.target.closest('.tf-modal__prev')) render(index - 1);
        else if(e.target.closest('.tf-modal__next')) render(index + 1);
    });
    document.addEventListener('keydown', function(e){
        if(overlay.getAttribute('aria-hidden') === 'true') return;
        if(e.key === 'Escape') close();
        else if(e.key === 'ArrowLeft') render(index - 1);
        else if(e.key === 'ArrowRight') render(index + 1);
    });

    links.forEach(function(a){
        a.addEventListener('click', function(e){
            e.preventDefault();
            var grp = a.getAttribute('data-tf-group');
            var siblings = grp
                ? Array.prototype.slice.call(document.querySelectorAll('.tf-link[data-tf-group="' + grp + '"]'))
                : [a];
            var ids = siblings.map(function(x){ return x.getAttribute('data-tf-target'); });
            open(ids, siblings.indexOf(a));
        });
    });
}
function phoneOnlyDigits(){
    // Ô Phone (CF7): chỉ cho nhập số, tối đa 10 số
    var SEL = 'input[name="phone"], .wpcf7 input[type="tel"]';
    document.querySelectorAll(SEL).forEach(function(inp){
        inp.setAttribute('inputmode', 'numeric');
        inp.setAttribute('maxlength', '10');
    });
    document.addEventListener('input', function(e){
        var inp = e.target;
        if(!inp || !inp.matches || !inp.matches(SEL)) return;
        var v = inp.value.replace(/\D/g, '').slice(0, 10);
        if(v !== inp.value) inp.value = v;
    });
}
function customCursor(){
    // chỉ bật với thiết bị có chuột thật (bỏ qua cảm ứng)
    if(!window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;

    var SLIDER_SEL = '.slider_banner, .home5_slider, .home8_slider';
    // ảnh trong các vùng này KHÔNG bật zoom (logo, nav, footer, marquee...)
    var ZOOM_EXCLUDE = 'a, #side-nav, header, .header, footer, .site-footer, .home2_box, .home10_slider, .home14_slider, .home14_img, .home12_items, .home10_list, .logo, .cursor-ring, .img-lightbox';

    var el = document.createElement('div');
    el.className = 'cursor-ring';
    el.innerHTML =
        '<svg class="cursor-arrow" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">'
        + '<path d="M12 5 L12 19 M6 11 L12 5 L18 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
        + '</svg>'
        + '<svg class="cursor-zoom" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">'
        + '<circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/>'
        + '<line x1="15.5" y1="15.5" x2="21" y2="21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
        + '<line x1="10.5" y1="7.7" x2="10.5" y2="13.3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
        + '<line x1="7.7" y1="10.5" x2="13.3" y2="10.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
        + '</svg>'
        + '<svg class="cursor-hand" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">'
        + '<path fill="currentColor" d="M6.75 1a.75.75 0 0 0-.75.75V8a.5.5 0 0 1-1 0V5.467l-.086-.061a1.5 1.5 0 0 0-2.16 2.06l.302.406.79 1.06.02.026q.194.263.348.518c.196.325.375.653.448.827.11.276.16.505.16.702V15a.5.5 0 0 0 .5.5h6a.5.5 0 0 0 .5-.5v-1.5c0-.36.144-.706.4-.96l.807-.808c.372-.372.593-.865.593-1.39V6.11q0-.593-.437-1.054A1.5 1.5 0 0 0 11.5 4.5v-.15q0-.591-.437-1.053a1.5 1.5 0 0 0-2.014-.095l-.012-.017A1.5 1.5 0 0 0 7.5 2.5V1.75A.75.75 0 0 0 6.75 1"/>'
        + '</svg>'
        + '<span class="cursor-text"></span>';
    document.body.appendChild(el);
    var txt = el.querySelector('.cursor-text');
    document.documentElement.classList.add('has-custom-cursor');

    // Đã bỏ tính năng click-zoom ảnh: không ảnh nào được coi là "có thể phóng to"
    // -> không hiện con trỏ kính lúp khi hover và không mở popup khi click ảnh.
    function zoomableImage(t){
        return null;
    }

    var mx = window.innerWidth / 2, my = window.innerHeight / 2, cx = mx, cy = my;
    var mode = '', shown = false;
    function setMode(m){
        if(m === mode) return;
        mode = m;
        el.classList.remove('down', 'arrow-left', 'arrow-right', 'zoom', 'hand', 'nav');
        if(m === 'down') el.classList.add('down');
        // slider: hiện chữ Prev/Next thay cho mũi tên trái/phải
        else if(m === 'left'){ el.classList.add('nav'); txt.textContent = (window.ttI18n && ttI18n.prev) || 'Prev'; }
        else if(m === 'right'){ el.classList.add('nav'); txt.textContent = (window.ttI18n && ttI18n.next) || 'Next'; }
        else if(m === 'zoom') el.classList.add('zoom');
        else if(m === 'hand') el.classList.add('hand');
        // 'up' => không class (mặc định mũi tên lên)
    }

    document.addEventListener('mousemove', function(e){
        mx = e.clientX; my = e.clientY;
        if(!shown){ shown = true; el.classList.add('show'); }

        var t = e.target;
        if(t.closest && t.closest('.home2_box, .home10_slider, .map_point, .point_item, a, button, .button_link, [role="button"], input[type="submit"], input[type="button"], label')){
            // rê vào slider kéo được / điểm bản đồ / mục danh sách / link / nút -> icon bàn tay
            setMode('hand');
            el.classList.remove('hover');
        } else if(zoomableImage(t)){
            setMode('zoom');
            el.classList.add('hover');
        } else {
            var slider = t.closest && t.closest(SLIDER_SEL);
            if(slider){
                // nửa trái -> chữ "Prev", nửa phải -> chữ "Next" (theo slider, không theo màn hình)
                var r = slider.getBoundingClientRect();
                setMode((mx - r.left) < r.width / 2 ? 'left' : 'right');
                el.classList.remove('hover');
            } else {
                // mặc định: nửa trên màn hình -> lên, nửa dưới -> xuống
                setMode(my < window.innerHeight / 2 ? 'up' : 'down');
                el.classList.remove('hover');
            }
        }
    });
    document.addEventListener('mouseleave', function(){ shown = false; el.classList.remove('show'); });
    document.addEventListener('mouseenter', function(){ shown = true; el.classList.add('show'); });

    (function raf(){
        cx += (mx - cx) * 0.18;   // đuổi theo mượt
        cy += (my - cy) * 0.18;
        el.style.transform = 'translate3d(' + cx + 'px, ' + cy + 'px, 0) translate(-50%, -50%)';
        requestAnimationFrame(raf);
    })();

    // click nửa trái/phải slider -> lùi/tới
    document.querySelectorAll(SLIDER_SEL).forEach(function(s){
        s.addEventListener('click', function(e){
            if(e.target.closest('a, button, .swiper-pagination, input, textarea, select')) return;
            if(zoomableImage(e.target)) return; // ảnh -> mở popup, không điều hướng
            var sw = s.swiper; if(!sw) return;
            var r = s.getBoundingClientRect();
            if((e.clientX - r.left) < r.width / 2) sw.slidePrev(); else sw.slideNext();
        });
    });

    // click ảnh không có link -> popup xem ảnh
    var lb;
    function openLightbox(src, alt){
        if(!lb){
            lb = document.createElement('div');
            lb.className = 'img-lightbox';
            lb.innerHTML = '<div class="img-lightbox-backdrop"></div>'
                + '<figure class="img-lightbox-inner"><img alt=""><button type="button" class="img-lightbox-close" aria-label="Đóng">&times;</button></figure>';
            document.body.appendChild(lb);
            lb.addEventListener('click', function(e){
                if(e.target.closest('.img-lightbox-close') || e.target.classList.contains('img-lightbox-backdrop') || e.target.classList.contains('img-lightbox-inner')){
                    lb.classList.remove('open');
                }
            });
            document.addEventListener('keyup', function(e){ if(e.key === 'Escape' && lb) lb.classList.remove('open'); });
        }
        var im = lb.querySelector('img');
        im.src = src; im.alt = alt || '';
        lb.classList.add('open');
    }
    document.addEventListener('click', function(e){
        var img = zoomableImage(e.target);
        if(!img) return;
        e.preventDefault();
        openLightbox(img.currentSrc || img.src, img.alt);
    });
}
function headingZoom(){
    var heads = document.querySelectorAll('.heading_title');
    if(!heads.length) return;

    // tách từng từ trong tiêu đề chữ thuần (bỏ qua tiêu đề có svg để không vỡ)
    var targets = [];
    heads.forEach(function(h){
        if(h.querySelector('svg')) return;      // giữ nguyên tiêu đề có svg
        if(h.dataset.hzSplit === '1') return;
        splitHeadingWords(h);
        h.dataset.hzSplit = '1';
        h.removeAttribute('data-aos');          // tránh xung đột với AOS (đã tách trước khi AOS.init)
        targets.push(h);
    });
    if(!targets.length) return;

    // khi cuộn tới -> chạy hiệu ứng zoom-out so le từng từ
    if(!('IntersectionObserver' in window)){
        targets.forEach(function(h){ h.classList.add('hz-in'); });
        return;
    }
    var io = new IntersectionObserver(function(entries){
        entries.forEach(function(e){
            if(e.isIntersecting){
                e.target.classList.add('hz-in');
                io.unobserve(e.target);
            }
        });
    }, { threshold: 0.2, rootMargin: '0px 0px -10% 0px' });
    targets.forEach(function(h){ io.observe(h); });
}
function splitHeadingWords(el){
    var i = 0;
    Array.prototype.slice.call(el.childNodes).forEach(function(node){
        if(node.nodeType !== 3) return;         // chỉ xử lý text node, giữ nguyên <br>, <span>...
        var frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach(function(part){
            if(part === '') return;
            if(/^\s+$/.test(part)){
                frag.appendChild(document.createTextNode(part)); // giữ khoảng trắng giữa các từ
            } else {
                // bọc mỗi từ để không ngắt dòng giữa chừng, tách từng chữ cái bên trong
                var word = document.createElement('span');
                word.className = 'hz-wordwrap';
                part.split('').forEach(function(ch){
                    var span = document.createElement('span');
                    span.className = 'hz-word';
                    span.style.setProperty('--hz-i', i++);
                    span.textContent = ch;
                    word.appendChild(span);
                });
                frag.appendChild(word);
            }
        });
        el.replaceChild(frag, node);
    });
}
function bgSwitcher(navSel){
    document.querySelectorAll(navSel).forEach(function(nav){
        var section = nav.closest('section');
        if(!section) return;
        var items = nav.querySelectorAll('li');
        var links = nav.querySelectorAll('a[data-bg]');

        function setActive(li){
            items.forEach(function(x){ x.classList.remove('active'); });
            if(li) li.classList.add('active');
        }
        // mặc định active mục đầu tiên
        if(items[0]) setActive(items[0]);

        // preload TẤT CẢ ảnh nền ngay khi trang load -> lúc click ảnh đã có sẵn trong cache,
        // chuyển ngay không bị khựng chờ tải. Giữ tham chiếu để trình duyệt không xoá cache.
        var preloadCache = [];
        links.forEach(function(a){
            var u = a.getAttribute('data-bg');
            if(!u) return;
            var pi = new Image();
            pi.src = u;
            preloadCache.push(pi);
        });

        var currentUrl = '';
        function crossfade(url){
            if(!url || url === currentUrl) return;
            currentUrl = url;
            if(getComputedStyle(section).position === 'static') section.style.position = 'relative';

            // preload ảnh trước, chỉ fade khi ảnh đã tải xong -> tránh giật do ảnh chưa sẵn sàng
            var img = new Image();
            img.onload = img.onerror = function(){
                if(currentUrl !== url) return; // đã click sang mục khác trong lúc tải

                // bỏ layer cũ nếu còn
                var old = section.querySelector(':scope > .bg-fade-layer');
                if(old) old.remove();

                var layer = document.createElement('div');
                layer.className = 'bg-fade-layer';
                layer.style.backgroundImage = 'url("' + url + '")';
                section.insertBefore(layer, section.firstChild);
                layer.getBoundingClientRect(); // force reflow
                requestAnimationFrame(function(){ layer.classList.add('show'); });

                var done = false;
                function commit(){
                    if(done) return; done = true;
                    // đặt nền cho section trước, bỏ layer ở frame kế -> không nháy
                    section.style.backgroundImage = 'url("' + url + '")';
                    requestAnimationFrame(function(){ if(layer.parentNode) layer.remove(); });
                }
                layer.addEventListener('transitionend', commit);
                setTimeout(commit, 500); // fallback
            };
            img.src = url;
        }

        // nội dung tiêu đề (chỉ có ở section home7/home9): ẩn khi xem các tab floor,
        // hiện lại khi quay về tab đầu (OVERVIEW). Ẩn/hiện bằng hiệu ứng fade nhẹ.
        var content = section.querySelector('.home7_content');
        var itemsArr = Array.prototype.slice.call(items);

        // Mobile (#home12): slider ảnh riêng bên dưới nav, đồng bộ 2 chiều qua data-nav-index.
        var mobileSliderEl = section.querySelector('.home12_mobile_slider.swiper');

        links.forEach(function(a){
            a.addEventListener('click', function(e){
                e.preventDefault();
                var li = a.closest('li');
                setActive(li);
                if(content){
                    var isFirst = itemsArr.indexOf(li) === 0;
                    content.classList.toggle('is-hidden', !isFirst);
                }
                crossfade(a.getAttribute('data-bg'));

                // click nav -> chuyển slider mobile tới đúng slide tương ứng
                if(mobileSliderEl && mobileSliderEl.swiper){
                    var navIndex = li.getAttribute('data-nav-index');
                    var targetSlide = navIndex !== null ? mobileSliderEl.querySelector('.swiper-slide[data-nav-index="' + navIndex + '"]') : null;
                    if(targetSlide){
                        var realIdx = targetSlide.getAttribute('data-swiper-slide-index');
                        var toIdx = realIdx !== null ? parseInt(realIdx, 10) : Array.prototype.indexOf.call(mobileSliderEl.querySelectorAll('.swiper-slide:not(.swiper-slide-duplicate)'), targetSlide);
                        if(toIdx > -1){
                            var sw = mobileSliderEl.swiper;
                            if(sw.params.loop) sw.slideToLoop(toIdx); else sw.slideTo(toIdx);
                        }
                    }
                }
            });
        });
    });
}
function floorsReveal(){
    var SVGNS = 'http://www.w3.org/2000/svg';
    document.querySelectorAll('.floors-svg').forEach(function(svg){
        // gom mỗi cặp rect + path (cùng 1 tầng) vào <g class="floor">
        Array.prototype.slice.call(svg.children).forEach(function(node){
            if(node.tagName && node.tagName.toLowerCase() === 'rect'){
                var next = node.nextElementSibling;
                if(next && next.tagName && next.tagName.toLowerCase() === 'path'){
                    var g = document.createElementNS(SVGNS, 'g');
                    g.setAttribute('class', 'floor');
                    svg.insertBefore(g, node);
                    g.appendChild(node);
                    g.appendChild(next);
                    // tên tầng tiếng Việt (nếu có) nằm ngay sau path
                    var vi = g.nextElementSibling;
                    if(vi && vi.classList.contains('floor-name')) g.appendChild(vi);
                }
            }
        });

        // sắp xếp các tầng từ TRÊN xuống DƯỚI theo toạ độ y của rect
        function topY(g){
            var rect = g.querySelector('rect');
            var t = rect && rect.getAttribute('transform');
            var m = t && t.match(/translate\(\s*[\d.-]+\s+([\d.-]+)/);
            return m ? parseFloat(m[1]) : 0;
        }
        var floors = Array.prototype.slice.call(svg.querySelectorAll('.floor'));
        floors.sort(function(a, b){ return topY(a) - topY(b); });
        if(!floors.length) return;

        // click 1 tầng: mở popup ảnh (dùng chung hệ popup testFitPopup, xem #floor-popup-N ẩn sẵn trong HTML)
        // khối nào admin không nhập ảnh thì #floor-popup-N không tồn tại -> không gán tf-link, click không làm gì.
        floors.forEach(function(f, i){
            if(!document.getElementById('floor-popup-' + i)) return;
            f.classList.add('tf-link');
            f.setAttribute('data-tf-group', 'floors');
            f.setAttribute('data-tf-target', 'floor-popup-' + i);
        });

        var idx = 0, timer = null;
        function showOnly(i){
            floors.forEach(function(f, k){ f.classList.toggle('show', k === i); });
        }
        function tick(){
            showOnly(idx);
            idx = (idx + 1) % floors.length;
        }
        function start(){
            stop();
            tick();
            timer = setInterval(tick, 1500);
        }
        function stop(){ if(timer){ clearInterval(timer); timer = null; } }

        // hover 1 tầng: dừng auto, chỉ hiện tầng đó (ẩn hết còn lại)
        floors.forEach(function(f){
            f.addEventListener('mouseenter', function(){
                stop();
                floors.forEach(function(x){ x.classList.remove('show'); });
            });
        });
        // rời khỏi cả khối svg: chạy lại auto từ trên xuống
        svg.addEventListener('mouseleave', function(){
            idx = 0;
            start();
        });

        start();
    });
}
function cityIconsMap(){
    var section = document.querySelector('.home4');
    if(!section) return;
    var items  = section.querySelectorAll('.point_item');
    var points = section.querySelectorAll('.map_point');
    if(!points.length) return;

    function setActive(key, on){
        section.querySelectorAll('[data-point="' + key + '"]').forEach(function(el){
            el.classList.toggle('active', on);
        });
    }
    function bind(nodes){
        nodes.forEach(function(el){
            var key = el.getAttribute('data-point');
            el.addEventListener('mouseenter', function(){ setActive(key, true); });
            el.addEventListener('mouseleave', function(){ setActive(key, false); });
        });
    }
    bind(items);
    bind(points);
}
function home6Tabs(){
    document.querySelectorAll('.home6').forEach(function(section){
        var stage = section.querySelector('.home4_items');
        var navs  = section.querySelectorAll('.home4_nav_tabs li');
        var items = section.querySelectorAll('.home4_item');
        if(!navs.length) return;

        function applyTheme(item){
            // style_3 nền sáng -> nav màu tối, còn lại nền ảnh tối -> nav màu sáng
            var light = item && item.classList.contains('style_3');
            stage.classList.toggle('nav-light', light);
            stage.classList.toggle('nav-dark', !light);
        }
        // set theme ban đầu theo tab active
        applyTheme(section.querySelector('.home4_item.active') || items[0]);

        navs.forEach(function(nav){
            nav.addEventListener('click', function(){
                var id = nav.getAttribute('data-id');
                if(nav.classList.contains('active')) return;
                navs.forEach(function(n){ n.classList.remove('active'); });
                nav.classList.add('active');
                var current = null;
                items.forEach(function(item){
                    var on = item.getAttribute('data-id') === id;
                    item.classList.toggle('active', on);
                    if(on) current = item;
                });
                applyTheme(current);
            });
        });
    });
}
function sideNav(){
    var nav = document.getElementById('side-nav');
    if(!nav) return;
    var toggle = nav.querySelector('.side-nav-toggle');
    var backdrop = nav.querySelector('.side-nav-backdrop');
    var panel = nav.querySelector('.side-nav-panel');

    function open(){
        nav.classList.add('open');
        toggle.setAttribute('aria-expanded', 'true');
        if(panel) panel.setAttribute('aria-hidden', 'false');
    }
    function close(){
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        if(panel) panel.setAttribute('aria-hidden', 'true');
    }
    function toggleMenu(){
        nav.classList.contains('open') ? close() : open();
    }

    if(toggle) toggle.addEventListener('click', toggleMenu);
    if(backdrop) backdrop.addEventListener('click', close);
    // click 1 mục menu -> cuộn tới section (nếu đang ở home) hoặc về home rồi cuộn
    nav.querySelectorAll('.side-nav-menu a[data-target]').forEach(function(a){
        a.addEventListener('click', function(e){
            e.preventDefault();
            var key = a.getAttribute('data-target');
            close();
            var el = document.getElementById(key) || document.querySelector('.' + key);
            if(el){
                scrollToSection(el);
                setActiveMenu(nav, key);
            } else {
                // không phải trang home -> về home kèm ?goto=key
                var home = (typeof nk !== 'undefined' && nk.home_url) ? nk.home_url : '/';
                window.location.href = home + (home.indexOf('?') > -1 ? '&' : '?') + 'goto=' + encodeURIComponent(key);
            }
        });
    });
    // đóng bằng phím ESC
    document.addEventListener('keyup', function(e){
        if(e.key === 'Escape') close();
    });

    // khi vào home kèm ?goto=key -> cuộn tới section tương ứng
    var goto = getParam('goto');
    if(goto){
        var target = document.getElementById(goto) || document.querySelector('.' + goto);
        if(target){
            setActiveMenu(nav, goto);
            setTimeout(function(){ scrollToSection(target); }, 300);
        }
    }
    function getParam(name){
        var m = window.location.search.match(new RegExp('[?&]' + name + '=([^&]+)'));
        return m ? decodeURIComponent(m[1]) : '';
    }
}
function scrollToSection(el){
    var top = el.getBoundingClientRect().top + window.pageYOffset;
    window.scrollTo({ top: top, behavior: 'smooth' });
}
function setActiveMenu(nav, key){
    nav.querySelectorAll('.side-nav-menu li').forEach(function(li){
        var a = li.querySelector('a[data-target]');
        li.classList.toggle('active', !!a && a.getAttribute('data-target') === key);
    });
}
function activeGrowSlider(){
    if(typeof Swiper === 'undefined') return;
    document.querySelectorAll('.home8_slider.swiper').forEach(function(el){
        var loopDesktop = el.querySelectorAll('.swiper-slide').length > 2;
        new Swiper(el, {
            // Mobile mặc định (< 768px): lưới 2 cột x 2 hàng, tự chạy (autoplay).
            slidesPerView: 2,
            grid: { rows: 2, fill: 'row' },
            spaceBetween: 12,
            loop: false,
            grabCursor: true,
            speed: 600,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
            },
            pagination: {
                el: el.querySelector('.swiper-pagination'),
                clickable: true,
            },
            // >= 768px (tablet/PC): giữ nguyên hiệu ứng cũ (slide active nở 30% -> 60%), không đổi.
            breakpoints: {
                768: {
                    slidesPerView: 'auto',
                    grid: { rows: 1 },
                    spaceBetween: 20,
                    loop: loopDesktop,
                    watchSlidesProgress: true,
                },
            },
            on: {
                // slide active đổi chiều rộng (30% -> 60%): chỉ áp dụng cho breakpoint desktop (slidesPerView 'auto').
                // phải tính lại lưới kích thước VÀ căn lại vị trí (re-snap), nếu không slide active sẽ bị lệch/lòi sang ảnh kế.
                slideChangeTransitionStart: function(){
                    var sw = this;
                    if(sw.params.slidesPerView !== 'auto') return;
                    // Slide active nở mượt (30%->60%) bằng CSS transition. Không đọc chiều rộng DOM
                    // (đang animate nên sai), mà tính vị trí ĐÍCH theo chiều rộng CUỐI bằng công thức:
                    // các slide trước active đều 30% => offset = index * (30%*W + spaceBetween).
                    // Cho translate ease tới đích này -> khi dừng luôn căn đúng, lúc nở chỉ lệch nhẹ.
                    var W = sw.wrapperEl.clientWidth;                 // chiều rộng khung flex
                    var slot = W * 0.30 + (sw.params.spaceBetween || 0);
                    var t = -(sw.activeIndex * slot);
                    var min = sw.minTranslate(), max = sw.maxTranslate();
                    if(t > min) t = min; if(t < max) t = max;         // kẹp trong giới hạn
                    sw.setTranslate(t);
                },
                resize: function(){ this.update(); },
            },
        });
    });
}
function bannerSlider(){
    if(typeof Swiper === 'undefined') return;
    document.querySelectorAll('.slider_banner.swiper, .home5_slider.swiper').forEach(function(el){
        new Swiper(el, {
            slidesPerView: 1,
            spaceBetween: 0,
            loop: el.querySelectorAll('.swiper-slide').length > 1,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
            },
            grabCursor: true,
            pagination: {
                el: el.querySelector('.swiper-pagination'),
                clickable: true,
            },
        });
    });
}
function home14Mobile(){
    // Desktop: 3 item tĩnh (không init). Mobile: slider 1 item + autoplay.
    if(typeof Swiper === 'undefined') return;
    var el = document.querySelector('.home14_slider.swiper');
    if(!el) return;
    var sw = null;
    var mq = window.matchMedia('(max-width: 768px)');
    function sync(){
        if(mq.matches && !sw){
            sw = new Swiper(el, {
                slidesPerView: 1,
                spaceBetween: 12,
                loop: true,
                speed: 600,
                grabCursor: true,
                autoplay: { delay: 2500, disableOnInteraction: false },
            });
        } else if(!mq.matches && sw){
            sw.destroy(true, true);
            sw = null;
        }
    }
    sync();
    if(mq.addEventListener) mq.addEventListener('change', sync);
    else if(mq.addListener) mq.addListener(sync);
}
function home10ListMobile(){
    // Desktop: 3 cột tĩnh (không init). Mobile: slider lưới 2 cột x 2 hàng, tự chạy.
    if(typeof Swiper === 'undefined') return;
    var el = document.querySelector('.home10_list.swiper');
    if(!el) return;
    var sw = null;
    var mq = window.matchMedia('(max-width: 767px)');
    function sync(){
        if(mq.matches && !sw){
            sw = new Swiper(el, {
                slidesPerView: 2,
                grid: { rows: 2, fill: 'row' },
                spaceBetween: 12,
                loop: false,
                speed: 600,
                grabCursor: true,
                autoplay: { delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true },
                pagination: { el: el.querySelector('.swiper-pagination'), clickable: true },
            });
        } else if(!mq.matches && sw){
            sw.destroy(true, true);
            sw = null;
        }
    }
    sync();
    if(mq.addEventListener) mq.addEventListener('change', sync);
    else if(mq.addListener) mq.addListener(sync);
}
function home12MobileSlider(){
    // Desktop/tablet: không init (nav vẫn đổi nền qua bgSwitcher). Mobile: slider ảnh riêng, tự chạy.
    if(typeof Swiper === 'undefined') return;
    var el = document.querySelector('.home12_mobile_slider.swiper');
    if(!el) return;
    var sw = null;
    var mq = window.matchMedia('(max-width: 767px)');
    function sync(){
        if(mq.matches && !sw){
            sw = new Swiper(el, {
                slidesPerView: 1,
                spaceBetween: 12,
                loop: el.querySelectorAll('.swiper-slide').length > 1,
                speed: 600,
                grabCursor: true,
                autoplay: { delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true },
                pagination: { el: el.querySelector('.swiper-pagination'), clickable: true },
                on: {
                    // slider tự đổi (vuốt tay/autoplay) -> active lại đúng mục trong .home9_nav phía trên
                    slideChange: function(){
                        var realSlide = this.slides[this.activeIndex];
                        var navIndex = realSlide ? realSlide.getAttribute('data-nav-index') : null;
                        if(navIndex === null) return;
                        var section = el.closest('section');
                        if(!section) return;
                        section.querySelectorAll('.home9_nav li').forEach(function(li){
                            li.classList.toggle('active', li.getAttribute('data-nav-index') === navIndex);
                        });
                    },
                },
            });
        } else if(!mq.matches && sw){
            sw.destroy(true, true);
            sw = null;
        }
    }
    sync();
    if(mq.addEventListener) mq.addEventListener('change', sync);
    else if(mq.addListener) mq.addListener(sync);
}
function marqueeBox(selector, perView){
    if(typeof Swiper === 'undefined') return;
    document.querySelectorAll(selector).forEach(function(el){
        var wrapper = el.querySelector('.swiper-wrapper');
        if(!wrapper) return;
        // Nếu ít item thì nhân bản để marquee chạy mượt (đủ để phủ kín và loop)
        var originals = Array.prototype.slice.call(wrapper.children);
        if(originals.length){
            var guard = 0;
            while(wrapper.children.length < 12 && guard < 50){
                originals.forEach(function(node){
                    wrapper.appendChild(node.cloneNode(true));
                });
                guard++;
            }
        }
        // mobile: nếu perView là số thì hiển thị 2 item; 'auto' giữ nguyên
        var mobilePV = (typeof perView === 'number') ? 2 : perView;
        new Swiper(el, {
            slidesPerView: mobilePV,
            spaceBetween: 12,
            loop: true,
            speed: 10000,
            allowTouchMove: true,
            grabCursor: true,
            freeMode: {
                enabled: true,
                momentum: false,
            },
            autoplay: {
                delay: 0,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
            },
            breakpoints: {
                768: {
                    slidesPerView: perView,
                    spaceBetween: 20,
                },
            },
        });
    });
}
function tt_translate_text(text){
    if( translateText[text] && translateText[text] != undefined ){
        return translateText[text];
    }
    return text;
}
function AOSInit(){
    if(typeof AOS === 'undefined') return;
    AOS.init({
        startEvent: 'DOMContentLoaded',
        initClassName: 'aos-init',
        animatedClassName: 'aos-animate',
        useClassNames: false,
        disableMutationObserver: false,
        debounceDelay: 50,
        throttleDelay: 99,

        once: true,          // chạy 1 lần, không lặp lại -> mượt & nhẹ
        offset: 100,
        delay: 0,
        duration: 800,
        easing: 'ease-out-cubic',
        mirror: false,
        anchorPlacement: 'top-bottom',
    });
    // data-aos đặt trực tiếp trong HTML -> refresh để chắc chắn AOS bắt hết
    AOS.refreshHard();
}
function searchFunction(){
    jQuery(document).on("click", ".search-tabs .search-tab-title", function(){
        var id = jQuery(this).data('id');

        jQuery(".search-tabs .search-tab-content").removeClass("active");

        jQuery(".search-tabs .search-tab-title").removeClass("active");
        jQuery(this).addClass("active");
        jQuery(".search-tabs .search-tab-content."+id).addClass("active");
    })

    if(!jQuery(".search-grid").length){
        jQuery(".empty-search-box").show();
        jQuery(".search-tabs").hide();
    }
    else{
        jQuery(".search-tab-title").eq(0).click();
    }
}
function sliderCursor(){
    if(!window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;

    var SLIDER_SEL = '.slider_banner, .home5_slider, .home8_slider';
    var sliders = document.querySelectorAll(SLIDER_SEL);
    if(!sliders.length) return;

    var label = document.createElement('div');
    label.className = 'slider-cursor';
    document.body.appendChild(label);

    var mx = 0, my = 0, cx = 0, cy = 0, isActive = false, rafId;

    function tick(){
        cx += (mx - cx) * 0.2;
        cy += (my - cy) * 0.2;
        label.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0) translate(-50%,-50%)';
        if(isActive) rafId = requestAnimationFrame(tick);
    }

    document.addEventListener('mousemove', function(e){
        mx = e.clientX; my = e.clientY;
        var slider = e.target.closest && e.target.closest(SLIDER_SEL);
        if(slider){
            var r = slider.getBoundingClientRect();
            label.textContent = (e.clientX - r.left) < r.width / 2 ? ((window.ttI18n && ttI18n.prev) || 'Prev') : ((window.ttI18n && ttI18n.next) || 'Next');
            if(!isActive){
                isActive = true;
                cx = mx; cy = my;
                label.classList.add('show');
                slider.classList.add('slider-nav-active');
                rafId = requestAnimationFrame(tick);
            }
        } else {
            if(isActive){
                isActive = false;
                label.classList.remove('show');
                cancelAnimationFrame(rafId);
                document.querySelectorAll('.slider-nav-active').forEach(function(s){ s.classList.remove('slider-nav-active'); });
            }
        }
    });

    document.addEventListener('mouseleave', function(){
        if(isActive){
            isActive = false;
            label.classList.remove('show');
            cancelAnimationFrame(rafId);
            document.querySelectorAll('.slider-nav-active').forEach(function(s){ s.classList.remove('slider-nav-active'); });
        }
    });

    sliders.forEach(function(s){
        s.addEventListener('click', function(e){
            if(e.target.closest('a, button, .swiper-pagination, input, textarea, select')) return;
            var sw = s.swiper; if(!sw) return;
            var r = s.getBoundingClientRect();
            if((e.clientX - r.left) < r.width / 2) sw.slidePrev(); else sw.slideNext();
        });
    });
}