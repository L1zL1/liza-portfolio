(function () {
  "use strict";

  var projects = window.portfolioCases || [];
  var projectPreviews = {
    sigma: { src: "./assets/project-previews/sigma.jpg", alt: "Визуальная концепция образовательной платформы SIGMA" },
    karusel: { src: "./assets/project-previews/karusel.jpg", alt: "Фирменная карусель бренда детских кафе «Карусель»" },
    wayfinding: { src: "./assets/project-previews/wayfinding.jpg", alt: "Концепция навигации музея одной картины" },
    spray: { src: "./assets/project-previews/spray.jpg", alt: "Каталог аэрозольных красок GRYPH в яркой граффити-эстетике" },
    accelerator: { src: "./assets/project-previews/accelerator.jpg", alt: "Визуальная система акселератора РТУ МИРЭА" },
    marsian: { src: "./assets/project-previews/marsian.jpg", alt: "Космическая концепция приложения MARS_L" },
    farms: { src: "./assets/project-previews/farms.jpg", alt: "Региональные фермерские продукты и цветовые палитры приложения" },
    "yas-wine": { src: "./assets/project-previews/yas-wine.jpg", alt: "Визуальная концепция винного бренда YAS" },
    "invisible-world": { src: "./assets/project-previews/invisible-world.jpg", alt: "Атмосферная концепция журнала Invisible World" },
    ecotech: { src: "./assets/project-previews/ecotech.jpg", alt: "Экологичные технологии и визуализация данных Ecotech Innovations" }
  };

  function make(tag, className, text) {
    var element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined && text !== null) element.textContent = text;
    return element;
  }

  function mediaSlot(project, media, mode) {
    var figure = make("figure", "media-slot media-slot--" + (mode || "wide"));
    figure.dataset.mediaMode = mode || "wide";
    var zoomable = !["thumb", "scroll"].includes(mode) &&
      (mode !== "bento" || project.id === "wayfinding") &&
      !(mode === "cover" && ["sigma", "karusel", "spray", "accelerator", "marsian", "farms", "yas-wine"].includes(project.id));
    if (media.tone) figure.dataset.tone = media.tone;
    if (zoomable) {
      figure.setAttribute("role", "button");
      figure.setAttribute("tabindex", "0");
      figure.setAttribute("aria-label", "Увеличить изображение — " + (media.caption || media.alt));
    }
    if (project.id === "farms" && media.screen) {
      figure.classList.add("media-slot--farms-screen");
      if (media.screenTone) figure.style.setProperty("--screen-tone", media.screenTone);
    }
    var image = make("img", "media-slot__image");
    image.src = media.src;
    image.alt = media.alt;
    image.loading = mode === "cover" ? "eager" : "lazy";
    image.decoding = "async";
    function classifyImage() {
      if (!image.naturalWidth || !image.naturalHeight || mode === "thumb" || mode === "bento" || (project.id === "farms" && media.screen)) return;
      var ratio = image.naturalWidth / image.naturalHeight;
      var shape = ratio < 0.38 ? "long" : ratio < 0.78 ? "portrait" : ratio > 2.25 ? "panorama" : ratio > 1.28 ? "landscape" : "square";
      ["long", "portrait", "square", "landscape", "panorama"].forEach(function (name) {
        figure.classList.remove("media-slot--intrinsic-" + name);
      });
      figure.classList.add("media-slot--intrinsic-" + shape);
      figure.style.setProperty("--media-intrinsic-ratio", String(ratio));
    }
    image.addEventListener("load", classifyImage, { once: true });
    image.onerror = function () {
      var slide = figure.closest(".media-carousel__card");
      var mediaGrid = figure.closest(".story-media-grid");
      var section = figure.closest(".story-section");
      if (slide) slide.remove();
      else figure.remove();
      if (mediaGrid && !mediaGrid.children.length) mediaGrid.remove();
      if (section && !section.querySelector("img")) section.classList.add("story-section--text-only");
    };
    figure.appendChild(image);
    if (zoomable) figure.appendChild(make("span", "media-slot__zoom-indicator", "⤢"));
    if (image.complete) classifyImage();

    if (media.caption) {
      var caption = make("figcaption", "media-slot__caption");
      caption.appendChild(make("span", "media-slot__caption-text", media.caption));
      figure.appendChild(caption);
    }
    return figure;
  }

  function makeTags(tags) {
    var list = make("div", "tag-list");
    (tags || []).forEach(function (tag) {
      list.appendChild(make("span", "tag", tag));
    });
    return list;
  }

  function makeCard(project, related) {
    var card = make("a", "project-card" + (related ? " project-card--related" : " project-card--ribbon"));
    card.href = "./case.html?id=" + encodeURIComponent(project.id);
    card.setAttribute("aria-label", "Открыть кейс «" + project.title + "» · " + project.status + " · " + project.role);
    if (!related) card.dataset.projectVisual = project.visual || project.id;
    var cover = !related && projectPreviews[project.id]
      ? projectPreviews[project.id]
      : (project.gallery && project.gallery[0] ? project.gallery[0] : project.coverImage);
    if (!related && cover) card.appendChild(mediaSlot(project, cover, "thumb"));
    if (!related) {
      card.dataset.projectIndex = String(projects.indexOf(project));
      var details = make("div", "project-card__details");
      var posterTop = make("div", "project-poster__top");
      posterTop.appendChild(make("span", "project-card__number", String(projects.indexOf(project) + 1).padStart(2, "0") + " / 10"));
      posterTop.appendChild(make("span", "project-poster__category", project.category));
      var copy = make("div", "project-poster__copy");
      copy.appendChild(make("h3", "project-card__title", project.title));
      copy.appendChild(make("p", "project-poster__subtitle", project.status + " · " + project.role));
      details.appendChild(posterTop);
      details.appendChild(copy);
      details.appendChild(make("span", "project-card__arrow", "↗"));
      card.appendChild(details);
      return card;
    }

    var details = make("div", "project-card__details");
    var number = make("span", "project-card__number", "[" + project.number + "]");
    var category = make("span", "project-card__category", project.category);
    var title = make("h3", "project-card__title", project.title);
    var footer = make("div", "project-card__footer");
    footer.appendChild(make("span", "project-card__subtitle", project.status + " · " + project.type));
    footer.appendChild(make("span", "project-card__arrow", "↗"));
    details.appendChild(number);
    details.appendChild(category);
    details.appendChild(title);
    details.appendChild(footer);
    card.appendChild(details);
    return card;
  }

  function initProjectRibbon() {
    var grid = document.getElementById("project-grid");
    if (!grid || !projects.length) return;
    var catalog = document.getElementById("catalog");
    var toggle = document.querySelector(".catalog-toggle");
    function setCatalogOpen(open) {
      catalog.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      if (!open) updateFocusCard();
    }
    toggle.addEventListener("click", function () {
      setCatalogOpen(catalog.hidden);
    });
    catalog.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      setCatalogOpen(false);
      toggle.focus();
    });
    projects.forEach(function (project) {
      var card = makeCard(project, false);
      grid.appendChild(card);
      var link = make("a", "catalog-link");
      link.href = card.href;
      var thumb = make("img");
      thumb.src = projectPreviews[project.id].src;
      thumb.alt = "";
      link.append(thumb, make("strong", "", project.title), make("span", "", project.type), make("span", "", project.status));
      catalog.appendChild(link);
    });
    var titleOutput = document.querySelector("[data-project-title]");
    var numberOutput = document.querySelector("[data-project-number]");
    var progressArc = document.querySelector("[data-progress-arc]");
    var controls = document.querySelectorAll(".project-ribbon__button");
    var activeIndex = -1;
    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function updatePerspective() {
      var center = grid.scrollLeft + grid.clientWidth / 2;
      var gap = parseFloat(getComputedStyle(grid).columnGap) || 0;
      Array.from(grid.children).forEach(function (item, index) {
        var cardCenter = item.offsetLeft + item.offsetWidth / 2;
        var offset = (cardCenter - center) / (item.offsetWidth + gap);
        var bounded = Math.max(-3, Math.min(3, offset));
        var depth = -Math.min(Math.abs(bounded), 2.5) * (window.innerWidth > 720 ? 105 : 56);
        var scale = 1 - Math.min(Math.abs(bounded) * 0.065, 0.18);
        item.style.transform = "translateZ(" + depth + "px) scale(" + scale + ")";
        item.style.opacity = String(Math.max(0.38, 1 - Math.abs(bounded) * 0.16));
        item.style.zIndex = String(100 - Math.round(Math.abs(bounded) * 10));
      });
    }

    function moveTo(direction) {
      var current = activeIndex < 0 ? 0 : activeIndex;
      var nextIndex = Math.max(0, Math.min(projects.length - 1, current + direction));
      var card = grid.children[nextIndex];
      if (!card) return;
      var left = card.offsetLeft - (grid.clientWidth - card.offsetWidth) / 2;
      grid.scrollTo({left:left,behavior:reducedMotion ? "auto" : "smooth"});
      updateFocusCard();
    }
    function updateFocusCard() {
      if (!grid.clientWidth) return;
      var center = grid.scrollLeft + grid.clientWidth / 2;
      var nearestIndex = 0;
      var distance = Infinity;
      Array.from(grid.children).forEach(function (item, index) {
        var delta = Math.abs(item.offsetLeft + item.offsetWidth / 2 - center);
        if (delta < distance) { distance = delta; nearestIndex = index; }
      });
      Array.from(grid.children).forEach(function (item, index) { item.classList.toggle("is-center", index === nearestIndex); });
      updatePerspective();
      controls[0].setAttribute("aria-disabled", String(nearestIndex === 0));
      controls[1].setAttribute("aria-disabled", String(nearestIndex === projects.length - 1));
      if (progressArc) progressArc.style.strokeDashoffset = String(110 * (1 - nearestIndex / (projects.length - 1)));
      if (nearestIndex !== activeIndex || !titleOutput.textContent) {
        activeIndex = nearestIndex;
        var project = projects[activeIndex];
        titleOutput.textContent = project.title;
        numberOutput.textContent = String(activeIndex + 1).padStart(2, "0") + " / " + String(projects.length).padStart(2, "0");
      }
    }
    grid.addEventListener("scroll", updateFocusCard, {passive:true});
    grid.addEventListener("scrollend", updateFocusCard);
    grid.addEventListener("focusin", function (event) {
      if (event.target !== grid) event.target.scrollIntoView({block:"nearest", inline:"center"});
    });
    grid.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        var direction = event.key === "ArrowLeft" ? -1 : 1;
        var index = event.target === grid ? activeIndex : Number(event.target.dataset.projectIndex);
        grid.children[index + direction]?.focus({preventScroll:true});
      }
    });
    controls.forEach(function (button) {
      button.addEventListener("click", function () {
        moveTo(button.dataset.direction === "-1" ? -1 : 1);
      });
    });
    window.addEventListener("resize", updateFocusCard);
    updateFocusCard();
  }

  function appendMeta(container, label, value) {
    var item = make("div", "case-meta__item");
    item.appendChild(make("span", "case-meta__label", label));
    item.appendChild(make("span", "case-meta__value", value));
    container.appendChild(item);
  }

  function makeMediaCarousel(project, items, label, options) {
    options = options || {};
    var carousel = make("div", "media-carousel");
    if (options.unboxed) carousel.classList.add("media-carousel--unboxed");
    if (options.uniform) carousel.classList.add("media-carousel--uniform");
    if (options.natural) carousel.classList.add("media-carousel--natural");
    if (options.single) carousel.classList.add("media-carousel--single");
    var track = make("div", "media-carousel__track");
    items.forEach(function (item) {
      var card = make("article", "media-carousel__card");
      var slot = mediaSlot(project, item, "wide");
      if (options.unboxed) slot.classList.add("media-slot--unboxed");
      card.appendChild(slot);
      track.appendChild(card);
    });
    return setupCarousel(carousel, track, label, options);
  }

  function setupCarousel(carousel, track, label, options) {
    var header = make("div", "media-carousel__header");
    header.appendChild(make("p", "eyebrow", label || "ВАРИАНТЫ"));
    var controls = make("div", "media-carousel__controls");
    var previous = make("button", "media-carousel__button", "←");
    previous.type = "button";
    previous.setAttribute("aria-label", "Предыдущая карточка");
    var next = make("button", "media-carousel__button", "→");
    next.type = "button";
    next.setAttribute("aria-label", "Следующая карточка");
    controls.appendChild(previous);
    controls.appendChild(next);
    header.appendChild(controls);
    carousel.appendChild(header);

    track.setAttribute("tabindex", "0");
    track.setAttribute("aria-label", label || "Галерея проекта");
    carousel.appendChild(track);

    function updateControls() {
      var end = track.scrollWidth - track.clientWidth;
      controls.hidden = end <= 1;
      track.tabIndex = controls.hidden ? -1 : 0;
      previous.setAttribute("aria-disabled", String(track.scrollLeft <= 1));
      next.setAttribute("aria-disabled", String(track.scrollLeft >= end - 1));
    }
    // Lazy-loaded images can change the width of individual slides.
    var sizes = new ResizeObserver(updateControls);
    sizes.observe(track);
    Array.from(track.children).forEach(function (card) { sizes.observe(card); });
    track.addEventListener("scroll", updateControls, {passive:true});
    function move(direction) {
      var offsets = Array.from(track.children, function (card) {
        return card.offsetLeft - track.firstElementChild.offsetLeft;
      });
      var target = direction > 0
        ? offsets.find(x => x > track.scrollLeft + 2)
        : offsets.reverse().find(x => x < track.scrollLeft - 2);
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollTo({left:target ?? (direction > 0 ? track.scrollWidth : 0), behavior:reduce ? "instant" : "smooth"});
    }
    previous.addEventListener("click", function () { move(-1); });
    next.addEventListener("click", function () { move(1); });
    if (options.autoplay && track.children.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var timer = window.setInterval(function () {
        if (carousel.matches(":hover") || carousel.contains(document.activeElement)) return;
        var maxScroll = track.scrollWidth - track.clientWidth;
        if (track.scrollLeft >= maxScroll - 8) track.scrollTo({ left: 0, behavior: "smooth" });
        else move(1);
      }, options.interval || 3200);
      carousel.addEventListener("DOMNodeRemoved", function () { window.clearInterval(timer); }, { once: true });
    }
    return carousel;
  }

  function makePalette(palette, projectId) {
    var block = make("div", "brand-palette");
    var museumPalette = projectId === "wayfinding";
    var sigmaPalette = projectId === "sigma";
    var winePalette = projectId === "yas-wine";
    if (museumPalette) block.classList.add("brand-palette--museum");
    if (sigmaPalette) block.classList.add("brand-palette--sigma");
    if (winePalette) block.classList.add("brand-palette--wine");
    var heading = make("p", "brand-palette__heading", "ПАЛИТРА / ФИРМЕННЫЕ ЦВЕТА");
    block.appendChild(heading);
    var grid = make("div", "brand-palette__grid");
    palette.forEach(function (item) {
      if (museumPalette) {
        var sample = make("div", "museum-swatch");
        sample.style.setProperty("--swatch-color", item.hex);
        sample.style.setProperty("--swatch-ink", item.ink || "#010005");
        sample.appendChild(make("span", "museum-swatch__name", item.name));
        sample.appendChild(make("code", "museum-swatch__hex", item.hex));
        grid.appendChild(sample);
        return;
      }
      var swatch = make("div", "brand-swatch");
      swatch.style.setProperty("--swatch-color", item.hex);
      if (sigmaPalette) {
        swatch.appendChild(make("span", "sigma-color-chip"));
      } else if (winePalette) {
        var glass = make("span", "wine-glass");
        glass.setAttribute("aria-hidden", "true");
        glass.appendChild(make("span", "wine-glass__bowl"));
        glass.appendChild(make("span", "wine-glass__stem"));
        glass.appendChild(make("span", "wine-glass__base"));
        swatch.appendChild(glass);
      } else {
        var candy = make("div", "palette-candy");
        candy.setAttribute("aria-hidden", "true");
        candy.appendChild(make("span", "palette-candy__stick"));
        var head = make("span", "palette-candy__head");
        head.appendChild(make("span", "palette-candy__swirl"));
        head.appendChild(make("span", "palette-candy__star", "✦"));
        candy.appendChild(head);
        swatch.appendChild(candy);
      }
      swatch.appendChild(make("span", "brand-swatch__name", item.name));
      swatch.appendChild(make("code", "brand-swatch__hex", item.hex));
      swatch.appendChild(make("span", "brand-swatch__spec", "RGB  " + item.rgb));
      var cmyk = make("span", "brand-swatch__spec", "CMYK ");
      cmyk.appendChild(make("span", "cmyk-values", item.cmyk.split(",").map(function (value) { return value.trim() + "%"; }).join(" / ")));
      swatch.appendChild(cmyk);
      grid.appendChild(swatch);
    });
    block.appendChild(grid);
    return block;
  }

  function makeFarmAtlas(groups) {
    var atlas = make("div", "farms-atlas");
    groups.forEach(function (group, index) {
      var row = make("section", "farms-atlas__region farms-atlas__region--" + group.id);
      var intro = make("div", "farms-atlas__intro");
      intro.appendChild(make("span", "farms-atlas__index", "0" + (index + 1)));
      var title = make("h3", "farms-atlas__name", group.name);
      intro.appendChild(title);
      intro.appendChild(make("p", "farms-atlas__mood", group.mood));
      if (group.description) intro.appendChild(make("p", "farms-atlas__description", group.description));
      row.appendChild(intro);
      var samples = make("div", "farms-atlas__samples");
      group.colors.forEach(function (color) {
        var chip = make("article", "farms-atlas__color");
        chip.style.setProperty("--farm-color", color.hex);
        chip.appendChild(make("span", "farms-atlas__dot", ""));
        chip.appendChild(make("span", "farms-atlas__color-name", color.name));
        chip.appendChild(make("code", "farms-atlas__hex", color.hex));
        var rgb = color.hex.slice(1).match(/.{2}/g).map(function (part) { return parseInt(part, 16); });
        chip.appendChild(make("span", "farms-atlas__rgb", "RGB " + rgb.join(" / ")));
        var channels = rgb.map(function (part) { return part / 255; });
        var k = 1 - Math.max.apply(null, channels);
        var cmy = k === 1 ? [0,0,0] : channels.map(function (part) { return Math.round((1 - part - k) / (1 - k) * 100); });
        chip.appendChild(make("span", "farms-atlas__cmyk", "CMYK " + cmy.concat(Math.round(k * 100)).map(function (value) { return value + "%"; }).join(" / ")));
        samples.appendChild(chip);
      });
      row.appendChild(samples);
      atlas.appendChild(row);
    });
    return atlas;
  }

  function makeRegionTabs(project, groups) {
    var root = make("div", "regions");
    var tabs = make("div", "region-tabs");
    tabs.setAttribute("role", "tablist");
    tabs.setAttribute("aria-label", "Регионы");
    root.appendChild(tabs);
    function select(index) {
      Array.from(tabs.children).forEach(function (tab, i) {
        tab.setAttribute("aria-selected", String(index === i));
        tab.tabIndex = index === i ? 0 : -1;
        root.children[i+1].hidden = i !== index;
      });
    }
    groups.forEach(function (group, index) {
      var tab = make("button", "", group.name);
      var panel = make("div", "region-panel");
      tab.id = "tab-" + group.id;
      panel.id = "panel-" + group.id;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", panel.id);
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", tab.id);
      tab.onclick = () => select(index);
      tab.onkeydown = function (event) {
        var next = {ArrowLeft:index-1, ArrowRight:index+1, Home:0, End:groups.length-1}[event.key];
        if (next === undefined) return;
        event.preventDefault();
        next = (next + groups.length) % groups.length;
        select(next);
        tabs.children[next].focus();
      };
      var photos = make("div", "region-photos");
      group.photos.forEach(photo => photos.appendChild(mediaSlot(project, photo, "wide")));
      var atlas = makeFarmAtlas([group]);
      atlas.querySelector(".farms-atlas__index").textContent = "0" + (index + 1);
      panel.append(atlas, photos);
      tabs.appendChild(tab);
      root.appendChild(panel);
    });
    select(0);
    return root;
  }

  function makeBaseColors(scales) {
    var grid = make("div", "base-colors");
    scales.forEach(function (scale) {
      // The central swatch matches the source palette for every YAS color.
      var swatch = make("div", "base-color");
      swatch.style.setProperty("--base", scale[8]);
      swatch.append(make("strong", "", scale[0]), make("code", "", scale[8]));
      grid.appendChild(swatch);
    });
    return grid;
  }

  function makeLanding(project, asset, mobile) {
    var label = mobile ? "Мобильная версия" : "Версия для компьютера";
    var block = make("section", "landing-demo" + (mobile ? " landing-demo--mobile" : ""));
    var viewport = mediaSlot(project, {src:asset.src, alt:asset.alt}, "scroll");
    viewport.tabIndex = 0;
    viewport.setAttribute("aria-label", label + " · прокрутка страницы");
    var row = make("div", "landing-parts");
    row.setAttribute("aria-label", label + " · фрагменты страницы");
    var count = mobile ? 6 : 4;
    row.style.setProperty("--count", count);
    for (let i = 0; i < count; i++) {
      var button = make("button", "landing-part");
      button.type = "button";
      button.setAttribute("aria-label", label + " · перейти к фрагменту " + (i + 1));
      var image = make("img");
      image.alt = "";
      image.src = asset.src;
      image.style.transform = "translateY(-" + (100 * i / count) + "%)";
      button.appendChild(image);
      button.onclick = function () {
        viewport.scrollTop = viewport.scrollHeight * i / count;
        viewport.focus({preventScroll:true});
        viewport.scrollIntoView({block:"nearest"});
      };
      row.appendChild(button);
    }
    block.append(make("h3", "", label), viewport, row);
    return block;
  }

  function makeScales(scales) {
    var root = make("div", "scales");
    scales.forEach(function ([name, ...colors]) {
      var row = make("section", "scale");
      var shades = make("div", "shades");
      var value = make("output", "shade-value");
      row.append(make("h3", "", name), shades, value);
      colors.forEach(function (hex, index) {
        var button = make("button", "shade");
        button.style.backgroundColor = hex;
        button.setAttribute("aria-label", name + " " + hex);
        button.title = hex;
        button.onclick = function () {
          var rgb = hex.slice(1).match(/../g).map(x => parseInt(x, 16));
          value.textContent = hex + " · RGB " + rgb.join(", ");
          Array.from(shades.children).forEach(b => b.setAttribute("aria-pressed", String(b === button)));
        };
        shades.appendChild(button);
        if (index === (colors.length === 15 ? 7 : 0)) button.click();
      });
      root.appendChild(row);
    });
    return root;
  }

  function makeFarmBasePalette(palette) {
    var block = make("div", "farms-base-palette");
    block.appendChild(make("p", "farms-base-palette__heading", "БАЗОВЫЕ ЦВЕТА ПРИЛОЖЕНИЯ / СПЕЦИФИКАЦИЯ"));
    var grid = make("div", "farms-base-palette__grid");
    palette.forEach(function (item, index) {
      var card = make("article", "farms-base-palette__card");
      card.style.setProperty("--palette-color", item.hex);
      card.appendChild(make("span", "farms-base-palette__index", String(index + 1).padStart(2, "0")));
      card.appendChild(make("h3", "farms-base-palette__name", item.name));
      var values = make("div", "farms-base-palette__values");
      values.appendChild(make("span", "farms-base-palette__value", "HEX " + item.hex));
      values.appendChild(make("span", "farms-base-palette__value", "RGB " + item.rgb));
      values.appendChild(make("span", "farms-base-palette__value", "CMYK " + item.cmyk.split(",").map(function (value) { return value.trim() + "%"; }).join(" / ")));
      card.appendChild(values);
      grid.appendChild(card);
    });
    block.appendChild(grid);
    return block;
  }

  function makeComparisonGallery(project, items) {
    var gallery = make("div", "comparison-grid");
    items.forEach(function (item, index) {
      var card = make("article", "comparison-card");
      card.appendChild(make("h3", "comparison-card__title", item.title));
      var frame = make("div", "compare-frame");
      frame.style.setProperty("--compare-position", "50%");
      frame.setAttribute("role", "group");
      frame.setAttribute("aria-label", "Наведите и перетащите, чтобы сравнить вайрфрейм с цветным макетом: " + item.title);
      var wire = make("img", "compare-frame__image");
      wire.src = item.wireframe.src;
      wire.alt = "Вайрфрейм: " + item.title;
      wire.loading = "lazy";
      wire.decoding = "async";
      wire.onerror = function () { card.remove(); };
      wire.addEventListener("load", function () {
        if (wire.naturalWidth && wire.naturalHeight) frame.style.aspectRatio = wire.naturalWidth + " / " + wire.naturalHeight;
      });
      var finalLayer = make("div", "compare-frame__final");
      var finalImage = make("img", "compare-frame__image");
      finalImage.src = item.final.src;
      finalImage.alt = "Цветной макет: " + item.title;
      finalImage.loading = "lazy";
      finalImage.decoding = "async";
      finalImage.onerror = function () { card.remove(); };
      finalLayer.appendChild(finalImage);
      frame.appendChild(wire);
      frame.appendChild(finalLayer);
      var divider = make("span", "compare-frame__divider");
      divider.setAttribute("aria-hidden", "true");
      frame.appendChild(divider);
      card.appendChild(frame);

      var control = make("input", "compare-control");
      control.type = "range";
      control.min = "0";
      control.max = "100";
      control.value = "50";
      control.setAttribute("aria-label", "Сравнить вайрфрейм и цветной макет: " + item.title);
      control.setAttribute("aria-describedby", "compare-labels-" + project.id + "-" + index);
      control.addEventListener("input", function () {
        frame.style.setProperty("--compare-position", control.value + "%");
      });
      function setFromPointer(event) {
        var bounds = frame.getBoundingClientRect();
        var value = Math.max(0, Math.min(100, ((event.clientX - bounds.left) / bounds.width) * 100));
        control.value = String(value);
        frame.style.setProperty("--compare-position", value + "%");
      }
      var dragging = false;
      frame.addEventListener("pointerdown", function (event) {
        if (event.button !== 0) return;
        event.preventDefault();
        dragging = true;
        frame.setPointerCapture(event.pointerId);
        setFromPointer(event);
      });
      frame.addEventListener("pointermove", function (event) {
        if (dragging) setFromPointer(event);
      });
      frame.addEventListener("pointerup", function () { dragging = false; });
      frame.addEventListener("pointercancel", function () { dragging = false; });
      card.appendChild(control);
      var labels = make("div", "compare-labels");
      labels.id = "compare-labels-" + project.id + "-" + index;
      labels.appendChild(make("span", "compare-labels__wire", "Вайрфрейм"));
      labels.appendChild(make("span", "compare-labels__final", "Цветной макет"));
      card.appendChild(labels);
      gallery.appendChild(card);
    });
    return gallery;
  }

  function makeBentoGallery(project, items, label) {
    var gallery = make("div", "bento-gallery");
    if (project.id === "wayfinding") gallery.classList.add("bento-gallery--wayfinding");
    items.forEach(function (item, index) {
      var tile = make("article", "bento-tile bento-tile--" + (item.size || "standard") + " bento-tile--tone-" + (index % 4 + 1));
      var visual = make("div", "bento-tile__visual");
      if (item.size === "signage") visual.classList.add("bento-tile__visual--clear");
      var figure = mediaSlot(project, item, "bento");
      visual.appendChild(figure);
      tile.appendChild(visual);
      gallery.appendChild(tile);
    });
    if (project.id === "wayfinding") {
      return setupCarousel(make("div", "museum-gallery"), gallery, label, {});
    }
    return gallery;
  }

  function makeStorySection(item, index, project, presentation) {
    var section = make("section", "story-section story-section--" + (index % 2 ? "reverse" : "forward"));
    section.setAttribute("aria-labelledby", "story-title-" + project.id + "-" + index);
    var stageNames = {
      digital: ["CHALLENGE", "INFORMATION ARCHITECTURE", "DESIGN CONCEPT", "FINAL DESIGN"],
      editorial: ["CONCEPT", "IMAGE DIRECTION", "TYPOGRAPHY", "FINAL ARTWORK"],
      identity: ["BRAND IDEA", "VISUAL LANGUAGE", "APPLICATIONS", "OUTCOME"],
      system: ["CONCEPT", "COLOR & TYPE", "COMPONENTS", "APPLICATION"],
      data: ["QUESTION", "VISUALIZATION", "INFORMATION SYSTEM", "RESULT"]
    };
    var stage = item.stage || (stageNames[presentation] || stageNames.digital)[index] || item.title.toUpperCase();
    section.dataset.stage = stage.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (item.layout === "wide") section.classList.add("story-section--wide");
    if (item.logoSafeArea && item.logoSafeArea.length) section.classList.add("story-section--identity");
    section.appendChild(make("span", "story-section__number", String(index + 3).padStart(2, "0")));
    var copy = make("div", "story-section__copy");
    copy.appendChild(make("p", "eyebrow", String(index + 3).padStart(2, "0") + " / " + stage));
    var title = make("h2", "story-section__title", item.title);
    title.id = "story-title-" + project.id + "-" + index;
    copy.appendChild(title);
    item.text.split("\n\n").forEach(function (paragraph) {
      copy.appendChild(make("p", "story-section__text", paragraph));
    });
    if (item.icons) {
      var icons = make("ul", "yas-icons");
      item.icons.forEach(function (icon) {
        var tile = make("li", "yas-icon");
        var pair = make("div", "yas-icon-pair");
        var image = make("img");
        image.src = icon.src;
        image.alt = "";
        pair.append(image, image.cloneNode());
        tile.append(pair, make("span", "", icon.label));
        icons.appendChild(tile);
      });
      copy.appendChild(icons);
    }
    if (item.scales) {
      if (project.id === "yas-wine") {
        copy.append(make("h3", "palette-label", "Основные цвета"), makeBaseColors(item.scales),
          make("h3", "palette-label", "Оттенки"));
      }
      copy.appendChild(makeScales(item.scales));
    }
    if (item.cards && item.cards.length) {
      var cards = make("div", "story-cards");
      item.cards.forEach(function (data) {
        var card = make("article", "story-card");
        card.appendChild(make("h3", "story-card__title", data.title));
        if (data.fields) {
          var profile = make("dl", "profile");
          data.fields.forEach(function (field) {
            profile.append(make("dt", "", field[0]), make("dd", "", field[1]));
          });
          card.appendChild(profile);
        } else card.appendChild(make("p", "story-card__text", data.text));
        cards.appendChild(card);
      });
      copy.appendChild(cards);
    }
    if (item.stats && item.stats.length) {
      var stats = make("div", "farms-stats");
      item.stats.forEach(function (data) {
        var stat = make("article", "farms-stat");
        stat.appendChild(make("strong", "farms-stat__value", data.value));
        stat.appendChild(make("span", "farms-stat__label", data.label));
        stats.appendChild(stat);
      });
      copy.appendChild(stats);
    }
    if (item.regionPalettes && item.regionPalettes.length) copy.appendChild(item.regionCarousel ? makeRegionTabs(project, item.regionPalettes) : makeFarmAtlas(item.regionPalettes));
    if (item.palette && item.palette.length) copy.appendChild(project.id === "farms" ? makeFarmBasePalette(item.palette) : makePalette(item.palette, project.id));
    section.appendChild(copy);
    if (item.screens) {
      var demos = make("div", "landing-demos");
      item.screens.forEach((asset, index) => demos.appendChild(makeLanding(project, asset, index === 1)));
      section.appendChild(demos);
    }
    if (project.id === "karusel" && stage === "BRIEF") {
      section.appendChild(copy.querySelector(".story-cards"));
    }
    if (item.logoSafeArea && item.logoSafeArea.length) {
      var safeArea = make("div", "identity-logo-pair");
      item.logoSafeArea.forEach(function (asset) {
        var figure = mediaSlot(project, asset, "wide");
        figure.classList.add("identity-logo-pair__item");
        safeArea.appendChild(figure);
      });
      section.appendChild(safeArea);
    }
    if (item.media) {
      section.classList.remove("story-section--text-only");
      section.classList.remove("story-section--reverse");
      if (item.mediaLayout === "wide") section.classList.add("story-section--wide");
      var media = Array.isArray(item.media) ? item.media : [item.media];
      if (item.mediaPresentation === "bento") {
        section.classList.add("story-section--media-grid");
        section.appendChild(makeBentoGallery(project, media, item.mediaLabel));
      } else if (item.mediaPresentation === "carousel") {
        section.appendChild(makeMediaCarousel(project, media, item.mediaLabel, {
          unboxed: item.unboxedMedia,
          uniform: item.uniformMedia,
          natural: item.naturalCarousel,
          single: item.singleSlide,
          autoplay: item.autoplay,
          interval: item.autoplayInterval
        }));
      } else if (media.length > 1) {
        section.classList.add("story-section--media-grid");
        var mediaGrid = make("div", "story-media-grid");
        media.forEach(function (asset) {
          var slot = mediaSlot(project, asset, "wide");
          if (item.unboxedMedia) slot.classList.add("media-slot--unboxed");
          mediaGrid.appendChild(slot);
        });
        section.appendChild(mediaGrid);
      } else {
        var singleSlot = mediaSlot(project, media[0], "wide");
        if (item.unboxedMedia) singleSlot.classList.add("media-slot--unboxed");
        section.appendChild(singleSlot);
      }
    } else if (item.comparisons && item.comparisons.length) {
      section.classList.add("story-section--digital");
      section.classList.add("story-section--media-grid");
      section.appendChild(makeComparisonGallery(project, item.comparisons));
    } else {
      section.classList.add("story-section--text-only");
    }
    if (item.mockups) section.appendChild(makeMediaCarousel(project, item.mockups, "МОКАПЫ", {natural:true}));
    if (item.slices) {
      var strip = make("div", "screen-strip");
      strip.tabIndex = 0;
      [0,1,2].forEach(function (index) {
        var part = mediaSlot(project, {src:item.slices.src, alt:["Знакомство и бронирование", "Бассейн на орбите", "Меню и контакты"][index]}, "wide");
        var crop = make("div", "screen-part");
        crop.appendChild(part.querySelector("img"));
        part.prepend(crop);
        strip.appendChild(part);
      });
      section.appendChild(strip);
    }
    return section;
  }

  function makeMetaGrid(project) {
    var meta = make("div", "case-meta");
    appendMeta(meta, "ФОРМАТ", project.type);
    if (project.role) appendMeta(meta, "РОЛЬ", project.role);
    if (project.period) appendMeta(meta, "ГОД", project.period);
    if (project.scope) appendMeta(meta, "ОБЪЁМ", project.scope);
    if (project.tools) appendMeta(meta, "ИНСТРУМЕНТЫ", project.tools);
    if (project.status) appendMeta(meta, "СТАТУС", project.status);
    return meta;
  }

  function makeStudy(project) {
    var study = make("section", "study section-wrap");
    study.appendChild(make("h2", "", project.study.title));
    var examples = make("div", "study-grid");
    project.study.items.forEach(function (item) {
      var figure = mediaSlot(project, {
        src: "./assets/projects/" + project.id + "/" + item[0],
        alt: item[1]
      }, item[0] === "app-long-screen.png" ? "scroll" : "study");
      figure.setAttribute("aria-label", "Увеличить · " + item[1]);
      if (item[0] === "app-long-screen.png") {
        figure.tabIndex = 0;
        figure.setAttribute("aria-label", "Прокручиваемый экран приложения");
      }
      var example = make("div", "example");
      example.append(figure, make("p", "", item[1]));
      examples.appendChild(example);
    });
    study.appendChild(examples);
    return study;
  }

  function renderCase() {
    var root = document.getElementById("case-root");
    if (!root) return;
    var id = new URLSearchParams(window.location.search).get("id");
    var projectIndex = projects.findIndex(function (item) { return item.id === id; });
    var project = projects[projectIndex];

    if (!project) {
      document.title = "Кейс не найден — Лиза Селезнёва";
      var missing = make("section", "case-missing");
      missing.appendChild(make("p", "eyebrow", "ПОРТФОЛИО / 404"));
      missing.appendChild(make("h1", "case-missing__title", "ЭТОТ КЕЙС НЕ НАЙДЕН"));
      missing.appendChild(make("p", "case-missing__copy", "Вернитесь к списку проектов и выберите другую работу."));
      var back = make("a", "button button--yellow", "Все проекты ↗");
      back.href = "./index.html#projects";
      missing.appendChild(back);
      root.appendChild(missing);
      return;
    }

    document.title = project.title + " — " + project.subtitle + " | Лиза Селезнёва";
    var description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", project.intro);

    var presentation = project.caseStyle || (project.id === "invisible-world" || project.id === "spray" ? "editorial" : project.id === "yas-wine" ? "system" : project.id === "ecotech" ? "data" : project.id === "accelerator" ? "identity" : "digital");
    root.dataset.caseStyle = presentation;
    root.dataset.caseId = project.id;

    var hero = make("section", "case-hero");
    hero.setAttribute("aria-labelledby", "case-title");
    var heroTopline = make("div", "case-hero__topline");
    heroTopline.appendChild(make("span", "eyebrow", project.number + " / SELECTED PROJECT"));
    heroTopline.appendChild(make("span", "eyebrow", [project.type, project.period].filter(Boolean).join(" · ").toUpperCase()));
    hero.appendChild(heroTopline);
    var heroCopy = make("div", "case-hero__copy");
    var title = make("h1", "case-hero__title", project.heroTitle || project.title);
    title.id = "case-title";
    hero.appendChild(title);
    heroCopy.appendChild(make("p", "case-hero__subtitle", project.subtitle));
    heroCopy.appendChild(make("p", "case-hero__intro", project.intro));
    heroCopy.appendChild(make("p", "case-credit", project.status + " · " + project.role));
    if (project.notice) heroCopy.appendChild(make("strong", "case-notice", project.notice));
    heroCopy.appendChild(makeTags(project.tags));
    if (project.projectUrl) {
      var productLink = make("a", "button button--yellow case-hero__link", "Перейти на сайт ↗");
      productLink.href = project.projectUrl;
      productLink.target = "_blank";
      productLink.rel = "noopener noreferrer";
      heroCopy.appendChild(productLink);
    }
    hero.appendChild(heroCopy);
    if (project.coverImage) hero.appendChild(mediaSlot(project, project.coverImage, "cover"));
    if (project.id === "karusel") hero.classList.add("case-hero--karusel");
    if (project.id === "spray") hero.classList.add("case-hero--spray");
    if (project.id === "invisible-world") hero.classList.add("case-hero--invisible");
    if (project.id === "farms") hero.classList.add("case-hero--farms");
    if (project.id === "accelerator") hero.classList.add("case-hero--accelerator");
    if (project.id === "yas-wine") hero.classList.add("case-hero--yas");
    if (project.id === "ecotech") hero.classList.add("case-hero--ecotech");
    if (project.id === "marsian") hero.classList.add("case-hero--marsian");
    root.appendChild(hero);

    if (project.study) root.appendChild(makeStudy(project));

    var overview = make("section", "case-overview section-wrap");
    overview.setAttribute("aria-labelledby", "case-overview-title");
    var overviewCopy = make("div", "case-overview__copy");
    overviewCopy.appendChild(make("p", "eyebrow", "02 / OVERVIEW"));
    var overviewTitle = make("h2", "case-overview__title", "О ПРОЕКТЕ");
    overviewTitle.id = "case-overview-title";
    overviewCopy.appendChild(overviewTitle);
    overviewCopy.appendChild(make("p", "case-overview__text", project.overview || project.intro));
    overview.appendChild(overviewCopy);
    overview.appendChild(makeMetaGrid(project));
    root.appendChild(overview);

    var sections = project.sections || [];
    sections.forEach(function (item, index) {
      var storySection = makeStorySection(item, index, project, presentation);
      root.appendChild(storySection);
    });

    var renderedMedia = Array.from(root.querySelectorAll("img")).map(function (image) { return image.src; });
    var uniqueGallery = (project.gallery || []).filter(function (asset) {
      var source = new URL(asset.src, window.location.href).href;
      if (renderedMedia.includes(source)) return false;
      renderedMedia.push(source);
      return true;
    });
    if (uniqueGallery.length) {
      var projectGallery = make("section", "case-gallery section-wrap");
      projectGallery.appendChild(make("p", "eyebrow", "PROJECT OUTPUT / ВЫБРАННЫЕ МАТЕРИАЛЫ"));
      projectGallery.appendChild(make("h2", "case-gallery__heading", "АРТЕФАКТЫ ПРОЕКТА"));
      var projectGalleryGrid = make("div", "case-gallery__grid");
      uniqueGallery.forEach(function (asset) { projectGalleryGrid.appendChild(mediaSlot(project, asset, "wide")); });
      projectGallery.appendChild(projectGalleryGrid);
      root.appendChild(projectGallery);
    }
    var finalAssets = (project.finalGallery || []).filter(function (asset) {
      var source = new URL(asset.src, window.location.href).href;
      if (renderedMedia.includes(source)) return false;
      renderedMedia.push(source);
      return true;
    });
    if (finalAssets.length) {
      var gallery = make("section", "case-gallery section-wrap");
      gallery.appendChild(make("p", "eyebrow", "FINAL DESIGN / ВИЗУАЛЬНЫЕ МАТЕРИАЛЫ"));
      gallery.appendChild(make("h2", "case-gallery__heading", "СИСТЕМА В ДЕТАЛЯХ"));
      var galleryGrid = make("div", "case-gallery__grid");
      finalAssets.forEach(function (asset) { galleryGrid.appendChild(mediaSlot(project, asset, "wide")); });
      gallery.appendChild(galleryGrid);
      root.appendChild(gallery);
    }

    var relatedItems = [projects[(projectIndex + 1) % projects.length], projects[(projectIndex + 2) % projects.length]];
    var related = make("section", "related section-wrap");
    var relatedTop = make("div", "related__top");
    relatedTop.appendChild(make("p", "eyebrow", "ДАЛЬШЕ / ЕЩЁ ПРОЕКТЫ"));
    var all = make("a", "text-link", "Все проекты ↗");
    all.href = "./index.html#projects";
    relatedTop.appendChild(all);
    related.appendChild(relatedTop);
    var relatedGrid = make("div", "related-grid");
    relatedItems.forEach(function (item) { relatedGrid.appendChild(makeCard(item, true)); });
    related.appendChild(relatedGrid);
    root.appendChild(related);

    var contact = make("section", "case-contact section-wrap");
    contact.appendChild(make("p", "eyebrow", "ЕСТЬ ПОХОЖАЯ ЗАДАЧА?"));
    contact.appendChild(make("h2", "case-contact__title", "ДАВАЙТЕ ОБСУДИМ."));
    var email = make("a", "button button--yellow", "Написать Лизе ↗");
    email.href = "mailto:slisa_10@mail.ru";
    contact.appendChild(email);
    root.appendChild(contact);
    initMediaLightbox(root);
  }

  function initMediaLightbox(root) {
    var dialog = make("dialog", "media-lightbox");
    dialog.setAttribute("aria-label", "Просмотр изображения");
    var close = make("button", "media-lightbox__close", "×");
    close.type = "button";
    close.setAttribute("aria-label", "Закрыть изображение");
    var image = make("img", "media-lightbox__image");
    var caption = make("p", "media-lightbox__caption");
    dialog.appendChild(close);
    dialog.appendChild(image);
    dialog.appendChild(caption);
    document.body.appendChild(dialog);
    var lastTrigger = null;

    function dismiss() {
      if (dialog.open) dialog.close();
      if (lastTrigger) lastTrigger.focus();
    }

    dialog.addEventListener("close", function () {
      if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
    });
    close.addEventListener("click", dismiss);
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dismiss();
    });
    root.querySelectorAll('.media-slot[role="button"]').forEach(function (figure) {
      function open() {
        var source = figure.querySelector("img");
        if (!source || !source.src) return;
        lastTrigger = figure;
        dialog.classList.toggle("long-view", source.naturalHeight > source.naturalWidth * 1.65);
        image.src = source.currentSrc || source.src;
        image.alt = source.alt || "";
        var label = figure.querySelector(".media-slot__caption-text");
        caption.textContent = label ? label.textContent : source.alt;
        if (!dialog.open) dialog.showModal();
        dialog.scrollTop = 0;
      }
      figure.addEventListener("click", open);
      figure.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open();
        }
      });
    });
  }

  function initMenu() {
    var toggle = document.querySelector(".menu-toggle");
    var nav = document.getElementById("main-nav");
    if (!toggle || !nav) return;
    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
      nav.classList.toggle("is-open", open);
    }
    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });
    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape" || !nav.classList.contains("is-open")) return;
      setOpen(false);
      toggle.focus();
    });
    ["click", "focusin"].forEach(function (type) {
      document.addEventListener(type, function (event) {
        if (!nav.classList.contains("is-open") || toggle.contains(event.target)) return;
        if (!nav.contains(event.target) || (type === "click" && event.target.closest("a"))) setOpen(false);
      });
    });
  }

  document.querySelectorAll("[data-year]").forEach(function (item) {
    item.textContent = String(new Date().getFullYear());
  });
  initProjectRibbon();
  initMenu();
  renderCase();
}());

