'use strict';

// =========================================================================
    // HỆ THỐNG ĐỒNG BỘ 10 TRIỀU ĐẠI & ĐỒ HỌA HOÀNG GIA (qing_rules_ext.js)
    // Toàn bộ Hành Cung 7 Tab • Vi Hành • Chụp Ảnh • Châu Phủ PvE • Phật Đường
    // Nội Vụ Phủ • Hình Ty • Điển Chế • Dưỡng Tâm Điện
    // =========================================================================
    let pveMapScale = 0.72, pveMapX = 12, pveMapY = 10, pveMapPanAbortCtrl = null, pveMarchAnimId = null;
    let buddhaScale = 0.76, buddhaX = 12, buddhaY = 10, buddhaPanAbortCtrl = null;
    let petGardenScale = 0.74, petGardenX = 12, petGardenY = 10, petGardenPanAbortCtrl = null;
    let tourMapScale = 0.74, tourMapX = 12, tourMapY = 10, tourMapPanAbortCtrl = null;
    let seasonalMapScale = 0.72, seasonalMapX = 12, seasonalMapY = 10, seasonalMapPanAbortCtrl = null;
    let seasonalAnimId = null;
    let tourAnimId = null;

    function getDynastyLore() {
      const vn = typeof isVN === 'function' ? isVN() : false;
      const vnKey = typeof currentVnDynasty !== 'undefined' ? currentVnDynasty : 'nguyen';
      const tqKey = typeof currentTqDynasty !== 'undefined' ? currentTqDynasty : 'qing';
      const dynObj = vn
        ? (typeof VN_DYNASTIES !== 'undefined' ? VN_DYNASTIES[vnKey] : null)
        : (typeof getTqDynastyObj === 'function' ? getTqDynastyObj() : null);

      if (vn) {
        const isHue = vnKey === 'nguyen';
        const isLe = (vnKey === 'le' || vnKey === 'haule');
        const cap = isHue ? 'Kinh Thành Phú Xuân' : (isLe ? 'Hoàng Thành Đông Kinh' : 'Hoàng Thành Thăng Long');
        const capShort = isHue ? 'PHÚ XUÂN' : (isLe ? 'ĐÔNG KINH' : 'THĂNG LONG');
        const palace = (dynObj && dynObj.palaceShort) || (isHue ? 'Điện Chính Hòa' : 'Điện Thiên An');
        const dowPal = (dynObj && dynObj.dowagerPalace) || 'Cung Diên Thọ';
        return {
          vn: true, key: vnKey,
          palaceName: palace,
          empressPalace: isHue ? 'Cung Khôn Thái' : 'Chính Cung Hoàng Hậu',
          dowagerPalace: dowPal,
          capitalName: cap,
          capitalShort: capShort,
          buddhaHallName: isHue || isLe ? 'Điện Phụng Tiên • Ngự Tự' : 'Ngự Tự Diên Hựu',
          buddhaBanner: isHue || isLe ? 'ĐIỆN PHỤNG TIÊN' : 'NGỰ TỰ DIÊN HỰU',
          prisonTitle: 'Hình Bộ Đại Lao & Nội Đình Ngục',
          prisonShort: 'Hình Bộ Đại Lao',
          prisonHarem: 'Nội Đình Ngục',
          prisonGate: 'HÌNH BỘ • ĐẠI LAO',
          execGate: 'Pháp Trường Nam Giao',
          spyAgency: 'Ty Mật Sát Nội Đình',
          officeName: 'Nội Thị Ty',
          officeShort: 'Nội Thị Ty',
          bannerTab: '🚩 Thế Gia',
          bannerTitle: 'TỘC TỊCH THẾ GIA • TÔN PHONG HOÀNG TỘC',
          bannerElevateLabel: 'Hạ Chỉ Tôn Phong Thế Gia',
          upperBannerLabel: 'Thượng Phẩm Thế Gia',
          summerTab: '🏕️ Hành Cung',
          summerTitle: 'BẢN ĐỒ HÀNH CUNG NON THIÊNG & BÃI SĂN LAM SƠN',
          summerSpots: [
            { id: 'chengde_main', x: 310, y: 270, icon: '🏯', name: 'Hành Cung Non Thiêng', sub: 'Chính Điện Ngự Giá', bonus: 'Uy vọng & Sủng ái' },
            { id: 'yanyu_lou',    x: 610, y: 235, icon: '🌸', name: 'Thủy Tạ Hồ Sen',       sub: 'Du thuyền thưởng hoa', bonus: 'Sủng ái & Hòa khí' },
            { id: 'jinshan',      x: 895, y: 280, icon: '⛰️', name: 'Đỉnh Bạch Mã',         sub: 'Ngắm mây non nước', bonus: 'Thánh tâm & Phúc khí' },
            { id: 'mulan_camp',   x: 455, y: 505, icon: '🏹', name: 'Bãi Săn Lam Sơn',      sub: 'Thu điền duyệt võ', bonus: 'Quân sự & Kỵ xạ' },
            { id: 'hot_spring',   x: 825, y: 515, icon: '♨️', name: 'Suối Khoáng Hành Cung',sub: 'Dưỡng nhan tĩnh tâm', bonus: 'Sức khỏe & Nhan sắc' }
          ],
          weddingTitle: 'Đại Hôn Chính Cung',
          weddingGate: isHue ? 'Ngọ Môn Phú Xuân' : 'Đoan Môn Hoàng Thành',
          schoolTitle: 'Quốc Tử Giám • Thượng Thư Đường',
          autumnTitle: 'Thu Điền Lam Sơn & Yến Trung Thu',
          winterTitle: 'Gia Yến Trừ Tịch Hoàng Thành',
          summerSeasonTitle: 'Hành Cung Nghỉ Mát Non Thiêng',
          petNames: ['Mèo Ngọc Hoàng Cung', 'Chó Xoáy Ngự Uyển', 'Vẹt Xanh Biết Nói', 'Bạch Lộc Ngự Uyển'],
          grandProjects: [
            { id: 'canal',   icon: '🌊', name: 'Đại Đê Hồng Hà',     x: 295, y: 485, steps: 5, costPerStep: 110, buffText: '+65💰/năm vĩnh viễn' },
            { id: 'wall',    icon: '🧱', name: 'Lũy Thầy Biên Ải',   x: 335, y: 185, steps: 5, costPerStep: 120, buffText: '+4⚔️/năm & vững biên ải' },
            { id: 'library', icon: '📚', name: 'Quốc Sử Quán',       x: 865, y: 215, steps: 4, costPerStep: 95,  buffText: '+6👑/năm & thêm hiền tài' },
            { id: 'garden',  icon: '🏯', name: 'Ngự Uyển Thiên Hạ',  x: 885, y: 490, steps: 5, costPerStep: 115, buffText: '+3 Sủng lục cung & -6 Sóng ngầm' }
          ],
          memorialRegions: ['Sơn Nam', 'Kinh Bắc', 'Tây Bắc', 'Kinh Kỳ', 'Thanh Nghệ', 'Thuận Quảng']
        };
      }

      const isQing = tqKey === 'qing';
      const capMap = {
        qing: ['Kinh Đô Tử Cấm Thành', 'TỬ CẤM THÀNH', 'Dưỡng Tâm Điện', 'Khôn Ninh Cung', 'Đại Thanh Môn'],
        ming: ['Kinh Đô Tử Cấm Thành', 'TỬ CẤM THÀNH', 'Phụng Thiên Điện', 'Khôn Ninh Cung', 'Đại Minh Môn'],
        qin:  ['Kinh Đô Hàm Dương',    'HÀM DƯƠNG',     'Hàm Dương Cung',   'Chính Cung',     'Hàm Dương Môn'],
        han:  ['Kinh Đô Trường An',    'TRƯỜNG AN',     'Vị Ương Cung',     'Tiêu Phòng Điện','Chính Dương Môn'],
        tang: ['Kinh Đô Trường An',    'TRƯỜNG AN',     'Đại Minh Cung',    'Lập Chính Điện', 'Đan Phượng Môn'],
        song: ['Kinh Đô Biện Kinh',    'BIỆN KINH',     'Đại Khánh Điện',   'Phúc Ninh Điện', 'Tuyên Đức Môn']
      };
      const cm = capMap[tqKey] || capMap.qing;
      return {
        vn: false, key: tqKey,
        palaceName: isQing ? 'Dưỡng Tâm Điện' : ((dynObj && dynObj.palaceShort) || cm[2]),
        empressPalace: cm[3],
        dowagerPalace: (dynObj && dynObj.dowagerPalace) || 'Từ Ninh Cung',
        capitalName: cm[0],
        capitalShort: cm[1],
        buddhaHallName: isQing ? 'Từ Ninh Phật Đường' : 'Hoàng Gia Phật Đường',
        buddhaBanner: isQing ? 'TỪ NINH PHẬT ĐƯỜNG' : 'HOÀNG GIA PHẬT ĐƯỜNG',
        prisonTitle: isQing ? 'Thận Hình Ty & Thiên Lao Đại Ngục' : 'Đại Lý Tự & Thiên Lao Đại Ngục',
        prisonShort: isQing ? 'Thiên Lao' : 'Đại Lý Tự',
        prisonHarem: isQing ? 'Thận Hình Ty' : 'Nội Đình Ngục',
        prisonGate: isQing ? '慎刑司 • THẬN HÌNH TY' : '大理寺 • ĐẠI LÝ TỰ',
        execGate: isQing ? 'Pháp Trường Ngọ Môn' : `Pháp Trường ${cm[4]}`,
        spyAgency: (tqKey === 'ming' || isQing) ? 'Cẩm Y Vệ' : 'Ty Mật Vụ Nội Đình',
        officeName: isQing ? 'Kính Sự Phòng' : 'Nội Thị Tỉnh',
        officeShort: isQing ? 'Kính Sự Phòng' : 'Nội Thị Tỉnh',
        bannerTab: isQing ? '🚩 Đài Kỳ' : '🚩 Tộc Tịch',
        bannerTitle: isQing ? 'BÁT KỲ CỜ HIỆU • ĐÀI KỲ THƯỢNG TAM KỲ' : 'TỘC TỊCH NGOẠI THÍCH • TÔN PHONG THẾ GIA',
        bannerElevateLabel: isQing ? 'Hạ Chỉ Đài Kỳ' : 'Hạ Chỉ Tôn Phong Thế Gia',
        upperBannerLabel: isQing ? 'Thượng Tam Kỳ' : 'Thượng Phẩm Thế Gia',
        summerTab: isQing ? '🏕️ Thừa Đức' : '🏕️ Ly Cung',
        summerTitle: isQing ? 'BẢN ĐỒ TỴ THỬ SƠN TRANG & BÃI SĂN MỘC LAN' : 'BẢN ĐỒ HÀNH CUNG LY SƠN & BÃI SĂN THƯỢNG LÂM',
        summerSpots: isQing ? [
          { id: 'chengde_main', x: 310, y: 270, icon: '🏯', name: 'Chính Cung Thừa Đức', sub: 'Đạm Bạc Kính Thành Điện', bonus: 'Uy vọng & Sủng ái' },
          { id: 'yanyu_lou',    x: 610, y: 235, icon: '🌸', name: 'Yên Vũ Lâu Hồ Sen',    sub: 'Du thuyền thưởng hoa',    bonus: 'Sủng ái & Hòa khí' },
          { id: 'jinshan',      x: 895, y: 280, icon: '⛰️', name: 'Kim Sơn Thượng Đỉnh',  sub: 'Ngắm mây non Thừa Đức',   bonus: 'Thánh tâm & Phúc khí' },
          { id: 'mulan_camp',   x: 455, y: 505, icon: '🏹', name: 'Bãi Săn Mộc Lan',      sub: 'Thu điền duyệt võ',       bonus: 'Quân sự & Kỵ xạ' },
          { id: 'hot_spring',   x: 825, y: 515, icon: '♨️', name: 'Suối Khoáng Hành Cung', sub: 'Dưỡng nhan tĩnh tâm',    bonus: 'Sức khỏe & Nhan sắc' }
        ] : [
          { id: 'chengde_main', x: 310, y: 270, icon: '🏯', name: 'Chính Cung Ly Sơn',    sub: 'Hành Cung Ngự Giá',       bonus: 'Uy vọng & Sủng ái' },
          { id: 'yanyu_lou',    x: 610, y: 235, icon: '🌸', name: 'Thủy Tạ Hồ Sen',       sub: 'Du thuyền thưởng hoa',    bonus: 'Sủng ái & Hòa khí' },
          { id: 'jinshan',      x: 895, y: 280, icon: '⛰️', name: 'Thượng Đỉnh Vân Sơn',  sub: 'Ngắm mây thưởng trà',     bonus: 'Thánh tâm & Phúc khí' },
          { id: 'mulan_camp',   x: 455, y: 505, icon: '🏹', name: 'Bãi Săn Thượng Lâm',   sub: 'Thu điền duyệt võ',       bonus: 'Quân sự & Kỵ xạ' },
          { id: 'hot_spring',   x: 825, y: 515, icon: '♨️', name: 'Suối Khoáng Hoa Thanh',sub: 'Dưỡng nhan tĩnh tâm',     bonus: 'Sức khỏe & Nhan sắc' }
        ],
        weddingTitle: `Đại Hôn ${cm[3]}`,
        weddingGate: cm[4],
        schoolTitle: 'Thượng Thư Phòng',
        autumnTitle: isQing ? 'Thu Săn Mộc Lan & Yến Trung Thu' : 'Thu Điền Thượng Lâm & Yến Trung Thu',
        winterTitle: `Gia Yến Trừ Tịch ${cm[1]}`,
        summerSeasonTitle: isQing ? 'Hành Cung Tránh Nóng Tỵ Thử' : 'Hành Cung Tránh Nóng Ly Sơn',
        petNames: isQing
          ? ['Mèo Trắng Từ Ninh', 'Chó Ngự Bắc Kinh', 'Vẹt Xanh Biết Nói', 'Bạch Lộc Ngự Uyển']
          : ['Mèo Ngọc Hoàng Cung', 'Chó Ngự Kinh Đô', 'Vẹt Xanh Biết Nói', 'Bạch Lộc Ngự Uyển'],
        grandProjects: isQing ? [
          { id: 'canal',   icon: '🌊', name: 'Kênh Vận Hà',    x: 295, y: 485, steps: 5, costPerStep: 110, buffText: '+65💰/năm vĩnh viễn' },
          { id: 'wall',    icon: '🧱', name: 'Trường Thành',   x: 335, y: 185, steps: 5, costPerStep: 120, buffText: '+4⚔️/năm & vững biên ải' },
          { id: 'library', icon: '📚', name: 'Tứ Khố Toàn Thư',x: 865, y: 215, steps: 4, costPerStep: 95,  buffText: '+6👑/năm & thêm hiền tài' },
          { id: 'garden',  icon: '🏯', name: 'Viên Minh Viên', x: 885, y: 490, steps: 5, costPerStep: 115, buffText: '+3 Sủng lục cung & -6 Sóng ngầm' }
        ] : [
          { id: 'canal',   icon: '🌊', name: 'Đại Vận Hà',     x: 295, y: 485, steps: 5, costPerStep: 110, buffText: '+65💰/năm vĩnh viễn' },
          { id: 'wall',    icon: '🧱', name: 'Trường Thành',   x: 335, y: 185, steps: 5, costPerStep: 120, buffText: '+4⚔️/năm & vững biên ải' },
          { id: 'library', icon: '📚', name: 'Ngự Thư Đại Điển',x: 865, y: 215, steps: 4, costPerStep: 95, buffText: '+6👑/năm & thêm hiền tài' },
          { id: 'garden',  icon: '🏯', name: 'Thượng Lâm Uyển',x: 885, y: 490, steps: 5, costPerStep: 115, buffText: '+3 Sủng lục cung & -6 Sóng ngầm' }
        ],
        memorialRegions: ['Hà Đạo', 'Giang Nam', 'Tây Bắc', 'Kinh Kỳ', 'Lưỡng Hoài', 'Sơn Đông']
      };
    }

    function getTourRoadRoute(spotId) {
      const routes = {
        tour_market:  [{ x: 140, y: 86 }, { x: 300, y: 235 }],
        tour_tea:     [{ x: 140, y: 86 }, { x: 300, y: 235 }, { x: 615, y: 175 }],
        tour_pier:    [{ x: 140, y: 86 }, { x: 300, y: 235 }, { x: 615, y: 175 }, { x: 925, y: 265 }],
        tour_yamen:   [{ x: 140, y: 86 }, { x: 300, y: 235 }, { x: 462, y: 380 }, { x: 270, y: 515 }],
        tour_temple:  [{ x: 140, y: 86 }, { x: 300, y: 235 }, { x: 462, y: 380 }, { x: 270, y: 515 }, { x: 635, y: 540 }],
        tour_village: [{ x: 140, y: 86 }, { x: 300, y: 235 }, { x: 615, y: 175 }, { x: 925, y: 265 }, { x: 932, y: 340 }, { x: 945, y: 505 }]
      };
      return routes[spotId] || routes.tour_market;
    }

    function buildSuccessionStageSvg(princes) {
      const top = (princes || []).slice(0, 4);
      const maxS = Math.max(100, ...(top.map(x => x.score) || [100]));
      if (!top.length) {
        return `<div class="rounded-xl border-2 border-[#C9A24B] overflow-hidden" style="background:linear-gradient(180deg,#4E0B0B 0%,#240505 100%);">
          <div class="px-3 py-5 text-center space-y-1">
            <div class="inline-block px-4 py-1 rounded-full bg-[#7F1D1D] border border-[#FACC15] font-royal text-xs font-extrabold text-[#FEF08A]">⚔️ CỤC DIỆN ĐOẠT ĐÍCH</div>
            <div class="text-xs text-[#FDE68A]/90 pt-1">Chưa có Hoàng tử đủ 12 tuổi tham gia tranh ngôi</div>
          </div>
        </div>`;
      }
      const cols = top.map((item, i) => {
        const pct = Math.max(24, Math.min(100, Math.round((item.score / maxS) * 100)));
        const isTop = i === 0 || item.p.isCrownPrince;
        const barCol = item.p.isCrownPrince ? 'linear-gradient(180deg,#FEF08A,#D97706)' : (i === 0 ? 'linear-gradient(180deg,#FCA5A5,#DC2626)' : 'linear-gradient(180deg,#FDE68A,#B45309)');
        return `
          <div class="flex flex-col items-center justify-end gap-1 min-w-0 flex-1">
            <div class="relative">
              ${isTop ? `<span class="absolute -top-2.5 left-1/2 -translate-x-1/2 text-xs z-10">${item.p.isCrownPrince ? '👑' : '🔥'}</span>` : ''}
              <div class="portrait-box ${item.p.isCrownPrince ? 'crown-prince-box' : ''} w-12 h-12 sm:w-14 sm:h-14 cursor-pointer shadow-md" data-hub-prof="${item.p.id}" style="border-width:2px;">${generatePortraitSVG(item.p)}</div>
            </div>
            <div class="px-1.5 py-0.5 rounded-full bg-black/55 border border-[#FACC15]/70 text-[10px] font-extrabold text-[#FEF08A]">${item.score}</div>
            <div class="w-10 sm:w-12 rounded-t-lg border border-[#FEF9C3]/80 shadow-inner" style="height:${Math.round(pct * 0.56)}px;background:${barCol};"></div>
            <div class="text-[10px] font-extrabold text-[#FFF7DF] truncate max-w-[84px]">${escapeCloudHtml(item.p.given || item.p.name)}</div>
          </div>
        `;
      }).join('');
      return `
        <div class="relative rounded-xl border-2 border-[#C9A24B] overflow-hidden px-3 pt-2.5 pb-2" style="background:radial-gradient(circle at 50% 15%, #7F1D1D 0%, #3A0808 62%, #1E0404 100%);">
          <div class="text-center mb-2">
            <span class="inline-block px-3.5 py-0.5 rounded-full bg-[#5C0E0E] border border-[#FACC15] font-royal text-[11px] font-extrabold text-[#FEF08A] tracking-wider">⚔️ CỤC DIỆN CỬU LONG ĐOẠT ĐÍCH</span>
          </div>
          <div class="flex items-end justify-center gap-2 sm:gap-4 border-b border-[#C9A24B]/60 pb-1.5 min-h-[138px]">
            ${cols}
          </div>
        </div>
      `;
    }

    function getTourMapSpots() {
      const vn = isVN();
      const lore = getDynastyLore();
      return [
        { id: 'tour_market',  icon: '🏮', name: vn ? `Chợ Đêm ${lore.capitalShort === 'PHÚ XUÂN' ? 'Phú Xuân' : 'Thăng Long'}` : 'Chợ Đêm Kinh Kỳ', shortTag: '🌸 Kỳ ngộ Mỹ Nhân', x: 300, y: 235, desc: '🌸 Kỳ ngộ mỹ nhân dân gian hoặc dò tin phố thị' },
        { id: 'tour_tea',     icon: '🍵', name: vn ? 'Trà Quán Hồ Sen'     : 'Trà Quán Văn Nhân',  shortTag: '👑 +8 Uy • +5 Dân', x: 615, y: 175, desc: '🍵 Gặp danh sĩ hiến kế trị quốc (+8👑, +5🙏)' },
        { id: 'tour_pier',    icon: '⛵', name: vn ? 'Bến Thuyền Cửa Sông' : 'Bến Thuyền Thủy Trấn',shortTag: '💰 +75 • 🌸 Giai nhân', x: 925, y: 265, desc: '⛵ Thị sát thương thuyền (+75💰) hoặc kỳ ngộ giai nhân' },
        { id: 'tour_yamen',   icon: '🏛️', name: vn ? 'Phủ Đường Trấn Thủ'  : 'Phủ Đường Châu Phủ', shortTag: '💰 +115 • +8 Dân',  x: 270, y: 515, desc: '⚖️ Bắt quan tham ăn chặn thuế (+115💰, +8🙏)' },
        { id: 'tour_temple',  icon: '⛩️', name: vn ? 'Chùa Cổ Non Thiêng'  : 'Cổ Tự Ngoại Thành',  shortTag: '✨ +15 Phúc • +4❤️',x: 635, y: 540, desc: '⛩️ Dâng hương cổ tự (+15 Phúc khí, +4 Khí huyết)' },
        { id: 'tour_village', icon: '🌾', name: vn ? 'Làng Quê Đồng Bằng'  : 'Thôn Làng Nông Gia', shortTag: '🙏 +10 Dân • +5⚔️', x: 945, y: 505, desc: '🌾 An dân khuyến nông (+10🙏, +5⚔️)' }
      ];
    }

    function buildTourMapSvg() {
      const lore = getDynastyLore();
      const pine = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
        <ellipse cx="3" cy="12" rx="11" ry="4" fill="#1E3A1E" opacity="0.25"/>
        <rect x="-2.4" y="2" width="4.8" height="10" rx="1" fill="#5C3A21"/>
        <polygon points="0,-26 -13,-6 13,-6" fill="#1B5E3A"/>
        <polygon points="0,-17 -16,2 16,2" fill="#237A4B"/>
        <polygon points="0,-8 -18,8 18,8" fill="#14492C"/>
        <polygon points="0,-26 0,-6 13,-6" fill="#34A867" opacity="0.45"/>
      </g>`;
      const blossom = (x, y, s = 1, c1 = '#F472B6', c2 = '#FBCFE8') => `<g transform="translate(${x},${y}) scale(${s})">
        <ellipse cx="2" cy="13" rx="13" ry="4.5" fill="#365314" opacity="0.22"/>
        <path d="M-2,12 Q-1,2 -6,-5 M2,12 Q2,3 7,-4" stroke="#6B3E26" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <circle cx="-9" cy="-8" r="10.5" fill="${c1}"/><circle cx="9" cy="-7" r="10" fill="${c1}"/>
        <circle cx="0" cy="-15" r="11.5" fill="${c2}"/><circle cx="-3" cy="-5" r="7" fill="#FDF2F8" opacity="0.82"/>
        <circle cx="6" cy="-12" r="5" fill="#F9A8D4"/>
      </g>`;
      const willow = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
        <ellipse cx="0" cy="15" rx="15" ry="4.5" fill="#14532D" opacity="0.22"/>
        <path d="M-2,15 Q-1,0 1,-11" stroke="#5C3A21" stroke-width="3.8" fill="none" stroke-linecap="round"/>
        <ellipse cx="0" cy="-12" rx="19" ry="11.5" fill="#4ADE80" opacity="0.92"/>
        <path d="M-15,-8 Q-18,5 -14,14 M-8,-8 Q-10,7 -7,16 M0,-7 Q0,8 1,17 M8,-8 Q10,7 7,16 M15,-8 Q18,5 14,14" stroke="#15803D" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      </g>`;
      const maple = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
        <ellipse cx="2" cy="12" rx="12" ry="4" fill="#451A03" opacity="0.24"/>
        <rect x="-2.2" y="1" width="4.4" height="11" fill="#5C3A21"/>
        <circle cx="-8" cy="-6" r="9.5" fill="#DC2626"/><circle cx="8" cy="-5" r="9.5" fill="#EA580C"/>
        <circle cx="0" cy="-14" r="11" fill="#F97316"/><circle cx="3" cy="-9" r="5.5" fill="#FACC15" opacity="0.88"/>
      </g>`;
      const house = (x, y, w = 48, h = 26, roof = '#8B1E1E', wall = '#FFF8EB', lantern = false) => `<g transform="translate(${x},${y})">
        <ellipse cx="3" cy="${h + 3}" rx="${w * 0.64}" ry="6.5" fill="#292524" opacity="0.24"/>
        <rect x="${-w/2}" y="0" width="${w}" height="${h}" rx="2" fill="${wall}" stroke="#8C6B48" stroke-width="1.5"/>
        <rect x="${-w/2 + 5}" y="6" width="9" height="9" rx="1" fill="#FEF08A" stroke="#92400E" stroke-width="1"/>
        <rect x="${w/2 - 14}" y="6" width="9" height="9" rx="1" fill="#FEF08A" stroke="#92400E" stroke-width="1"/>
        <rect x="-6" y="${h - 14}" width="12" height="14" rx="1" fill="#7C2D12"/>
        <path d="M${-w/2 - 11},3 Q0,-22 ${w/2 + 11},3 L${w/2 + 6},6 L${-w/2 - 6},6 Z" fill="${roof}" stroke="#F5D67F" stroke-width="1.7"/>
        <line x1="${-w/2 - 5}" y1="-3" x2="${w/2 + 5}" y2="-3" stroke="#FEF08A" stroke-width="1" opacity="0.55"/>
        ${lantern ? `<circle cx="${-w/2 - 4}" cy="10" r="8" fill="#F97316" opacity="0.22"/><circle cx="${-w/2 - 4}" cy="10" r="3.6" fill="#EF4444" stroke="#FEF08A" stroke-width="1"/><circle cx="${w/2 + 4}" cy="10" r="8" fill="#F97316" opacity="0.22"/><circle cx="${w/2 + 4}" cy="10" r="3.6" fill="#EF4444" stroke="#FEF08A" stroke-width="1"/>` : ''}
      </g>`;
      const boat = (x, y, s = 1, sail = true) => `<g transform="translate(${x},${y}) scale(${s})"><g class="tour-boat-bob">
        <ellipse cx="0" cy="14" rx="30" ry="6.5" fill="#0369A1" opacity="0.34"/>
        <path d="M-30,4 Q0,17 30,4 L22,15 L-22,15 Z" fill="#7C2D12" stroke="#D97706" stroke-width="1.5"/>
        <rect x="-13" y="-4" width="26" height="9" rx="2" fill="#991B1B" stroke="#FEF08A" stroke-width="1.1"/>
        ${sail ? `<line x1="0" y1="-38" x2="0" y2="5" stroke="#5C3A21" stroke-width="2.2"/><path d="M1,-36 Q24,-20 19,2 L1,3 Z" fill="#FFFDF5" stroke="#C9A24B" stroke-width="1.3"/><path d="M-1,-28 Q-17,-16 -14,2 L-1,3 Z" fill="#FEF3C7" stroke="#C9A24B" stroke-width="1.1"/>` : `<circle cx="-17" cy="1" r="3.5" fill="#EF4444" stroke="#FEF08A" stroke-width="0.9"/><circle cx="17" cy="1" r="3.5" fill="#EF4444" stroke="#FEF08A" stroke-width="0.9"/>`}
      </g></g>`;
      const flowerPatch = (x, y) => `<g transform="translate(${x},${y})">
        <circle cx="-8" cy="2" r="2.8" fill="#F472B6"/><circle cx="0" cy="-3" r="3" fill="#FACC15"/>
        <circle cx="8" cy="1" r="2.6" fill="#FB7185"/><circle cx="3" cy="6" r="2.4" fill="#FFFDF5"/>
        <circle cx="-4" cy="-5" r="2.4" fill="#C084FC"/>
      </g>`;
      const cloud = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})" opacity="0.65"><g class="emp-cloud">
        <ellipse cx="0" cy="0" rx="38" ry="12" fill="#FFFDF8"/>
        <ellipse cx="-18" cy="-5" rx="20" ry="9.5" fill="#FFFDF8"/>
        <ellipse cx="17" cy="-4" rx="22" ry="9" fill="#FFFDF8"/>
      </g></g>`;

      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 700" width="1200" height="700" style="position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;">
        <defs>
          <linearGradient id="tmMeadow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#D4ECAA"/><stop offset="48%" stop-color="#ACD87E"/><stop offset="100%" stop-color="#84BC5D"/>
          </linearGradient>
          <linearGradient id="tmRiverGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#38BDF8"/><stop offset="50%" stop-color="#0EA5E9"/><stop offset="100%" stop-color="#0369A1"/>
          </linearGradient>
          <radialGradient id="tmLake" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#7DD3FC"/><stop offset="70%" stop-color="#0EA5E9"/><stop offset="100%" stop-color="#0284C7"/>
          </radialGradient>
        </defs>

        <rect width="1200" height="700" fill="url(#tmMeadow)"/>
        <ellipse cx="190" cy="120" rx="230" ry="98" fill="#9ED16F" opacity="0.62"/>
        <ellipse cx="640" cy="590" rx="220" ry="112" fill="#78B051" opacity="0.68"/>
        <ellipse cx="1010" cy="145" rx="230" ry="98" fill="#93C767" opacity="0.62"/>
        <ellipse cx="260" cy="560" rx="215" ry="98" fill="#B8DC88" opacity="0.58"/>

        <!-- Sơn thủy chân trời đa tầng -->
        <g>
          <path d="M0,122 Q130,26 270,108 Q410,14 555,96 Q705,18 865,104 Q1025,20 1200,98 L1200,0 L0,0 Z" fill="#466D63" opacity="0.38"/>
          <path d="M0,136 Q115,64 240,124 Q370,50 515,118 Q685,48 845,124 Q1015,58 1200,118 L1200,0 L0,0 Z" fill="#639652" opacity="0.46"/>
        </g>

        <!-- Hoàng Thành tường son mái vàng (đồng bộ triều đại) -->
        <g transform="translate(22,14)">
          <rect x="-4" y="54" width="234" height="22" rx="4" fill="#78350F" opacity="0.32"/>
          <rect x="0" y="24" width="226" height="46" rx="4" fill="#991B1B" stroke="#FACC15" stroke-width="2.2"/>
          <path d="M-10,27 Q113,-8 236,27 Z" fill="#D97706" stroke="#FEF08A" stroke-width="2.2"/>
          <path d="M18,12 Q113,-18 208,12 Z" fill="#EAB308" stroke="#FEF9C3" stroke-width="1.6"/>
          <rect x="92" y="40" width="42" height="30" rx="18" fill="#2A0505" stroke="#FEF08A" stroke-width="1.6"/>
          <line x1="18" y1="24" x2="18" y2="-6" stroke="#FEF08A" stroke-width="2"/><polygon class="tour-lantern-sway" points="18,-6 40,0 18,7" fill="#DC2626" stroke="#FACC15" stroke-width="1"/>
          <line x1="208" y1="24" x2="208" y2="-6" stroke="#FEF08A" stroke-width="2"/><polygon class="tour-lantern-sway" points="208,-6 230,0 208,7" fill="#DC2626" stroke="#FACC15" stroke-width="1"/>
          <text x="113" y="20" text-anchor="middle" font-family="Georgia,serif" font-size="10.5" font-weight="800" fill="#FEF9C3">🏯 ${escapeCloudHtml(lore.capitalShort)}</text>
        </g>

        <!-- Hồ Sen & Cầu cong ven Trà Quán -->
        <ellipse cx="620" cy="185" rx="154" ry="80" fill="#E6D5A7" opacity="0.75"/>
        <ellipse cx="620" cy="185" rx="142" ry="69" fill="url(#tmLake)" stroke="#BAE6FD" stroke-width="2.8"/>
        <path d="M510,188 Q550,180 588,188 M650,206 Q690,198 730,206" fill="none" stroke="#E0F2FE" stroke-width="2" opacity="0.6"/>
        <circle cx="534" cy="174" r="12" fill="#16A34A"/><circle cx="537" cy="171" r="5" fill="#F472B6"/>
        <circle cx="558" cy="214" r="10" fill="#15803D"/><circle cx="560" cy="211" r="4.5" fill="#FB7185"/>
        <circle cx="702" cy="166" r="11" fill="#16A34A"/><circle cx="704" cy="163" r="4.5" fill="#F472B6"/>
        <circle cx="686" cy="216" r="11.5" fill="#22C55E"/><circle cx="689" cy="213" r="4.8" fill="#F9A8D4"/>

        <!-- Cánh đồng lúa chín bậc thang -->
        <g transform="translate(800,414)">
          <rect x="0" y="0" width="360" height="242" rx="28" fill="#EAB308" opacity="0.35" stroke="#A16207" stroke-width="2.2"/>
          <rect x="14" y="14" width="156" height="96" rx="10" fill="#FDE047" stroke="#CA8A04" stroke-width="1.8"/>
          <rect x="184" y="14" width="160" height="96" rx="10" fill="#BEF264" stroke="#65A30D" stroke-width="1.8"/>
          <rect x="14" y="124" width="156" height="100" rx="10" fill="#A3E635" stroke="#4D7C0F" stroke-width="1.8"/>
          <rect x="184" y="124" width="160" height="100" rx="10" fill="#FACC15" stroke="#B45309" stroke-width="1.8"/>
          <path d="M26,42 L158,42 M26,74 L158,74 M196,42 L332,42 M196,74 L332,74 M26,156 L158,156 M26,188 L158,188 M196,156 L332,156 M196,188 L332,188" stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="10 8" opacity="0.58"/>
        </g>

        <!-- Đồi Chùa Cổ Non Thiêng & bậc đá -->
        <ellipse cx="635" cy="544" rx="146" ry="86" fill="#548B3A" stroke="#3F6212" stroke-width="2.2" opacity="0.92"/>
        <ellipse cx="635" cy="532" rx="108" ry="59" fill="#70AE4E" opacity="0.92"/>
        <g stroke="#E7DFD1" stroke-width="24" opacity="0.88"><line x1="635" y1="628" x2="635" y2="552"/></g>
        <g stroke="#92400E" stroke-width="1.6">
          <line x1="623" y1="616" x2="647" y2="616"/><line x1="623" y1="603" x2="647" y2="603"/><line x1="623" y1="590" x2="647" y2="590"/><line x1="623" y1="577" x2="647" y2="577"/>
        </g>

        <!-- Dòng sông uốn lượn bờ cát vàng & sóng trắng -->
        <path d="M-20,382 C200,320 385,432 605,362 C825,292 985,392 1220,325" fill="none" stroke="#E7D4A6" stroke-width="72" stroke-linecap="round"/>
        <path d="M-20,382 C200,320 385,432 605,362 C825,292 985,392 1220,325" fill="none" stroke="#7DD3FC" stroke-width="52" stroke-linecap="round"/>
        <path d="M-20,382 C200,320 385,432 605,362 C825,292 985,392 1220,325" fill="none" stroke="url(#tmRiverGrad)" stroke-width="40" stroke-linecap="round"/>
        <path d="M10,378 C205,318 390,428 605,358 C825,288 985,388 1195,323" fill="none" stroke="#E0F2FE" stroke-width="3.2" stroke-dasharray="16 18" opacity="0.85"/>

        <!-- Đường lát đá cổ -->
        <g fill="none" stroke-linecap="round">
          <path d="M140,86 L300,235 L615,175 L925,265" stroke="#8C6B42" stroke-width="18"/>
          <path d="M140,86 L300,235 L615,175 L925,265" stroke="#F4E7CA" stroke-width="11"/>
          <path d="M300,235 L462,380 L270,515 L635,540 L945,505 L925,265" stroke="#8C6B42" stroke-width="18"/>
          <path d="M300,235 L462,380 L270,515 L635,540 L945,505 L925,265" stroke="#F4E7CA" stroke-width="11"/>
        </g>

        <!-- 2 Cầu đá lan can son vàng -->
        <g transform="translate(462,380) rotate(-9)">
          <rect x="-28" y="-28" width="56" height="56" rx="6" fill="#EDE0C7" stroke="#78350F" stroke-width="2.4"/>
          <rect x="-28" y="-29" width="56" height="7" rx="2" fill="#991B1B" stroke="#FACC15" stroke-width="1.1"/>
          <rect x="-28" y="22" width="56" height="7" rx="2" fill="#991B1B" stroke="#FACC15" stroke-width="1.1"/>
          <circle cx="-19" cy="-25.5" r="2.8" fill="#FEF08A"/><circle cx="19" cy="-25.5" r="2.8" fill="#FEF08A"/>
          <circle cx="-19" cy="25.5" r="2.8" fill="#FEF08A"/><circle cx="19" cy="25.5" r="2.8" fill="#FEF08A"/>
        </g>
        <g transform="translate(932,340) rotate(-8)">
          <rect x="-26" y="-27" width="52" height="54" rx="6" fill="#EDE0C7" stroke="#78350F" stroke-width="2.4"/>
          <rect x="-26" y="-28" width="52" height="7" rx="2" fill="#991B1B" stroke="#FACC15" stroke-width="1.1"/>
          <rect x="-26" y="21" width="52" height="7" rx="2" fill="#991B1B" stroke="#FACC15" stroke-width="1.1"/>
        </g>

        ${boat(175, 354, 0.92, false)}${boat(695, 336, 1.02, false)}${boat(825, 326, 1.18, true)}${boat(1065, 338, 1.08, true)}

        <!-- Chợ Đêm đèn lồng -->
        ${house(210, 206, 52, 27, '#B91C1C', '#FFF7ED', true)}${house(278, 158, 56, 27, '#D97706', '#FEF3C7', true)}
        ${house(382, 204, 50, 26, '#9F1239', '#FFF1F2', true)}${house(230, 272, 44, 23, '#B45309', '#FFFBEB', true)}
        <path d="M222,212 Q298,238 376,210" fill="none" stroke="#991B1B" stroke-width="1.6"/>
        <circle cx="255" cy="222" r="4.5" fill="#EF4444" stroke="#FEF08A" stroke-width="1.1"/>
        <circle cx="298" cy="228" r="5" fill="#F97316" stroke="#FEF08A" stroke-width="1.1"/>
        <circle cx="342" cy="220" r="4.5" fill="#EF4444" stroke="#FEF08A" stroke-width="1.1"/>

        <!-- Đình Trà Quán 2 tầng -->
        <g transform="translate(615,124)">
          <rect x="-24" y="-4" width="48" height="24" fill="#FFFBEB" stroke="#92400E" stroke-width="1.6"/>
          <polygon points="-38,-2 0,-24 38,-2" fill="#0F766E" stroke="#FDE047" stroke-width="1.8"/>
          <polygon points="-26,-20 0,-38 26,-20" fill="#0D9488" stroke="#FEF08A" stroke-width="1.6"/>
        </g>

        <!-- Bến Thuyền & Kho Thương Hội -->
        <rect x="872" y="294" width="102" height="15" rx="3" fill="#92400E" stroke="#FDE68A" stroke-width="1.4"/>
        ${house(864, 222, 54, 27, '#1E40AF', '#EFF6FF', false)}${house(992, 230, 50, 26, '#0F766E', '#F0FDFA', false)}

        <!-- Phủ Đường -->
        ${house(270, 440, 70, 32, '#334155', '#F8FAFC', true)}${house(176, 492, 48, 25, '#475569', '#FFFDF8', false)}
        ${house(354, 520, 46, 24, '#64748B', '#FFF8EB', false)}${house(196, 560, 44, 23, '#78350F', '#FEF3C7', false)}

        <!-- Bảo Tháp Chùa Cổ 3 tầng + khói hương -->
        <g transform="translate(712,492)">
          <path class="bh-smoke" d="M0,-50 Q-6,-68 4,-84" fill="none" stroke="#FFFDF5" stroke-width="2.4" opacity="0.65"/>
          <rect x="-19" y="4" width="38" height="19" fill="#FFF8EB" stroke="#92400E" stroke-width="1.5"/>
          <polygon points="-30,6 0,-12 30,6" fill="#B45309" stroke="#FEF08A" stroke-width="1.6"/>
          <rect x="-14" y="-23" width="28" height="15" fill="#FFF8EB" stroke="#92400E" stroke-width="1.4"/>
          <polygon points="-24,-21 0,-36 24,-21" fill="#D97706" stroke="#FEF08A" stroke-width="1.6"/>
          <polygon points="-15,-36 0,-52 15,-36" fill="#F59E0B" stroke="#FEF9C3" stroke-width="1.5"/>
        </g>

        <!-- Làng Nông Gia -->
        ${house(860, 466, 44, 23, '#A16207', '#FEF9C3', false)}${house(1040, 474, 46, 23, '#92400E', '#FFFBEB', false)}${house(1024, 562, 42, 22, '#78350F', '#FFF8EB', false)}

        <!-- Rừng cây đa sắc & thảm hoa -->
        ${willow(365, 342, 1.08)}${willow(535, 348, 1.05)}${willow(745, 306, 1.08)}${willow(1005, 378, 1.05)}
        ${blossom(128, 178, 1.15)}${blossom(460, 148, 1.18)}${blossom(752, 152, 1.14)}${blossom(1088, 185, 1.18)}
        ${blossom(882, 578, 1.08)}${blossom(1108, 568, 1.08)}
        ${maple(525, 515, 1.18)}${maple(745, 558, 1.15)}${maple(572, 608, 1.08)}
        ${pine(82, 265, 1.12)}${pine(115, 305, 0.98)}${pine(102, 495, 1.15)}${pine(128, 605, 1.08)}
        ${pine(422, 588, 1.08)}${pine(1132, 250, 1.12)}${pine(1140, 445, 1.04)}
        ${flowerPatch(398, 298)}${flowerPatch(530, 265)}${flowerPatch(785, 240)}${flowerPatch(415, 475)}${flowerPatch(785, 610)}${flowerPatch(145, 435)}
        ${cloud(390, 56, 1.08)}${cloud(885, 64, 1.12)}${cloud(1080, 96, 0.88)}
      </svg>`;
    }

    function getSeasonalMapWaypoints(seasonKey) {
      const lore = getDynastyLore();
      if (seasonKey === 'spring') {
        return [
          { id: 'sp_gate',   day: 1, icon: '🏯', name: 'Cung Khởi Giá',       x: 185, y: 520, desc: 'Xa giá khởi hành Xuân Du.' },
          { id: 'sp_bridge', day: 2, icon: '🌉', name: 'Cầu Cửu Khúc',        x: 475, y: 365, desc: 'Dạo bước cầu son ngắm sen & cá chép.' },
          { id: 'sp_pav',    day: 3, icon: '🌸', name: 'Đình Thưởng Hoa Đào', x: 790, y: 245, desc: 'Ngâm thơ thưởng trà dưới tán đào.' },
          { id: 'sp_feast',  day: 4, icon: '🥂', name: 'Ngự Uyển Xuân Yến',   x: 1015, y: 455, desc: 'Khai tiệc Xuân Yến rồi hồi cung.' }
        ];
      }
      if (seasonKey === 'summer') {
        return [
          { id: 'su_gate',  day: 1, icon: '🏯', name: 'Cổng Bắc Khởi Giá',   x: 175, y: 525, desc: 'Đoàn Ngự Giá rời kinh thành.' },
          { id: 'su_pier',  day: 2, icon: '⛵', name: 'Bến Thuyền Rồng',     x: 465, y: 405, desc: 'Du thuyền rồng lướt sóng hồ xanh.' },
          { id: 'su_lotus', day: 3, icon: '🪷', name: 'Hồ Sen Ngàn Đóa',     x: 760, y: 270, desc: 'Thưởng sen thanh mát, dễ sinh hỷ tín.' },
          { id: 'su_pal',   day: 4, icon: '🏔️', name: lore.vn ? 'Hành Cung Non Thiêng' : 'Hành Cung Tránh Nóng', x: 1015, y: 215, desc: 'Nghỉ mát tại Hành Cung trên núi.' }
        ];
      }
      if (seasonKey === 'autumn') {
        return [
          { id: 'au_camp',  day: 1, icon: '⛺', name: 'Ngự Doanh Hoàng Kim', x: 185, y: 515, desc: 'Dựng trướng vàng, duyệt cấm quân.' },
          { id: 'au_maple', day: 2, icon: '🍁', name: 'Rừng Phong Đỏ',       x: 495, y: 360, desc: 'Phi ngựa xuyên rừng phong sắc thu.' },
          { id: 'au_hunt',  day: 3, icon: '🏹', name: 'Bãi Săn Bạch Lộc',    x: 805, y: 235, desc: 'Giương cung xạ tiễn (+Quân sự).' },
          { id: 'au_moon',  day: 4, icon: '🌕', name: 'Đàn Tế Nguyệt Thu',   x: 1015, y: 465, desc: 'Tế trăng Trung Thu rồi hồi cung.' }
        ];
      }
      return [
        { id: 'wi_gate',  day: 1, icon: '🏯', name: `${lore.capitalShort} Đèn Hoa`, x: 185, y: 520, desc: 'Đèn lồng đỏ thắp sáng lối ngự giá.' },
        { id: 'wi_plum',  day: 2, icon: '🌺', name: 'Vườn Hồng Mai Tuyết', x: 485, y: 365, desc: 'Thưởng mai nở giữa trời đông.' },
        { id: 'wi_hall',  day: 3, icon: '🏮', name: `${lore.palaceName} Đại Yến`, x: 795, y: 245, desc: 'Lục cung tụ hội khai tiệc Trừ Tịch.' },
        { id: 'wi_fire',  day: 4, icon: '🎆', name: 'Đài Pháo Hoa Đón Xuân', x: 1015, y: 465, desc: 'Ngắm pháo hoa rực sáng trời đêm.' }
      ];
    }

    function buildSeasonalMapSvg(seasonKey) {
      const lore = getDynastyLore();
      const wps = getSeasonalMapWaypoints(seasonKey);
      const pathD = `M${wps[0].x},${wps[0].y} Q${(wps[0].x+wps[1].x)/2},${wps[0].y-40} ${wps[1].x},${wps[1].y} T${wps[2].x},${wps[2].y} T${wps[3].x},${wps[3].y}`;

      const bgGrads = {
        spring: ['#E9F7CE', '#C2E694', '#8AC263', '#7DD3FC', '#0EA5E9', '🌸 BẢN ĐỒ XUÂN DU NGỰ HOA VIÊN'],
        summer: ['#C8F0D8', '#90D4AE', '#5BAE84', '#38BDF8', '#0284C7', `🪷 BẢN ĐỒ ${lore.summerSeasonTitle.toUpperCase()}`],
        autumn: ['#FDE6B6', '#F2BE6D', '#CE8E3E', '#60A5FA', '#2563EB', `🏹 BẢN ĐỒ ${lore.autumnTitle.toUpperCase()}`],
        winter: ['#E2E8F0', '#CBD5E1', '#94A3B8', '#93C5FD', '#3B82F6', `❄️ BẢN ĐỒ ${lore.winterTitle.toUpperCase()}`]
      };
      const [c1, c2, c3, w1, w2, title] = bgGrads[seasonKey] || bgGrads.spring;

      const pavilion = (x, y, roof = '#991B1B', trim = '#FACC15') => `<g transform="translate(${x},${y})">
        <ellipse cx="0" cy="28" rx="54" ry="14" fill="#000" opacity="0.22"/>
        <rect x="-42" y="20" width="84" height="9" rx="3" fill="#EDE0C7" stroke="#92400E" stroke-width="1.3"/>
        <rect x="-34" y="-8" width="68" height="29" rx="3" fill="#FFFDF5" stroke="#78350F" stroke-width="1.8"/>
        <line x1="-26" y1="-8" x2="-26" y2="21" stroke="#991B1B" stroke-width="3.5"/>
        <line x1="26" y1="-8" x2="26" y2="21" stroke="#991B1B" stroke-width="3.5"/>
        <rect x="-20" y="0" width="10" height="14" fill="#FEF08A" stroke="#92400E" stroke-width="1"/>
        <rect x="10" y="0" width="10" height="14" fill="#FEF08A" stroke="#92400E" stroke-width="1"/>
        <rect x="-6" y="4" width="12" height="17" fill="#7F1D1D"/>
        <path d="M-54,-4 Q0,-38 54,-4 L48,0 L-48,0 Z" fill="${roof}" stroke="${trim}" stroke-width="2.2"/>
        <path d="M-36,-22 Q0,-50 36,-22 L30,-19 L-30,-19 Z" fill="${roof}" stroke="${trim}" stroke-width="1.8"/>
        <circle cx="0" cy="-42" r="3.5" fill="#FACC15"/>
        <circle cx="-42" cy="4" r="4.5" fill="#EF4444" stroke="#FEF08A" stroke-width="1.1" class="tour-lantern-sway"/>
        <circle cx="42" cy="4" r="4.5" fill="#EF4444" stroke="#FEF08A" stroke-width="1.1" class="tour-lantern-sway"/>
      </g>`;

      const decorTree = (x, y, s = 1) => {
        if (seasonKey === 'spring') return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="2" cy="14" rx="13" ry="4" fill="#365314" opacity="0.2"/><path d="M-2,13 Q-1,2 -6,-5 M2,13 Q2,3 7,-4" stroke="#6B3E26" stroke-width="3.2" fill="none"/><circle cx="-10" cy="-7" r="11.5" fill="#F472B6"/><circle cx="10" cy="-6" r="11" fill="#FB7185"/><circle cx="0" cy="-16" r="13" fill="#FBCFE8"/><circle cx="-3" cy="-9" r="6" fill="#FFF1F2" opacity="0.8"/></g>`;
        if (seasonKey === 'summer') return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="2" cy="14" rx="13" ry="4" fill="#14532D" opacity="0.22"/><rect x="-2.5" y="2" width="5" height="12" fill="#5C3A21"/><circle cx="-10" cy="-7" r="12" fill="#15803D"/><circle cx="10" cy="-6" r="11.5" fill="#16A34A"/><circle cx="0" cy="-16" r="13" fill="#4ADE80"/></g>`;
        if (seasonKey === 'autumn') return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="2" cy="14" rx="13" ry="4" fill="#451A03" opacity="0.22"/><rect x="-2.5" y="2" width="5" height="12" fill="#5C3A21"/><circle cx="-10" cy="-7" r="12" fill="#DC2626"/><circle cx="10" cy="-6" r="11.5" fill="#EA580C"/><circle cx="0" cy="-16" r="13" fill="#F59E0B"/><circle cx="4" cy="-10" r="6" fill="#FDE047" opacity="0.8"/></g>`;
        return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="2" cy="14" rx="13" ry="4" fill="#1E293B" opacity="0.22"/><rect x="-2.5" y="2" width="5" height="12" fill="#475569"/><polygon points="0,-26 -15,-4 15,-4" fill="#334155"/><polygon points="0,-15 -18,5 18,5" fill="#1E293B"/><polygon points="0,-26 -9,-12 9,-12" fill="#F8FAFC"/><circle cx="10" cy="-14" r="3" fill="#F43F5E" opacity="0.85"/></g>`;
      };

      const seasonSpecial = seasonKey === 'autumn'
        ? `<g transform="translate(805,192)"><circle cx="210" cy="-72" r="46" fill="#FEF08A" opacity="0.92"/><circle cx="210" cy="-72" r="68" fill="#FACC15" opacity="0.22"/><polygon points="-36,12 0,-28 36,12" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><polygon points="-24,12 0,-18 24,12" fill="#DC2626" opacity="0.85"/><line x1="0" y1="-28" x2="0" y2="-44" stroke="#FACC15" stroke-width="2"/><polygon points="0,-44 18,-38 0,-32" fill="#FACC15"/></g>`
        : (seasonKey === 'winter'
          ? `<g opacity="0.88"><circle cx="1015" cy="128" r="28" fill="none" stroke="#FACC15" stroke-width="2" stroke-dasharray="4 6"/><circle cx="1015" cy="128" r="15" fill="none" stroke="#FB7185" stroke-width="2" stroke-dasharray="3 5"/><circle cx="940" cy="168" r="20" fill="none" stroke="#38BDF8" stroke-width="1.8" stroke-dasharray="3 5"/></g>`
          : '');

      let particlesSvg = '';
      const pCoords = [[120,120],[280,180],[440,110],[620,160],[780,120],[960,150],[1080,220],[220,340],[540,420],[880,380],[1040,340],[360,260],[160,480],[690,510]];
      if (seasonKey === 'spring') {
        particlesSvg = pCoords.map(([px, py], i) => `<ellipse class="seasonal-petal" style="animation-delay:${(i*0.42).toFixed(2)}s" cx="${px}" cy="${py}" rx="5.5" ry="3.2" fill="${i%2?'#F472B6':'#FBCFE8'}"/>`).join('');
      } else if (seasonKey === 'winter') {
        particlesSvg = pCoords.map(([px, py], i) => `<circle class="seasonal-snow" style="animation-delay:${(i*0.35).toFixed(2)}s" cx="${px}" cy="${py}" r="${3 + (i%3)}" fill="#FFFFFF" opacity="0.92"/>`).join('');
      } else if (seasonKey === 'autumn') {
        particlesSvg = pCoords.map(([px, py], i) => `<ellipse class="seasonal-petal" style="animation-delay:${(i*0.48).toFixed(2)}s" cx="${px}" cy="${py}" rx="6" ry="3.2" fill="${i%2?'#EA580C':'#F59E0B'}"/>`).join('');
      }

      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 680" width="1200" height="680" style="position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;">
        <defs>
          <linearGradient id="smBg_${seasonKey}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${c1}"/><stop offset="50%" stop-color="${c2}"/><stop offset="100%" stop-color="${c3}"/>
          </linearGradient>
          <linearGradient id="smWater_${seasonKey}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${w1}"/><stop offset="100%" stop-color="${w2}"/>
          </linearGradient>
        </defs>
        <rect width="1200" height="680" fill="url(#smBg_${seasonKey})"/>
        <!-- Dãy núi 2 tầng -->
        <path d="M0,152 Q160,36 340,128 Q540,28 740,120 Q960,22 1200,124 L1200,0 L0,0 Z" fill="${seasonKey==='winter'?'#64748B':'#3E6A52'}" opacity="0.44"/>
        <path d="M0,178 Q210,88 430,155 Q680,78 920,158 Q1080,104 1200,148 L1200,185 L0,185 Z" fill="${seasonKey==='winter'?'#94A3B8':'#5B8F63'}" opacity="0.34"/>
        ${seasonSpecial}
        <!-- Hồ Uyên Ương / Hồ Sen + Lá sen + Sóng nước -->
        <ellipse cx="595" cy="395" rx="262" ry="132" fill="#E7D4A6" opacity="0.78"/>
        <ellipse cx="595" cy="395" rx="244" ry="118" fill="url(#smWater_${seasonKey})" stroke="#E0F2FE" stroke-width="3.5"/>
        <path d="M420,382 Q470,372 520,382 M650,432 Q705,422 760,432 M530,330 Q580,322 630,330" fill="none" stroke="#E0F2FE" stroke-width="2.4" opacity="0.65"/>
        <circle cx="430" cy="422" r="13" fill="#15803D"/><circle cx="433" cy="419" r="5" fill="#F472B6"/>
        <circle cx="746" cy="356" r="14" fill="#16A34A"/><circle cx="749" cy="353" r="5.5" fill="#FB7185"/>
        <circle cx="695" cy="462" r="12" fill="#22C55E"/><circle cx="698" cy="459" r="4.8" fill="#F9A8D4"/>
        <!-- Cầu Cửu Khúc son vàng bắc qua hồ -->
        <path d="M385,392 L455,356 L515,382 L570,342" fill="none" stroke="#991B1B" stroke-width="14" stroke-linejoin="round"/>
        <path d="M385,392 L455,356 L515,382 L570,342" fill="none" stroke="#FEF08A" stroke-width="8" stroke-linejoin="round"/>
        <!-- Thuyền rồng cung đình -->
        <g transform="translate(615,418)"><g class="tour-boat-bob">
          <ellipse cx="0" cy="18" rx="40" ry="7" fill="#0369A1" opacity="0.34"/>
          <path d="M-40,4 Q0,20 40,4 L28,17 L-28,17 Z" fill="#991B1B" stroke="#FACC15" stroke-width="1.8"/>
          <rect x="-18" y="-10" width="36" height="14" rx="2" fill="#D97706" stroke="#FEF08A" stroke-width="1.3"/>
          <polygon points="-25,-10 0,-26 25,-10" fill="#B91C1C" stroke="#FEF08A" stroke-width="1.4"/>
        </g></g>
        <!-- Ngự Lộ lát đá nối 4 trạm -->
        <path d="${pathD}" fill="none" stroke="#785834" stroke-width="22" stroke-linecap="round"/>
        <path id="season-road-path" d="${pathD}" fill="none" stroke="#F7EBCE" stroke-width="13" stroke-linecap="round"/>
        <path d="${pathD}" fill="none" stroke="#B45309" stroke-width="2.2" stroke-dasharray="10 10" opacity="0.78"/>
        <!-- Kiến trúc cung đình tại các trạm -->
        ${pavilion(wps[0].x, wps[0].y - 22, '#8B1E1E', '#FACC15')}
        ${pavilion(wps[2].x, wps[2].y - 22, seasonKey==='summer'?'#0F766E':'#B91C1C', '#FEF08A')}
        ${pavilion(wps[3].x, wps[3].y - 22, '#B45309', '#FEF9C3')}
        <!-- Vườn cây 4 mùa dày đặc -->
        ${decorTree(95, 235, 1.25)}${decorTree(165, 285, 1.05)}${decorTree(255, 215, 1.15)}${decorTree(370, 190, 1.2)}
        ${decorTree(650, 175, 1.18)}${decorTree(915, 170, 1.25)}${decorTree(1095, 250, 1.2)}${decorTree(1125, 360, 1.05)}
        ${decorTree(105, 415, 1.15)}${decorTree(315, 575, 1.2)}${decorTree(465, 590, 1.05)}${decorTree(755, 565, 1.18)}${decorTree(920, 585, 1.08)}${decorTree(1110, 545, 1.15)}
        <!-- Mây trôi & hiệu ứng mùa -->
        <g class="emp-cloud" opacity="0.65"><ellipse cx="220" cy="78" rx="52" ry="14" fill="#FFFDF8"/><ellipse cx="945" cy="72" rx="56" ry="15" fill="#FFFDF8"/></g>
        ${particlesSvg}
        <!-- Hoành phi Cung Đình -->
        <rect x="315" y="14" width="570" height="40" rx="20" fill="#7F1D1D" stroke="#FACC15" stroke-width="2.6"/>
        <rect x="323" y="20" width="554" height="28" rx="14" fill="none" stroke="#FEF08A" stroke-width="1" opacity="0.55"/>
        <text x="600" y="39" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="800" fill="#FEF08A">${escapeCloudHtml(title)}</text>
      </svg>`;
    }

    function buildEnvoyMapSvg() {
      const lore = getDynastyLore();
      const capLabel = `${lore.capitalShort} • KINH ĐÔ`;
      const mtn = (x, y, s = 1, snow = true) => `<g transform="translate(${x},${y}) scale(${s})">
        <polygon points="0,-54 -46,16 46,16" fill="#8C7152" stroke="#5C4634" stroke-width="1.4"/>
        <polygon points="0,-54 4,16 46,16" fill="#6F563C"/>
        ${snow ? '<polygon points="0,-54 -15,-30 -5,-23 0,-31 7,-23 16,-30" fill="#FFFDF8" opacity="0.9"/>' : ''}
      </g>`;
      const ship = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><g class="tour-boat-bob">
        <path d="M-24,4 Q0,17 26,4 L19,-3 L-18,-3 Z" fill="#7C2D12" stroke="#FACC15" stroke-width="1.4"/>
        <line x1="0" y1="-32" x2="0" y2="2" stroke="#451A03" stroke-width="2"/>
        <path d="M1,-30 Q20,-17 16,-2 L1,-2 Z" fill="#FEF3C7" stroke="#92400E" stroke-width="1.2"/>
        <path d="M-1,-24 Q-14,-14 -11,-2 L-1,-2 Z" fill="#FDE68A" stroke="#92400E" stroke-width="1"/>
      </g></g>`;
      return `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 560" width="1120" height="560" style="position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;">
          <defs>
            <linearGradient id="env-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#F2E3C2"/><stop offset="52%" stop-color="#E2CA98"/><stop offset="100%" stop-color="#CAAE76"/>
            </linearGradient>
            <linearGradient id="env-sea" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#0EA5E9"/><stop offset="55%" stop-color="#1E6B8E"/><stop offset="100%" stop-color="#0F3E5C"/>
            </linearGradient>
            <radialGradient id="env-desert" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.45"/><stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="1120" height="560" fill="url(#env-bg)"/>
          <!-- Lưới hải đồ cổ mờ -->
          <g stroke="#8C6B42" stroke-width="1" stroke-dasharray="6 8" opacity="0.22">
            <path d="M0,140 H1120 M0,280 H1120 M0,420 H1120 M280,0 V560 M560,0 V560 M840,0 V560"/>
          </g>
          <!-- Thảo nguyên Bắc & Sa mạc Tây Vực -->
          <ellipse cx="310" cy="115" rx="240" ry="86" fill="#7CA35A" opacity="0.42"/>
          <ellipse cx="165" cy="260" rx="175" ry="92" fill="url(#env-desert)"/>
          <ellipse cx="890" cy="135" rx="205" ry="84" fill="#6F9A58" opacity="0.42"/>
          <!-- Biển Đông Nam & Tây Nam có bờ cát vàng -->
          <path d="M645,560 C740,468 850,412 960,382 C1030,362 1082,320 1120,270 L1120,560 Z" fill="#FDE68A" opacity="0.72"/>
          <path d="M666,560 C756,474 862,422 968,392 C1036,374 1086,334 1120,286 L1120,560 Z" fill="url(#env-sea)"/>
          <path d="M0,396 C95,374 185,416 268,472 C326,512 378,538 430,560 L0,560 Z" fill="#FDE68A" opacity="0.7"/>
          <path d="M0,410 C92,390 178,430 256,482 C312,520 360,544 406,560 L0,560 Z" fill="url(#env-sea)"/>
          <g stroke="#BAE6FD" stroke-width="2.2" fill="none" opacity="0.55">
            <path d="M790,475 q18,-7 36,0 t36,0"/><path d="M935,435 q18,-7 36,0 t36,0"/><path d="M975,505 q18,-7 36,0 t36,0"/>
            <path d="M65,485 q18,-7 36,0 t36,0"/><path d="M180,520 q18,-7 36,0 t36,0"/>
          </g>
          <!-- Dãy núi biên ải & tường ải cổ -->
          ${mtn(405, 146, 1.08, true)}${mtn(465, 152, 0.9, true)}${mtn(705, 138, 1.12, true)}${mtn(765, 148, 0.92, true)}
          ${mtn(305, 345, 0.85, false)}${mtn(755, 338, 0.9, false)}
          <path d="M355,162 L440,148 L510,164" fill="none" stroke="#78350F" stroke-width="5" stroke-dasharray="8 4" opacity="0.7"/>
          <!-- Tuyến Con Đường Tơ Lụa & Hải Trình Triều Cống -->
          <g fill="none" stroke="#8B1E1E" stroke-width="5" stroke-dasharray="12 8" opacity="0.76">
            <path d="M215,405 Q375,355 555,282"/><path d="M270,130 Q415,180 555,270"/>
            <path d="M165,260 Q355,255 555,278"/><path d="M890,165 Q730,210 565,270"/>
          </g>
          <g fill="none" stroke="#FACC15" stroke-width="2.2" stroke-dasharray="12 8" opacity="0.92">
            <path d="M215,405 Q375,355 555,282"/><path d="M270,130 Q415,180 555,270"/>
            <path d="M165,260 Q355,255 555,278"/><path d="M890,165 Q730,210 565,270"/>
          </g>
          ${ship(895, 456, 1.15)}${ship(135, 472, 1.0)}
          <!-- Hoàng Thành Kinh Đô trung tâm -->
          <g transform="translate(560,278)">
            <circle r="68" fill="#FACC15" opacity="0.18"/>
            <circle r="50" fill="#991B1B" opacity="0.22" stroke="#C9A24B" stroke-width="2.2" stroke-dasharray="6 4"/>
            <rect x="-42" y="-14" width="84" height="36" rx="5" fill="#991B1B" stroke="#FACC15" stroke-width="2.4"/>
            <path d="M-54,-11 Q0,-44 54,-11 Z" fill="#D97706" stroke="#FEF08A" stroke-width="2.2"/>
            <path d="M-36,-25 Q0,-52 36,-25 Z" fill="#F59E0B" stroke="#FEF9C3" stroke-width="1.8"/>
            <rect x="-10" y="3" width="20" height="19" rx="3" fill="#2A0808"/>
            <rect x="-86" y="28" width="172" height="22" rx="11" fill="#5C0E0E" stroke="#FACC15" stroke-width="1.6"/>
            <text y="43" text-anchor="middle" font-family="Georgia,serif" font-size="11" font-weight="800" fill="#FEF08A">${escapeCloudHtml(capLabel)}</text>
          </g>
          <!-- La bàn hải đồ góc phải trên -->
          <g transform="translate(1054,64)">
            <circle r="34" fill="#FFFDF6" fill-opacity="0.92" stroke="#8B1E1E" stroke-width="2.2"/>
            <polygon points="0,-24 -5,-4 0,-8 5,-4" fill="#B91C1C"/><polygon points="0,24 -5,4 0,8 5,4" fill="#78350F"/>
            <polygon points="-22,0 -4,-4 -7,0 -4,4" fill="#C9A24B"/><polygon points="22,0 4,-4 7,0 4,4" fill="#C9A24B"/>
            <circle r="3.5" fill="#FACC15" stroke="#8B1E1E" stroke-width="1"/>
          </g>
          <rect x="335" y="14" width="450" height="34" rx="17" fill="#7F1D1D" stroke="#FACC15" stroke-width="2.2"/>
          <text x="560" y="36" text-anchor="middle" font-family="Georgia,serif" font-size="13.5" font-weight="800" fill="#FEF08A">🐫 BẢN ĐỒ VẠN QUỐC TRIỀU CỐNG &amp; HẢI TRÌNH</text>
        </svg>
      `;
    }

    function buildEnvoyStageSvg(envoyName) {
      return `<svg viewBox="0 0 600 118" class="w-full rounded-xl border-2 border-[#C9A24B]" style="display:block;background:linear-gradient(180deg,#5C1010 0%,#3A0909 62%,#D6C3A0 63%,#EFE3CE 100%);">
        <rect x="190" y="10" width="220" height="28" rx="14" fill="#7F1D1D" stroke="#FACC15" stroke-width="1.8"/>
        <text x="300" y="28" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="800" fill="#FEF08A">🐫 ĐẠI ĐIỆN TIẾP SỨ TRIỀU CỐNG</text>
        <path d="M0,90 L600,90" stroke="#991B1B" stroke-width="18" opacity="0.88"/>
        <path d="M0,81 L600,81 M0,99 L600,99" stroke="#FACC15" stroke-width="1.8"/>
        <text x="485" y="94" text-anchor="middle" font-size="10.5" font-weight="800" fill="#FEF08A">${escapeCloudHtml(envoyName || 'Sứ Đoàn Tiến Cống')}</text>
      </svg>`;
    }

    function buildMedicalStageSvg(hasIll, hasPreg, curPhy = null, curPat = null, patVital = 85) {
      const shelves = [0,1,2,3,4,5].map(i => `<rect x="${18 + i * 24}" y="18" width="19" height="14" rx="2" fill="#4A2511" stroke="#C9A24B" stroke-width="0.9"/><circle cx="${27.5 + i * 24}" cy="25" r="1.4" fill="#FACC15"/>`).join('');
      const shelvesR = [0,1,2,3,4,5].map(i => `<rect x="${440 + i * 24}" y="18" width="19" height="14" rx="2" fill="#4A2511" stroke="#C9A24B" stroke-width="0.9"/><circle cx="${449.5 + i * 24}" cy="25" r="1.4" fill="#FACC15"/>`).join('');
      const stageSvg = `<svg viewBox="0 0 600 104" class="w-full" style="display:block;background:linear-gradient(180deg,#1B3B34 0%,#102520 100%);">
        <rect x="8" y="8" width="584" height="88" rx="8" fill="none" stroke="#C9A24B" stroke-width="1.4" opacity="0.55"/>
        <g opacity="0.65">${shelves}${shelvesR}</g>
        <!-- Ấm sắc thuốc & khói thảo dược -->
        <g transform="translate(88,68)">
          <path class="bh-smoke" d="M-6,-22 Q-14,-38 0,-52 M6,-22 Q14,-38 0,-52" fill="none" stroke="#CCFBF1" stroke-width="2.6" opacity="0.72"/>
          <ellipse cx="0" cy="14" rx="28" ry="8" fill="#F97316" opacity="0.62"/>
          <path class="bh-flame" d="M-14,14 Q-6,2 0,10 Q6,0 14,14 Z" fill="#FACC15"/>
          <ellipse cx="0" cy="0" rx="22" ry="15" fill="#92400E" stroke="#F5D67F" stroke-width="2"/>
          <rect x="-12" y="-16" width="24" height="5" rx="2" fill="#B45309" stroke="#FEF08A" stroke-width="1.2"/>
        </g>
        <!-- Nhịp mạch tượng động -->
        <path class="med-pulse-line" d="M175,64 L235,64 L252,36 L268,84 L284,48 L302,64 L425,64" fill="none" stroke="${hasIll ? '#F87171' : '#34D399'}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="180" y="14" width="240" height="24" rx="12" fill="#0F2922" stroke="#FACC15" stroke-width="1.5"/>
        <text x="300" y="30" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="800" fill="#FEF08A">🩺 THÁI Y VIỆN • CHẨN MẠCH</text>
        <text x="510" y="58" text-anchor="middle" font-size="10.5" font-weight="800" fill="${hasIll ? '#FCA5A5' : '#86EFAC'}">${hasIll ? '🤒 Có người bệnh' : '✨ Khang kiện'}</text>
        <text x="510" y="76" text-anchor="middle" font-size="9.5" font-weight="700" fill="#FDE68A">${hasPreg ? '🤰 Có long thai' : '🍵 Sẵn sàng bồi bổ'}</text>
      </svg>`;
      if (!curPhy || !curPat) {
        return `<div class="rounded-xl overflow-hidden border-2 border-[#C9A24B]">${stageSvg}</div>`;
      }
      return `
        <div class="rounded-xl overflow-hidden border-2 border-[#C9A24B] shadow-sm">
          ${stageSvg}
          <div class="flex items-center justify-between gap-2 px-3 py-2 bg-[#132C26] border-t border-[#C9A24B]/60 text-xs">
            <div class="flex items-center gap-2 min-w-0">
              <div class="portrait-box w-11 h-11 shrink-0" style="border-color:#FACC15;">${generatePortraitSVG(curPhy)}</div>
              <div class="min-w-0">
                <div class="text-[11px] font-extrabold text-[#FEF08A] truncate">${escapeCloudHtml(curPhy.name)}</div>
                <div class="text-[9.5px] text-emerald-200">Y thuật ${curPhy.skill}</div>
              </div>
            </div>
            <div class="px-2 py-0.5 rounded-full bg-[#0A1A16] border border-[#C9A24B] text-[10px] font-extrabold ${patVital >= 65 ? 'text-emerald-300' : (patVital >= 40 ? 'text-amber-300' : 'text-red-300')} shrink-0">❤️ ${patVital}%</div>
            <div class="flex items-center gap-2 min-w-0">
              <div class="min-w-0 text-right">
                <div class="text-[11px] font-extrabold text-[#FFFDF5] truncate">${escapeCloudHtml(curPat.given || curPat.name)}</div>
                <div class="text-[9.5px] text-[#FDE68A]">${curPat.ill ? '🤒 Bệnh' : (curPat.pregnant ? '🤰 Thai' : escapeCloudHtml(curPat.rank))}</div>
              </div>
              <div class="portrait-box w-11 h-11 shrink-0" style="border-color:#FACC15;">${generatePortraitSVG(curPat)}</div>
            </div>
          </div>
        </div>
      `;
    }

    function bindGenericPanZoom(opts) {
      const { vpId, cvId, lblId, zinId, zoutId, zrstId, contentW, contentH, getState, setState, getCtrl, setCtrl } = opts;
      if (getCtrl()) { try { getCtrl().abort(); } catch (e) {} }
      const ctrl = new AbortController();
      setCtrl(ctrl);
      const sig = ctrl.signal;
      const vp = document.getElementById(vpId);
      if (!vp) return { apply: () => {}, center: () => {} };

      const interactiveSel = 'button, a, input, [data-bh-pick], [data-pg-pick], [data-pve-node], [data-tour-spot], [data-pr-pick], [data-pr-empty], [data-pr-landmark], [data-com-node], [data-envoy-node], [data-qr-spot], [data-emp-spy-pick], [data-emp-proj]';

      const apply = () => {
        const st = getState();
        const cv = document.getElementById(cvId);
        const lbl = document.getElementById(lblId);
        if (cv) cv.style.transform = `translate3d(${st.x}px, ${st.y}px, 0) scale(${st.s})`;
        if (lbl) lbl.textContent = `${Math.round(st.s * 100)}%`;
      };

      const center = () => {
        const vpW = vp.clientWidth || 360;
        const vpH = vp.clientHeight || 340;
        const fitW = (vpW - 8) / contentW;
        const fitH = (vpH - 8) / contentH;
        const fit = Math.min(fitW, fitH);
        let sc = fit;
        // Trên màn dọc mobile, zoom vừa tầm để không quá bé; trên màn ngang giữ nguyên toàn cảnh tránh cắt hoành phi
        if (vpH > contentH * fit * 1.32) {
          sc = Math.min(0.92, Math.max(fit, fitH * 0.72));
        }
        sc = Math.max(0.28, Math.min(1.0, sc));
        const nx = Math.round((vpW - contentW * sc) / 2);
        const ny = Math.round((vpH - contentH * sc) / 2);
        setState(sc, nx, ny);
        apply();
      };

      const zoomAt = (newScale, clientX, clientY) => {
        const st = getState();
        const clamped = Math.max(0.24, Math.min(1.85, newScale));
        const rect = vp.getBoundingClientRect();
        const px = clientX - rect.left, py = clientY - rect.top;
        const wx = (px - st.x) / st.s, wy = (py - st.y) / st.s;
        setState(clamped, px - wx * clamped, py - wy * clamped);
        apply();
      };
      const zoomMid = (delta) => {
        const rect = vp.getBoundingClientRect();
        zoomAt(getState().s + delta, rect.left + rect.width / 2, rect.top + rect.height / 2);
      };

      document.getElementById(zinId)?.addEventListener('click', () => zoomMid(0.14), { signal: sig });
      document.getElementById(zoutId)?.addEventListener('click', () => zoomMid(-0.14), { signal: sig });
      document.getElementById(zrstId)?.addEventListener('click', center, { signal: sig });
      vp.addEventListener('wheel', (e) => {
        e.preventDefault();
        zoomAt(getState().s * (e.deltaY < 0 ? 1.12 : 0.89), e.clientX, e.clientY);
      }, { passive: false, signal: sig });

      let dragging = false, sx = 0, sy = 0;
      vp.addEventListener('mousedown', (e) => {
        if (e.target && e.target.closest(interactiveSel)) return;
        const st = getState();
        dragging = true; sx = e.clientX - st.x; sy = e.clientY - st.y;
      }, { signal: sig });
      window.addEventListener('mousemove', (e) => {
        if (!dragging) return;
        const st = getState();
        setState(st.s, e.clientX - sx, e.clientY - sy);
        apply();
      }, { signal: sig });
      window.addEventListener('mouseup', () => { dragging = false; }, { signal: sig });

      let tDrag = false, tMoved = false, tStartX = 0, tStartY = 0, tsx = 0, tsy = 0, pinchDist = 0;
      vp.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1) {
          const st = getState();
          tDrag = true; tMoved = false;
          tStartX = e.touches[0].clientX; tStartY = e.touches[0].clientY;
          tsx = tStartX - st.x; tsy = tStartY - st.y;
        } else if (e.touches.length === 2) {
          tDrag = false; tMoved = true;
          pinchDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        }
      }, { passive: true, signal: sig });
      vp.addEventListener('touchmove', (e) => {
        if (e.touches.length === 1 && tDrag) {
          const cx = e.touches[0].clientX, cy = e.touches[0].clientY;
          if (!tMoved && Math.hypot(cx - tStartX, cy - tStartY) < 12) return;
          tMoved = true;
          e.preventDefault();
          const st = getState();
          setState(st.s, cx - tsx, cy - tsy);
          apply();
        } else if (e.touches.length === 2 && pinchDist > 0) {
          e.preventDefault();
          const nd = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
          const cx = (e.touches[0].clientX + e.touches[1].clientX) / 2;
          const cy = (e.touches[0].clientY + e.touches[1].clientY) / 2;
          zoomAt(getState().s * (nd / pinchDist), cx, cy);
          pinchDist = nd;
        }
      }, { passive: false, signal: sig });
      vp.addEventListener('touchend', () => { tDrag = false; pinchDist = 0; }, { signal: sig });

      return { apply, center };
    }

    // -------------------------------------------------------------------------
    // HÀNH CUNG (7 TAB) & VI HÀNH DÂN GIAN — ĐÃ CHUYỂN SANG qing_rules_ext.js
    // -------------------------------------------------------------------------
    function openImperialLifeHubModal(initialTab = 'palace') {
      if (!state) return;
      let curTab = initialTab || 'palace';
      const selectedEscorts = new Set();
      let selectedPhysicianId = ensureCourtPhysicians()[0].id;
      let selectedPatientId = (getEmpress() || getConsorts(true)[0] || getEmperor() || {}).id || '';
      let lastPulseReport = '';
      let selectedTourSpotId = 'tour_market';
      let selectedTourCompanionId = (getEmpress() || getConsorts(false)[0] || {}).id || '';
      let lastTourStory = '';
      let lastSeasonStory = '';
      let isTourAnimating = false;
      let isSeasonAnimating = false;
      let envoyMapState = { s: 0.68, x: 0, y: 0 };
      let envoyMapCtrl = null;
      let selectedEnvoyId = 'env_treasure';

      function renderHub(keepPalacePos = false) {
        ensureCalendarDateState();
        const lore = getDynastyLore();
        const emp = getEmperor();
        const empress = getEmpress();
        const dowagers = getDowagers();
        const retiredEmp = state.characters.find(x => x.alive && x.role === 'retired_emperor') || null;
        const consorts = getConsorts(true);
        const kids = getChildren();
        const m = state.month || 1;
        const seasonInfo = m <= 3
          ? { key: 'spring', icon: '🌸', name: 'Xuân Du Ngự Hoa Viên' }
          : (m <= 6
            ? { key: 'summer', icon: '🪷', name: lore.summerSeasonTitle }
            : (m <= 9
              ? { key: 'autumn', icon: '🌕', name: lore.autumnTitle }
              : { key: 'winter', icon: '❄️', name: lore.winterTitle }));

        const tabs = [
          { k: 'palace',    l: '🏯 Phân Cung' },
          { k: 'school',    l: '📚 Thượng Thư' },
          { k: 'envoy',     l: '🐫 Sứ Thần' },
          { k: 'medical',   l: '🩺 Thái Y' },
          { k: 'seasonal',  l: '🏮 Tứ Quý' },
          { k: 'succession',l: '⚔️ Đoạt Đích' },
          { k: 'tour',      l: '🎭 Vi Hành' }
        ];

        let bodyHtml = '';
        if (curTab === 'palace') {
          const vn = isVN();
          const pPool = getPalaceNamePool();
          const nonEmpressConsorts = consorts.filter(c => c.rank !== 'Hoàng hậu');
          const byPalace = {};
          pPool.slice(0, 8).forEach(pn => { byPalace[pn] = []; });
          const unassigned = [];
          nonEmpressConsorts.forEach(c => {
            if (c.palaceName) {
              if (!byPalace[c.palaceName]) byPalace[c.palaceName] = [];
              byPalace[c.palaceName].push(c);
            } else {
              unassigned.push(c);
            }
          });
          const palEntries = Object.entries(byPalace);
          const leftPalaces = palEntries.filter((_, i) => i % 2 === 0);
          const rightPalaces = palEntries.filter((_, i) => i % 2 === 1);

          const renderMapResident = (c, isHead = false, roleTag = '') => `
            <div class="flex items-center gap-2 p-1.5 rounded-xl border ${isHead ? 'border-[#9E0E0E] bg-[#FFF4DC] ring-1 ring-[#F2D16B]' : 'border-[#D9C9A8] bg-[#FFFDF8]'} cursor-pointer hover:border-[#8B1E1E]" data-hub-prof="${c.id}">
              <div class="portrait-box w-11 h-11 shrink-0">${generatePortraitSVG(c)}</div>
              <div class="min-w-0 flex-1 text-left">
                <div class="text-[11px] font-bold text-[#3A2618] truncate">${escapeCloudHtml(c.name)}</div>
                <div class="text-[9.5px] font-semibold text-[#8B1E1E] truncate">${roleTag || (c.consortTitle && c.rank !== 'Hoàng hậu' ? `${escapeCloudHtml(c.consortTitle)} ${c.rank}` : c.rank)}</div>
                ${isHead ? '<div class="text-[9px] font-extrabold text-[#B45309]">👑 Chủ vị</div>' : ''}
              </div>
              ${c.role === 'consort' && c.rank !== 'Hoàng hậu' ? `<button type="button" class="px-1.5 py-0.5 rounded bg-[#EFE3CE] border border-[#C9A24B]/70 text-[9px] font-bold text-[#8B1E1E] shrink-0" data-pal-move="${c.id}" title="Chuyển cung / Ban hiệu">Đổi</button>` : ''}
            </div>
          `;

          const renderWingPalace = ([pName, list]) => {
            const sorted = list.slice().sort((a, b) => (CONSORT_RANKS.indexOf(b.rank) - CONSORT_RANKS.indexOf(a.rank)) || ((b.favor || 0) - (a.favor || 0)));
            return `
              <div class="palace-compound">
                <div class="palace-roof">
                  <span class="truncate">🏯 ${escapeCloudHtml(pName)}</span>
                  <span class="text-[9.5px] font-bold opacity-90 shrink-0">${sorted.length} vị</span>
                </div>
                <div class="space-y-1.5">
                  ${sorted.length ? sorted.map((c, idx) => renderMapResident(c, idx === 0)).join('') : '<div class="text-[10px] text-[#8C735B] italic text-center py-2">Trống</div>'}
                </div>
              </div>
            `;
          };

          bodyHtml = `
            <div class="flex flex-wrap items-center justify-between gap-1.5 shrink-0">
              <div class="flex items-center gap-1">
                <button id="palace-zoom-out" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-xs">−</button>
                <span id="palace-zoom-label" class="text-xs font-bold text-[#8B1E1E] min-w-[40px] text-center">72%</span>
                <button id="palace-zoom-in" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-xs">+</button>
                <button id="palace-zoom-reset" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-xs">Đặt lại</button>
              </div>
              <button id="hub-auto-assign-palace" type="button" class="btn-gold px-3 py-1 rounded-lg text-xs">✨ Tự phân cung &amp; phong hiệu</button>
            </div>
            <div id="palace-map-viewport" class="tree-viewport manor-viewport">
              <div id="palace-map-canvas" class="palace-map-canvas">
                <div class="text-center mb-3">
                  <div class="inline-block px-4 py-1 rounded-full bg-[#8B1E1E] text-[#FFEBA8] border-2 border-[#F2D16B] font-royal text-sm font-extrabold shadow">
                    🏯 BẢN ĐỒ HOÀNG CUNG — ${vn ? escapeCloudHtml(getVnDynastyName().toUpperCase()) : escapeCloudHtml(getTqDynastyName().toUpperCase())} 🏯
                  </div>
                </div>
                <div class="palace-courtyard-bg">
                  <div class="palace-road-axis"></div>
                  <div class="grid grid-cols-3 gap-5 items-start relative z-10">
                    <div class="space-y-3.5">
                      <div class="text-center"><span class="tier-badge">🌸 Tây Lục Cung</span></div>
                      ${leftPalaces.map(renderWingPalace).join('')}
                    </div>
                    <div class="space-y-4">
                      <div class="text-center"><span class="tier-badge">👑 Trục Chính Hoàng Thành</span></div>
                      <div class="palace-compound royal-axis">
                        <div class="palace-roof dowager-roof"><span>🏮 ${escapeCloudHtml(lore.dowagerPalace)}</span></div>
                        <div class="space-y-1.5">
                          ${retiredEmp ? renderMapResident(retiredEmp, true, 'Thái Thượng Hoàng') : ''}
                          ${dowagers.length ? dowagers.map((d, i) => renderMapResident(d, i === 0 && !retiredEmp, d.dowagerType || d.rank)).join('') : (!retiredEmp ? '<div class="text-[10px] text-[#765840] italic text-center py-2">Trống</div>' : '')}
                        </div>
                      </div>
                      <div class="palace-compound royal-axis">
                        <div class="palace-roof gold-roof"><span>🐉 ${escapeCloudHtml(lore.palaceName)}</span></div>
                        <div class="space-y-1.5">${emp ? renderMapResident(emp, true, `Hoàng Đế • ${state.reign}`) : ''}</div>
                      </div>
                      <div class="palace-compound royal-axis">
                        <div class="palace-roof"><span>👑 ${escapeCloudHtml(lore.empressPalace)}</span></div>
                        <div class="space-y-1.5">${empress ? renderMapResident(empress, true, empress.empressTitle || 'Mẫu Nghi Thiên Hạ') : '<div class="text-[10.5px] text-[#8B1E1E] italic text-center py-2">Trung Cung bỏ trống</div>'}</div>
                      </div>
                      ${unassigned.length ? `<div class="palace-compound"><div class="palace-roof" style="background:#5C4634;"><span>📋 Chưa Phân Cung (${unassigned.length})</span></div><div class="space-y-1.5">${unassigned.map(c => renderMapResident(c, false)).join('')}</div></div>` : ''}
                    </div>
                    <div class="space-y-3.5">
                      <div class="text-center"><span class="tier-badge">🪷 Đông Lục Cung</span></div>
                      ${rightPalaces.map(renderWingPalace).join('')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          `;
        } else if (curTab === 'school') {
          const students = kids.filter(k => (k.age || 0) >= 6 && (k.age || 0) <= 18)
            .sort((a, b) => (b.isCrownPrince ? 1 : 0) - (a.isCrownPrince ? 1 : 0) || ((b.eduLit || 0) + (b.eduMil || 0) + (b.eduPol || 0)) - ((a.eduLit || 0) + (a.eduMil || 0) + (a.eduPol || 0)));
          students.forEach(ensureChildEducation);
          const examDone = state.lastExamYear === state.year;
          bodyHtml = `
            <div class="royal-hall-stage">
              <div class="royal-throne-mini">
                <div class="text-[9.5px] font-extrabold text-[#5C1010] uppercase tracking-wider mb-1">🐉 ${escapeCloudHtml(lore.schoolTitle)}</div>
                ${emp ? `
                  <div class="portrait-box emperor-box w-20 h-20 cursor-pointer" data-hub-prof="${emp.id}">${generatePortraitSVG(emp)}</div>
                  <div class="font-royal text-xs font-extrabold text-[#5C1010] mt-1">${escapeCloudHtml(emp.name)}</div>
                ` : ''}
              </div>
              <div class="w-full flex items-center justify-between gap-2 bg-[#FFFDF8]/95 border border-[#C9A24B] rounded-xl px-3 py-2 text-xs">
                <span class="font-bold text-[#3A2618]">📚 Hoàng tự: <strong class="text-[#8B1E1E]">${students.length}</strong> vị</span>
                <button id="hub-btn-run-exam" type="button" class="btn-gold px-3 py-1.5 rounded-lg text-[11px] shrink-0" ${examDone ? 'disabled style="opacity:0.55"' : ''}>${examDone ? '✓ Đã khảo hạch' : '🏆 Mở Khảo Hạch'}</button>
              </div>
              <div data-keep-scroll="school-grid" class="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-[300px] overflow-y-auto pr-0.5">
                ${students.length ? students.map(s => {
                  const total = (s.eduLit || 0) + (s.eduMil || 0) + (s.eduPol || 0);
                  const fMom = s.fosterMotherId ? getChar(s.fosterMotherId) : null;
                  return `
                    <div class="rounded-xl border ${s.isCrownPrince ? 'border-2 border-[#B45309] bg-[#FFFBEB]' : 'border-[#C9A24B] bg-[#FFFDF8]'} p-2 flex flex-col gap-1.5 shadow-sm">
                      <div class="flex items-center gap-2 cursor-pointer" data-hub-prof="${s.id}">
                        <div class="portrait-box ${s.isCrownPrince ? 'crown-prince-box' : ''} w-12 h-12 shrink-0">${generatePortraitSVG(s)}</div>
                        <div class="min-w-0 flex-1">
                          <div class="text-xs font-bold text-[#8B1E1E] truncate">${escapeCloudHtml(s.given || s.name)} <span class="text-[#765840] font-normal">(${s.age}t)</span></div>
                          <div class="text-[10px] font-extrabold text-[#B45309]">${s.isCrownPrince ? '👑 Thái Tử • ' : ''}⭐ ${total}${s.examWins ? ` • 🏆${s.examWins}` : ''}</div>
                        </div>
                      </div>
                      <div class="grid grid-cols-3 gap-1 text-center text-[9.5px] bg-[#F9EFEA] rounded-lg p-1 border border-[#C9A24B]/35">
                        <div><div class="text-[#765840]">${s.role === 'prince' ? 'Văn' : 'Cầm'}</div><strong class="text-[#8B1E1E]">${s.eduLit}</strong></div>
                        <div><div class="text-[#765840]">${s.role === 'prince' ? 'Võ' : 'Họa'}</div><strong class="text-[#8B1E1E]">${s.eduMil}</strong></div>
                        <div><div class="text-[#765840]">${s.role === 'prince' ? 'Mưu' : 'Lễ'}</div><strong class="text-[#8B1E1E]">${s.eduPol}</strong></div>
                      </div>
                      ${fMom ? `<div class="flex items-center gap-1 text-[9.5px] text-[#5C4634]"><div class="portrait-box w-5 h-5 shrink-0">${generatePortraitSVG(fMom)}</div><span class="truncate">Dưỡng mẫu: ${escapeCloudHtml(fMom.given)}</span></div>` : ''}
                      <button type="button" class="btn-soft w-full py-1 rounded-lg text-[10.5px]" data-tutor-kid="${s.id}">📖 Chỉ dạy</button>
                    </div>
                  `;
                }).join('') : '<div class="col-span-full text-xs text-[#5C4634] bg-[#FFFDF8] rounded-xl p-5 text-center italic">Chưa có Hoàng tử / Công chúa 6–18 tuổi.</div>'}
              </div>
            </div>
          `;
        } else if (curTab === 'envoy') {
          const envoys = getYearlyEnvoys();
          const envoyCoords = {
            env_treasure: { x: 215, y: 405 },
            env_horses:   { x: 270, y: 130 },
            env_beauty:   { x: 165, y: 260 },
            env_herbs:    { x: 890, y: 165 }
          };
          if (!envoys.some(e => e.id === selectedEnvoyId) && envoys[0]) selectedEnvoyId = envoys[0].id;
          const curEnv = envoys.find(e => e.id === selectedEnvoyId) || envoys[0];
          const envoyNodesHtml = envoys.map(env => {
            const pt = envoyCoords[env.id] || { x: 300, y: 260 };
            const isSel = curEnv && curEnv.id === env.id;
            const fakeChar = { id: env.id, name: env.envoyName, gender: 'male', role: 'minister', rank: env.roleTitle, age: 40, outfitVariant: env.variant, jewelVariant: env.variant + 17 };
            return `
              <button type="button" class="tour-spot-btn ${isSel ? 'selected' : ''}" style="left:${pt.x}px; top:${pt.y}px; ${env.done ? 'opacity:0.75;' : ''}" data-envoy-node="${env.id}">
                <div class="flex items-center gap-1.5">
                  <div class="portrait-box w-9 h-9 shrink-0" style="border-radius:999px;">${generatePortraitSVG(fakeChar)}</div>
                  <div class="text-left leading-tight">
                    <div class="font-royal text-[10.5px] font-extrabold text-[#5C1010] whitespace-nowrap">${env.giftIcon} ${escapeCloudHtml(env.country)}</div>
                    <div class="text-[8.5px] font-bold ${env.done ? 'text-emerald-700' : 'text-[#92400E]'} whitespace-nowrap">${env.done ? '✓ Đã nhận' : '🐫 Tiến kinh'}</div>
                  </div>
                </div>
              </button>
            `;
          }).join('');
          const curFakeChar = curEnv ? { id: curEnv.id, name: curEnv.envoyName, gender: 'male', role: 'minister', rank: curEnv.roleTitle, age: 40, outfitVariant: curEnv.variant, jewelVariant: curEnv.variant + 17 } : null;
          bodyHtml = `
            <div class="flex flex-wrap items-center justify-between gap-1.5 shrink-0">
              <div class="flex items-center gap-1">
                <button id="envoy-zoom-out" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-xs">−</button>
                <span id="envoy-zoom-label" class="text-xs font-bold text-[#8B1E1E] min-w-[40px] text-center">68%</span>
                <button id="envoy-zoom-in" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-xs">+</button>
                <button id="envoy-zoom-reset" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-xs">Đặt lại</button>
              </div>
              <div class="flex items-center gap-1.5">
                ${renderAutoPillHtml('autoEnvoy', 'Tự tiếp sứ')}
              </div>
            </div>
            <div id="envoy-map-viewport" class="tree-viewport manor-viewport">
              <div id="envoy-map-canvas" class="tour-map-canvas" style="width:1120px;height:560px;">
                ${buildEnvoyMapSvg()}
                ${envoyNodesHtml}
              </div>
            </div>
            ${curEnv ? `
              <div class="rounded-xl border-2 border-[#C9A24B] bg-[#FFF8EB] p-2 shrink-0 space-y-2 text-xs">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-2 min-w-0 flex-1">
                    <div class="portrait-box w-12 h-12 shrink-0">${generatePortraitSVG(curFakeChar)}</div>
                    <div class="min-w-0 flex-1">
                      <div class="font-royal font-bold text-sm text-[#8B1E1E] truncate">${curEnv.giftIcon} ${escapeCloudHtml(curEnv.country)} • ${escapeCloudHtml(curEnv.envoyName)}</div>
                      <div class="text-[10.5px] font-bold text-emerald-800 truncate">🎁 ${escapeCloudHtml(curEnv.giftName)} (${escapeCloudHtml(curEnv.rewardText)})</div>
                    </div>
                  </div>
                  <button type="button" class="${curEnv.done ? 'btn-soft' : 'btn-gold'} px-3.5 py-2 rounded-xl text-xs shrink-0" data-envoy-accept="${curEnv.id}" ${curEnv.done ? 'disabled' : ''}>
                    ${curEnv.done ? '✓ Đã nhận' : '🐫 Tiếp Nhận Cống Phẩm'}
                  </button>
                </div>
                <div data-keep-scroll="envoy-strip" class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                  ${envoys.map(env => {
                    const fc = { id: env.id, name: env.envoyName, gender: 'male', role: 'minister', rank: env.roleTitle, age: 40, outfitVariant: env.variant, jewelVariant: env.variant + 17 };
                    return `
                      <button type="button" class="flex items-center gap-1.5 pl-1 pr-2.5 py-1 rounded-xl border shrink-0 transition ${curEnv.id === env.id ? 'border-2 border-[#8B1E1E] bg-[#FFF3DA]' : 'border-[#D5BF94] bg-white'}" data-envoy-node="${env.id}">
                        <div class="portrait-box w-8 h-8 shrink-0">${generatePortraitSVG(fc)}</div>
                        <div class="text-left leading-tight">
                          <div class="text-[10px] font-extrabold text-[#3A2618] whitespace-nowrap">${env.giftIcon} ${escapeCloudHtml(env.country)}</div>
                          <div class="text-[8.5px] ${env.done ? 'text-emerald-700 font-bold' : 'text-[#8B1E1E]'} whitespace-nowrap">${env.done ? '✓ Xong' : escapeCloudHtml(env.envoyName)}</div>
                        </div>
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>
            ` : ''}
          `;
        } else if (curTab === 'medical') {
          const physicians = ensureCourtPhysicians();
          const curPhy = physicians.find(p => p.id === selectedPhysicianId) || physicians[0];
          const patients = [emp, ...dowagers, ...consorts].filter(Boolean);
          if (!patients.some(p => p.id === selectedPatientId) && patients.length) selectedPatientId = patients[0].id;
          const curPat = patients.find(p => p.id === selectedPatientId) || patients[0];
          const patVital = curPat ? clamp(100 - Math.max(0, ((curPat.age || 20) - 28) * 1.3) + (curPat.healthBonus || 0) - (curPat.ill ? 28 : 0)) : 80;

          bodyHtml = `
            ${buildMedicalStageSvg(consorts.some(x => x.ill), consorts.some(x => x.pregnant), curPhy, curPat, patVital)}
            <div class="space-y-2">
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                ${physicians.map(ph => {
                  const sel = ph.id === curPhy.id;
                  return `
                    <button type="button" class="p-1.5 rounded-xl border ${sel ? 'border-2 border-[#8B1E1E] bg-[#FFF3DA]' : 'border-[#D5BF94] bg-[#FFFDF8]'} flex items-center gap-2 text-left" data-phy-pick="${ph.id}">
                      <div class="portrait-box w-10 h-10 shrink-0">${generatePortraitSVG(ph)}</div>
                      <div class="min-w-0 flex-1">
                        <div class="text-[10px] font-extrabold text-[#3A2618] truncate">${escapeCloudHtml(ph.name)}</div>
                        <span class="px-1.5 py-0.5 rounded-full bg-[#EFE3CE] text-[8.5px] font-bold text-[#8B1E1E]">Y ${ph.skill}</span>
                      </div>
                    </button>
                  `;
                }).join('')}
              </div>

              <div data-keep-scroll="med-patients" class="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-[155px] overflow-y-auto pr-0.5">
                ${patients.map(pt => {
                  const sel = curPat && pt.id === curPat.id;
                  return `
                    <button type="button" class="flex items-center gap-2 p-1.5 rounded-xl border text-left ${sel ? 'border-2 border-[#8B1E1E] bg-[#FFF3DA]' : 'border-[#D5BF94] bg-[#FFFDF8]'}" data-pat-pick="${pt.id}">
                      <div class="portrait-box w-10 h-10 shrink-0">${generatePortraitSVG(pt)}</div>
                      <div class="min-w-0 flex-1">
                        <div class="text-[10.5px] font-bold text-[#3A2618] truncate">${escapeCloudHtml(pt.given || pt.name)}</div>
                        <div class="text-[9px] text-[#765840] truncate">${escapeCloudHtml(pt.rank)}${pt.ill ? ' • 🤒' : (pt.pregnant ? ' • 🤰' : '')}</div>
                      </div>
                    </button>
                  `;
                }).join('')}
              </div>

              ${curPat ? `
                <div class="rounded-xl border-2 border-[#C9A24B] bg-[#FFF9EC] p-2.5 space-y-2 text-xs">
                  ${lastPulseReport ? `<div class="rounded-lg bg-white border border-[#D5BF94] p-2 text-[11px] text-[#3A2618] leading-snug">${lastPulseReport}</div>` : ''}
                  <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    <button id="med-act-pulse" type="button" class="btn-soft py-2 rounded-xl text-[10.5px]">🖐️ Bắt Mạch</button>
                    <button id="med-act-checkup" type="button" class="btn-primary py-2 rounded-xl text-[10.5px]">🩺 Khám Bệnh</button>
                    <button id="med-act-brew" type="button" class="btn-gold py-2 rounded-xl text-[10.5px]">🍵 ${curPat.pregnant ? 'An Thai (-20)' : 'Thuốc Bổ (-25)'}</button>
                    <button id="med-act-all" type="button" class="btn-soft py-2 rounded-xl text-[10.5px]">🌿 Toàn Cung (-35)</button>
                  </div>
                </div>
              ` : ''}
            </div>
          `;
        } else if (curTab === 'seasonal') {
          const alreadySeason = state.lastSeasonTrip === `${state.year}_${seasonInfo.key}`;
          const elig = consorts.filter(c => !c.confined && !c.ill);
          const wps = getSeasonalMapWaypoints(seasonInfo.key);
          const wpsHtml = wps.map(wp => `
            <div class="tour-spot-btn" style="left:${wp.x}px; top:${wp.y}px; pointer-events:none;">
              <div class="text-base leading-none">${wp.icon}</div>
              <div class="font-royal text-[10.5px] font-extrabold text-[#5C1010] whitespace-nowrap">${escapeCloudHtml(wp.name)}</div>
              <div class="text-[8.5px] font-bold text-[#8B1E1E]">Ngày ${wp.day}</div>
            </div>
          `).join('');
          const escortChars = Array.from(selectedEscorts).map(id => getChar(id)).filter(Boolean);
          const startWp = wps[0] || { x: 185, y: 520 };
          const partyFaces = [emp, ...escortChars].filter(Boolean).slice(0, 4).map(ch => `
            <div class="portrait-box w-9 h-9 shrink-0" style="border-radius:999px;border:2px solid #FACC15;">${generatePortraitSVG(ch)}</div>
          `).join('');

          bodyHtml = `
            <div class="flex flex-wrap items-center justify-between gap-1.5 shrink-0">
              <div class="flex items-center gap-1">
                <button id="season-zoom-out" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-xs">−</button>
                <span id="season-zoom-label" class="text-xs font-bold text-[#8B1E1E] min-w-[40px] text-center">72%</span>
                <button id="season-zoom-in" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-xs">+</button>
                <button id="season-zoom-reset" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-xs">Đặt lại</button>
              </div>
              <span class="px-2.5 py-0.5 rounded-full bg-[#FFF7DF] text-[#8B1E1E] border border-[#C9A24B] text-[10.5px] font-bold">
                ${seasonInfo.icon} T${m} • ${escapeCloudHtml(seasonInfo.name)}
              </span>
            </div>

            <div id="season-map-viewport" class="tree-viewport manor-viewport">
              <div id="season-map-banner" class="map-travel-banner hidden"></div>
              <div id="season-map-canvas" class="seasonal-map-canvas">
                ${buildSeasonalMapSvg(seasonInfo.key)}
                ${wpsHtml}
                <canvas id="season-trail-canvas" width="1200" height="680" style="position:absolute;inset:0;width:1200px;height:680px;pointer-events:none;z-index:12;"></canvas>
                <div id="season-travel-party" class="map-travel-party ${isSeasonAnimating ? '' : 'hidden'}" style="left:${startWp.x}px; top:${startWp.y}px;">
                  <div class="flex items-center -space-x-2">${partyFaces}</div>
                  <div id="season-party-lbl" class="px-2 py-0.5 rounded-full bg-[#7F1D1D] text-[#FEF08A] border border-[#FACC15] text-[9.5px] font-extrabold whitespace-nowrap shadow">👑 Đoàn Ngự Giá</div>
                </div>
              </div>
            </div>

            <div class="rounded-xl border-2 border-[#C9A24B] bg-[#FFF9EC] p-2 shrink-0 space-y-1.5 text-xs">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                  ${emp ? `<div class="portrait-box w-8 h-8 shrink-0">${generatePortraitSVG(emp)}</div>` : ''}
                  <span class="text-[10.5px] font-bold text-[#5C4634]">Tháp tùng (<strong>${selectedEscorts.size}</strong>/4 • 40💰)</span>
                </div>
                <button id="hub-btn-start-season" type="button" class="btn-gold px-3.5 py-1.5 rounded-xl text-xs shrink-0" ${alreadySeason || isSeasonAnimating ? 'disabled style="opacity:0.55"' : ''}>
                  ${isSeasonAnimating ? '🚩 Đang khởi giá...' : (alreadySeason ? '✓ Đã hành lễ mùa này' : `${seasonInfo.icon} Khởi Hành`)}
                </button>
              </div>
              <div data-keep-scroll="season-escorts" class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                ${elig.length ? elig.map(c => {
                  const sel = selectedEscorts.has(c.id);
                  return `
                    <button type="button" class="flex items-center gap-1.5 pl-1 pr-2 py-1 rounded-xl border shrink-0 transition ${sel ? 'border-2 border-[#8B1E1E] bg-[#FFF3DA]' : 'border-[#D5BF94] bg-white'}" data-escort-pick="${c.id}">
                      <div class="portrait-box w-8 h-8 shrink-0" style="border-radius:0.5rem;">${generatePortraitSVG(c)}</div>
                      <div class="text-left leading-tight">
                        <div class="text-[10px] font-extrabold text-[#3A2618] whitespace-nowrap">${escapeCloudHtml(c.given)}</div>
                        <div class="text-[8.5px] text-[#765840] whitespace-nowrap">${escapeCloudHtml(c.rank)}</div>
                      </div>
                    </button>
                  `;
                }).join('') : '<span class="text-[10.5px] text-[#765840] italic">🌸 Chưa nạp phi tần — Hoàng thượng có thể khởi hành một mình.</span>'}
              </div>
              ${lastSeasonStory ? `<div class="rounded-lg bg-white border border-[#D5BF94] px-2.5 py-1.5 text-[11px] font-semibold text-[#8B1E1E]">${lastSeasonStory}</div>` : ''}
            </div>
          `;
        } else if (curTab === 'succession') {
          const princes = kids.filter(k => k.role === 'prince' && (k.age || 0) >= 12)
            .map(p => ({ p, score: calcPrinceSuccessionScore(p) }))
            .sort((a, b) => b.score - a.score);
          bodyHtml = `
            ${buildSuccessionStageSvg(princes)}
            <div data-keep-scroll="succ-list" class="space-y-1.5 max-h-[280px] overflow-y-auto pr-0.5">
              ${princes.length ? princes.map(({ p, score }, idx) => `
                <div class="rounded-xl border ${p.isCrownPrince ? 'border-2 border-[#B45309] bg-[#FFFBEB]' : 'border-[#D5BF94] bg-[#FFFDF8]'} p-2 flex items-center gap-2.5">
                  <div class="text-sm font-extrabold text-[#8B1E1E] w-6 text-center">#${idx + 1}</div>
                  <div class="portrait-box ${p.isCrownPrince ? 'crown-prince-box' : ''} w-11 h-11 shrink-0 cursor-pointer" data-hub-prof="${p.id}">${generatePortraitSVG(p)}</div>
                  <div class="min-w-0 flex-1 text-[10.5px]">
                    <div class="font-bold text-[#3A2618] truncate">${escapeCloudHtml(p.given || p.name)} (${p.age}t) ${p.isCrownPrince ? '👑' : ''}</div>
                    <div class="flex flex-wrap gap-1 mt-0.5 text-[9.5px] font-bold">
                      <span class="px-1.5 py-0.5 rounded bg-[#FEE2E2] text-[#8B1E1E]">⚔️ ${score}</span>
                      <span class="px-1.5 py-0.5 rounded bg-[#EFE3CE] text-[#5C4634]">Văn ${p.eduLit} • Võ ${p.eduMil} • Mưu ${p.eduPol}</span>
                    </div>
                  </div>
                  <div class="flex flex-col gap-1 shrink-0">
                    <button type="button" class="btn-gold px-2 py-0.5 rounded-lg text-[10px]" data-succ-boost="${p.id}">👍 Nâng</button>
                    <button type="button" class="btn-danger px-2 py-0.5 rounded-lg text-[10px]" data-succ-check="${p.id}">⚖️ Răn</button>
                  </div>
                </div>
              `).join('') : ''}
            </div>
          `;
        } else if (curTab === 'tour') {
          const toursThisYear = state.tourYear === state.year ? (state.tourCount || 0) : 0;
          const spots = getTourMapSpots();
          const curSpot = spots.find(s => s.id === selectedTourSpotId) || spots[0];
          const spotsHtml = spots.map(s => {
            const isSel = s.id === curSpot.id;
            return `
              <button type="button" class="tour-spot-btn ${isSel ? 'selected' : ''}" style="left:${s.x}px; top:${s.y}px;" data-tour-spot="${s.id}">
                <div class="text-base leading-none">${s.icon}</div>
                <div class="font-royal text-[11px] font-extrabold text-[#5C1010] whitespace-nowrap">${escapeCloudHtml(s.name)}</div>
                <div class="text-[9px] font-semibold text-[#765840] whitespace-nowrap">${escapeCloudHtml(s.shortTag)}</div>
                ${isSel && emp ? `<div class="mt-0.5 flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[#8B1E1E] text-[#FFEBA8] text-[8.5px] font-bold"><span>🎭</span><span>Đang chọn</span></div>` : ''}
              </button>
            `;
          }).join('');

          const compPool = [empress, ...consorts.filter(c => !c.confined && !c.ill && (!empress || c.id !== empress.id)), ...kids.filter(k => k.role === 'prince' && (k.age || 0) >= 14)].filter(Boolean);
          if (!compPool.some(x => x.id === selectedTourCompanionId)) selectedTourCompanionId = (compPool[0] && compPool[0].id) || '';
          const curComp = compPool.find(x => x.id === selectedTourCompanionId) || null;
          const tourPartyFaces = [emp, curComp].filter(Boolean).map(ch => `
            <div class="portrait-box w-10 h-10 shrink-0" style="border-radius:999px;border:2px solid #FACC15;">${generatePortraitSVG(ch)}</div>
          `).join('');

          bodyHtml = `
            <div class="flex flex-wrap items-center justify-between gap-1.5 shrink-0">
              <div class="flex items-center gap-1">
                <button id="tour-zoom-out" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-xs">−</button>
                <span id="tour-zoom-label" class="text-xs font-bold text-[#8B1E1E] min-w-[40px] text-center">74%</span>
                <button id="tour-zoom-in" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-xs">+</button>
                <button id="tour-zoom-reset" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-xs">Đặt lại</button>
              </div>
              <span class="px-2.5 py-0.5 rounded-full bg-[#FFF7DF] text-[#8B1E1E] border border-[#C9A24B] text-[10.5px] font-bold">
                🎭 Vi hành: ${toursThisYear}/3
              </span>
            </div>

            <div id="tour-map-viewport" class="tree-viewport manor-viewport">
              <div id="tour-map-banner" class="map-travel-banner hidden"></div>
              <div id="tour-map-canvas" class="tour-map-canvas">
                ${buildTourMapSvg()}
                ${spotsHtml}
                <canvas id="tour-trail-canvas" width="1200" height="700" style="position:absolute;inset:0;width:1200px;height:700px;pointer-events:none;z-index:12;"></canvas>
                <div id="tour-travel-party" class="map-travel-party ${isTourAnimating ? '' : 'hidden'}" style="left:140px; top:86px;">
                  <div class="flex items-center -space-x-2">${tourPartyFaces}</div>
                  <div id="tour-party-lbl" class="px-2 py-0.5 rounded-full bg-[#7F1D1D] text-[#FEF08A] border border-[#FACC15] text-[9.5px] font-extrabold whitespace-nowrap shadow">🎭 Cải Trang Xuất Cung</div>
                </div>
              </div>
            </div>

            <div class="rounded-xl border-2 border-[#C9A24B] bg-[#FFF9EC] p-2 shrink-0 space-y-1.5 text-xs">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2 min-w-0 flex-1">
                  <div class="flex items-center -space-x-2 shrink-0">
                    ${emp ? `<div class="portrait-box w-9 h-9" style="border-radius:999px;">${generatePortraitSVG(emp)}</div>` : ''}
                    ${curComp ? `<div class="portrait-box w-9 h-9" style="border-radius:999px;">${generatePortraitSVG(curComp)}</div>` : ''}
                  </div>
                  <div class="min-w-0 flex-1">
                    <div class="font-royal font-bold text-sm text-[#8B1E1E] truncate">${curSpot.icon} ${escapeCloudHtml(curSpot.name)}</div>
                    <div class="text-[10.5px] text-[#5C4634] truncate">${escapeCloudHtml(curSpot.desc)}</div>
                  </div>
                </div>
                <button id="hub-tour-go" type="button" class="btn-gold px-3.5 py-2 rounded-xl text-xs shrink-0" ${toursThisYear >= 3 || isTourAnimating ? 'disabled style="opacity:0.55"' : ''}>
                  ${isTourAnimating ? '🚶 Đang đi...' : (toursThisYear >= 3 ? '✓ Hết lượt' : '🎭 Khởi Hành (4 ngày)')}
                </button>
              </div>
              ${compPool.length ? `
                <div data-keep-scroll="tour-comp" class="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  <span class="text-[10px] font-bold text-[#765840] shrink-0">Đồng hành:</span>
                  ${compPool.slice(0, 10).map(ch => `
                    <button type="button" class="flex items-center gap-1 pl-1 pr-2 py-0.5 rounded-lg border shrink-0 ${ch.id === selectedTourCompanionId ? 'border-2 border-[#8B1E1E] bg-[#FFF3DA]' : 'border-[#D5BF94] bg-white'}" data-tour-comp="${ch.id}">
                      <div class="portrait-box w-6 h-6 shrink-0" style="border-radius:0.4rem;">${generatePortraitSVG(ch)}</div>
                      <span class="text-[10px] font-bold text-[#3A2618] whitespace-nowrap">${escapeCloudHtml(ch.given)}</span>
                    </button>
                  `).join('')}
                </div>
              ` : ''}
              ${lastTourStory ? `<div class="rounded-lg bg-white border border-[#D5BF94] p-2 text-[11px] text-[#3A2618] leading-snug">${lastTourStory}</div>` : ''}
            </div>
          `;
        }

        const isWideMapTab = (curTab === 'palace' || curTab === 'tour' || curTab === 'seasonal' || curTab === 'envoy');
        const titleMap = {
          palace: '🏯 Bản Đồ Hoàng Cung & Phân Cung',
          tour: '🎭 Bản Đồ Vi Hành Dân Gian',
          seasonal: `${seasonInfo.icon} Bản Đồ ${seasonInfo.name}`,
          envoy: '🐫 Bản Đồ Vạn Quốc Triều Cống'
        };
        openModal(
          titleMap[curTab] || '🏮 Nội Đình & Triều Dã',
          `
            <div class="royal-tabbar shrink-0" role="tablist">
              ${tabs.map(t => `<button type="button" class="royal-tab ${curTab === t.k ? 'active' : ''}" data-hub-tab="${t.k}">${t.l}</button>`).join('')}
            </div>
            <div class="${isWideMapTab ? 'flex-1 min-h-0 flex flex-col gap-1.5 overflow-hidden' : 'space-y-2.5 overflow-y-auto'}">${bodyHtml}</div>
          `,
          'imperial_life_hub'
        );

        const card = document.getElementById('modal-card');
        if (card) {
          card.classList.remove('manor-wide', 'kvk-hub-wide');
          if (isWideMapTab) card.classList.add('manor-wide');
          else card.classList.add('kvk-hub-wide');
        }

        if (curTab === 'palace') {
          bindPalaceMapPanZoom();
          if (keepPalacePos) applyPalaceMapTransform();
          else setTimeout(centerPalaceMapViewport, 20);
        } else if (curTab === 'tour') {
          const tCtl = bindGenericPanZoom({
            vpId: 'tour-map-viewport', cvId: 'tour-map-canvas', lblId: 'tour-zoom-label',
            zinId: 'tour-zoom-in', zoutId: 'tour-zoom-out', zrstId: 'tour-zoom-reset',
            contentW: 1200, contentH: 700,
            getState: () => ({ s: tourMapScale, x: tourMapX, y: tourMapY }),
            setState: (s, x, y) => { tourMapScale = s; tourMapX = x; tourMapY = y; },
            getCtrl: () => tourMapPanAbortCtrl, setCtrl: (c) => { tourMapPanAbortCtrl = c; }
          });
          if (keepPalacePos) tCtl.apply();
          else setTimeout(tCtl.center, 25);
        } else if (curTab === 'seasonal') {
          const sCtl = bindGenericPanZoom({
            vpId: 'season-map-viewport', cvId: 'season-map-canvas', lblId: 'season-zoom-label',
            zinId: 'season-zoom-in', zoutId: 'season-zoom-out', zrstId: 'season-zoom-reset',
            contentW: 1200, contentH: 680,
            getState: () => ({ s: seasonalMapScale, x: seasonalMapX, y: seasonalMapY }),
            setState: (s, x, y) => { seasonalMapScale = s; seasonalMapX = x; seasonalMapY = y; },
            getCtrl: () => seasonalMapPanAbortCtrl, setCtrl: (c) => { seasonalMapPanAbortCtrl = c; }
          });
          if (keepPalacePos) sCtl.apply();
          else setTimeout(sCtl.center, 25);
        } else if (curTab === 'envoy') {
          const eCtl = bindGenericPanZoom({
            vpId: 'envoy-map-viewport', cvId: 'envoy-map-canvas', lblId: 'envoy-zoom-label',
            zinId: 'envoy-zoom-in', zoutId: 'envoy-zoom-out', zrstId: 'envoy-zoom-reset',
            contentW: 1120, contentH: 560,
            getState: () => envoyMapState,
            setState: (s, x, y) => { envoyMapState = { s, x, y }; },
            getCtrl: () => envoyMapCtrl, setCtrl: (c) => { envoyMapCtrl = c; }
          });
          if (keepPalacePos) eCtl.apply();
          else setTimeout(eCtl.center, 25);
        }

        if (typeof bindAutoPillButtons === 'function') bindAutoPillButtons(() => renderHub(true));

        document.querySelectorAll('[data-hub-tab]').forEach(b => b.addEventListener('click', () => {
          curTab = b.dataset.hubTab;
          renderHub(false);
        }));
        document.querySelectorAll('[data-hub-prof]').forEach(b => b.addEventListener('click', (e) => {
          if (e.target.closest('[data-pal-move]')) return;
          openCharacterProfile(b.dataset.hubProf);
        }));
        document.querySelectorAll('[data-pal-move]').forEach(b => b.addEventListener('click', (e) => {
          e.stopPropagation();
          openConsortTitleAndPalaceModal(b.dataset.palMove, 'palace');
        }));

        document.getElementById('hub-auto-assign-palace')?.addEventListener('click', () => {
          const pPool = getPalaceNamePool();
          const usedT = new Set(getConsorts(true).map(x => x.consortTitle).filter(Boolean));
          getConsorts(true).forEach(c => {
            if (c.rank === 'Hoàng hậu') return;
            if (!c.palaceName) c.palaceName = rand(pPool.slice(0, 8));
            if (!c.consortTitle) {
              const av = CONSORT_TITLE_POOL.filter(t => !usedT.has(t));
              if (av.length) { c.consortTitle = rand(av); usedT.add(c.consortTitle); }
            }
          });
          addLog('🏯 Nội Vụ Phủ đã phân cung điện cư trú & ban phong hiệu cho toàn thể phi tần!');
          saveGame(); renderAll(); renderHub(true);
          showToast('🏯 Đã phân cung & ban phong hiệu cho lục cung!', true);
        });

        document.getElementById('hub-btn-run-exam')?.addEventListener('click', () => {
          if (runImperialSchoolExam(false)) renderHub(true);
        });

        document.querySelectorAll('[data-tutor-kid]').forEach(b => b.addEventListener('click', () => {
          const kid = getChar(b.dataset.tutorKid);
          if (!kid) return;
          ensureChildEducation(kid);
          kid.eduLit = clamp(kid.eduLit + randInt(3, 6));
          kid.eduMil = clamp(kid.eduMil + randInt(2, 5));
          kid.eduPol = clamp(kid.eduPol + randInt(3, 6));
          kid.favor = clamp((kid.favor || 50) + 4);
          saveGame(); renderAll(); renderHub(true);
          showToast(`📖 Đã đích thân chỉ dạy ${kid.given}!`, true);
        }));

        document.querySelectorAll('[data-envoy-node]').forEach(b => b.addEventListener('click', (e) => {
          e.stopPropagation();
          selectedEnvoyId = b.dataset.envoyNode;
          renderHub(true);
        }));
        document.querySelectorAll('[data-envoy-accept]').forEach(b => b.addEventListener('click', () => {
          if (acceptEnvoyGift(b.dataset.envoyAccept, false)) renderHub(true);
        }));

        document.querySelectorAll('[data-phy-pick]').forEach(b => b.addEventListener('click', () => {
          selectedPhysicianId = b.dataset.phyPick;
          renderHub(true);
        }));
        document.querySelectorAll('[data-pat-pick]').forEach(b => b.addEventListener('click', () => {
          selectedPatientId = b.dataset.patPick;
          lastPulseReport = '';
          renderHub(true);
        }));

        document.getElementById('med-act-pulse')?.addEventListener('click', () => {
          const ph = ensureCourtPhysicians().find(x => x.id === selectedPhysicianId) || ensureCourtPhysicians()[0];
          const pt = getChar(selectedPatientId);
          if (!pt) return;
          const diag = pt.ill
            ? 'Mạch tượng hư nhược, nhiễm phong hàn cần uống thuốc ngay!'
            : (pt.pregnant
              ? (pt.anThaiProtected ? 'Hỷ mạch ổn định, đã có thuốc An Thai bảo hộ!' : 'Hỷ mạch đang tượng hình, nên sớm sắc thuốc An Thai!')
              : ((pt.age || 20) >= 50 ? 'Khí huyết hơi suy do tuổi cao, nên sắc canh Nhân Sâm.' : 'Mạch tượng hòa hoãn, khí huyết sung mãn!'));
          lastPulseReport = `<strong>${escapeCloudHtml(ph.name)}</strong>: “${diag}”`;
          renderHub(true);
        });

        document.getElementById('med-act-checkup')?.addEventListener('click', () => {
          const ph = ensureCourtPhysicians().find(x => x.id === selectedPhysicianId) || ensureCourtPhysicians()[0];
          const pt = getChar(selectedPatientId);
          if (!pt) return;
          const wasIll = Boolean(pt.ill);
          pt.ill = false;
          pt.healthBonus = Math.min(25, (pt.healthBonus || 0) + 3);
          pt.favor = clamp((pt.favor || 50) + 4);
          lastPulseReport = wasIll
            ? `✅ Đã trị dứt điểm bệnh cho <strong>${escapeCloudHtml(pt.given || pt.name)}</strong>!`
            : `✅ Khám bệnh hằng ngày cho <strong>${escapeCloudHtml(pt.given || pt.name)}</strong> (+3❤️, +4 Sủng).`;
          addLog(`🩺 ${ph.name} khám bệnh cho ${pt.name}${wasIll ? ' (đã bình phục)' : ''}.`);
          saveGame(); renderAll(); renderHub(true);
          showToast(`🩺 Đã khám bệnh cho ${pt.given || pt.name}!`, true);
        });

        document.getElementById('med-act-brew')?.addEventListener('click', () => {
          const ph = ensureCourtPhysicians().find(x => x.id === selectedPhysicianId) || ensureCourtPhysicians()[0];
          const pt = getChar(selectedPatientId);
          if (!pt) return;
          const cost = pt.pregnant ? 20 : 25;
          if (state.treasury < cost) { showToast(`Không đủ ${cost} Ngân khố!`, true); return; }
          state.treasury -= cost;
          if (pt.pregnant) {
            pt.anThaiProtected = true;
            pt.favor = clamp((pt.favor || 50) + 6);
            lastPulseReport = `🍵 Đã sắc thang <strong>An Thai</strong> bảo hộ long thai cho <strong>${escapeCloudHtml(pt.given || pt.name)}</strong>!`;
            addLog(`🩺 ${ph.name} sắc thuốc An Thai cho ${pt.name}!`);
            showToast(`🍵 Đã sắc thuốc An Thai cho ${pt.given}!`, true);
          } else {
            pt.healthBonus = Math.min(25, (pt.healthBonus || 0) + 6);
            pt.ill = false;
            pt.favor = clamp((pt.favor || 50) + 5);
            lastPulseReport = `🍵 Sắc thang <strong>Nhân Sâm</strong> cho <strong>${escapeCloudHtml(pt.given || pt.name)}</strong> (+6❤️).`;
            addLog(`🍵 ${ph.name} sắc thuốc bổ Nhân Sâm cho ${pt.name}.`);
            showToast(`🍵 Đã sắc thuốc bổ cho ${pt.given || pt.name}!`, true);
          }
          saveGame(); renderAll(); renderHub(true);
        });

        document.getElementById('med-act-all')?.addEventListener('click', () => {
          if (state.treasury < 35) { showToast('Không đủ 35 Ngân khố!', true); return; }
          state.treasury -= 35;
          let cured = 0;
          getConsorts(true).forEach(c => {
            if (c.ill) { c.ill = false; cured++; }
            c.favor = clamp((c.favor || 50) + 3);
            if (c.pregnant) c.anThaiProtected = true;
          });
          state.morale = clamp((state.morale || 70) + 4);
          lastPulseReport = `🌿 Đã khám &amp; phát thuốc bổ toàn lục cung${cured ? ` (khỏi bệnh ${cured} vị)` : ''}!`;
          addLog('🌿 Thái Y Viện khám tổng quát & phát thuốc bổ toàn lục cung (+3 Sủng, +4 Dân tâm).');
          saveGame(); renderAll(); renderHub(true);
          showToast('🌿 Đã khám & phát thuốc bổ toàn lục cung!', true);
        });

        document.querySelectorAll('[data-escort-pick]').forEach(b => b.addEventListener('click', () => {
          const id = b.dataset.escortPick;
          if (selectedEscorts.has(id)) selectedEscorts.delete(id);
          else if (selectedEscorts.size < 4) selectedEscorts.add(id);
          else { showToast('Chỉ chọn tối đa 4 phi tần tháp tùng!', true); return; }
          renderHub(true);
        }));

        document.getElementById('hub-btn-start-season')?.addEventListener('click', () => {
          if (isSeasonAnimating) return;
          if (state.treasury < 40) { showToast('Ngân khố không đủ 40 lượng!', true); return; }
          state.treasury -= 40;
          state.lastSeasonTrip = `${state.year}_${seasonInfo.key}`;
          isSeasonAnimating = true;
          const btnS = document.getElementById('hub-btn-start-season');
          if (btnS) { btnS.disabled = true; btnS.textContent = '🚩 Đang khởi hành...'; }
          const partyEl = document.getElementById('season-travel-party');
          const bannerEl = document.getElementById('season-map-banner');
          const lblEl = document.getElementById('season-party-lbl');
          if (partyEl) partyEl.classList.remove('hidden');
          if (bannerEl) bannerEl.classList.remove('hidden');

          const wps = getSeasonalMapWaypoints(seasonInfo.key);
          const roadSvgPath = document.getElementById('season-road-path');
          const roadTotalLen = (roadSvgPath && typeof roadSvgPath.getTotalLength === 'function') ? roadSvgPath.getTotalLength() : 0;
          const sampleRoad = (t01) => {
            const clamped = Math.max(0, Math.min(1, t01));
            if (roadTotalLen > 0) {
              const pt = roadSvgPath.getPointAtLength(clamped * roadTotalLen);
              return { x: pt.x, y: pt.y };
            }
            const segs = Math.max(1, wps.length - 1);
            const raw = clamped * segs, i = Math.min(segs - 1, Math.floor(raw)), lt = raw - i;
            return { x: wps[i].x + (wps[i + 1].x - wps[i].x) * lt, y: wps[i].y + (wps[i + 1].y - wps[i].y) * lt };
          };
          const outDur = 3200, backDur = 2000, totalMs = outDur + backDur;
          const t0 = performance.now();
          if (seasonalAnimId) { try { cancelAnimationFrame(seasonalAnimId); } catch (e) {} }

          const stepSeason = (now) => {
            const cv = document.getElementById('season-trail-canvas');
            const pEl = document.getElementById('season-travel-party');
            if (!cv || !pEl || currentModalType !== 'imperial_life_hub' || curTab !== 'seasonal') {
              isSeasonAnimating = false;
              return;
            }
            const elap = now - t0;
            const prog = Math.min(1, elap / totalMs);
            const isReturning = elap >= outDur;
            const roadT = isReturning ? (1 - Math.min(1, (elap - outDur) / backDur)) : Math.min(1, elap / outDur);
            const curPt = sampleRoad(roadT);

            pEl.style.left = `${curPt.x}px`;
            pEl.style.top = `${curPt.y}px`;
            const wpIdx = Math.min(wps.length - 1, Math.floor(roadT * wps.length));
            const dayNum = isReturning ? 4 : Math.min(3, Math.floor(roadT * 3) + 1);
            if (bannerEl) bannerEl.textContent = isReturning ? '🏯 Ngày 4/4: Xa giá hồi cung!' : `${seasonInfo.icon} Ngày ${dayNum}/4: ${wps[wpIdx].name}`;
            if (lblEl) lblEl.textContent = isReturning ? '🏯 Đang hồi cung' : `👑 ${wps[wpIdx].name}`;

            const ctx = cv.getContext('2d');
            ctx.clearRect(0, 0, cv.width, cv.height);
            ctx.save();
            ctx.strokeStyle = isReturning ? '#4ADE80' : '#FACC15';
            ctx.lineWidth = 5;
            ctx.setLineDash([12, 8]);
            ctx.lineDashOffset = -(now * 0.05);
            ctx.beginPath();
            const steps = 48, tStart = isReturning ? 1 : 0, p0 = sampleRoad(tStart);
            ctx.moveTo(p0.x, p0.y);
            for (let k = 1; k <= steps; k++) {
              const q = sampleRoad(tStart + (roadT - tStart) * (k / steps));
              ctx.lineTo(q.x, q.y);
            }
            ctx.stroke();
            ctx.restore();

            if (prog < 1) {
              seasonalAnimId = requestAnimationFrame(stepSeason);
            } else {
              isSeasonAnimating = false;
              const picks = Array.from(selectedEscorts).map(id => getChar(id)).filter(Boolean);
              const pregNames = [];
              picks.forEach(c => {
                c.favor = clamp((c.favor || 50) + 12);
                c.prestige = clamp((c.prestige || 40) + 6);
                if (!c.pregnant && Math.random() < (seasonInfo.key === 'summer' ? 0.32 : 0.18)) {
                  c.pregnant = true;
                  pregNames.push(c.given);
                  addLog(`🌸 Tin vui tại ${seasonInfo.name}: ${c.name} bất ngờ hoài long thai!`);
                }
                ensureHistory(c);
                c.history.push(`Năm ${state.year}: Tháp tùng Hoàng thượng dự ${seasonInfo.name}.`);
              });
              if (seasonInfo.key === 'autumn') state.military = clamp((state.military || 70) + 6);
              if (seasonInfo.key === 'winter') state.haremTension = clamp((state.haremTension || 30) - 12);
              state.prestige = clamp((state.prestige || 75) + 5);
              lastSeasonStory = `${seasonInfo.icon} Hoàn tất <strong>${escapeCloudHtml(seasonInfo.name)}</strong> (+5👑${picks.length ? `, +12 Sủng cho ${picks.map(x => escapeCloudHtml(x.given)).join(', ')}` : ''}${pregNames.length ? ` • 🤰 Hỷ tín: ${pregNames.join(', ')}` : ''})`;
              addLog(`${seasonInfo.icon} Tổ chức ${seasonInfo.name}${picks.length ? ` cùng ${picks.map(x => x.given).join(', ')}` : ''}!`);
              saveGame(); renderAll(); renderHub(true);
              showToast(`${seasonInfo.icon} Xa giá đã hoàn tất ${seasonInfo.name}!`, true);
            }
          };
          seasonalAnimId = requestAnimationFrame(stepSeason);
        });

        document.querySelectorAll('[data-succ-boost]').forEach(b => b.addEventListener('click', () => {
          const p = getChar(b.dataset.succBoost);
          if (!p) return;
          p.extraFactionPower = (p.extraFactionPower || 0) + 10;
          p.prestige = clamp((p.prestige || 40) + 6);
          addLog(`👑 Hoàng thượng nâng đỡ Hoàng tử ${p.name} trên triều đường.`);
          saveGame(); renderAll(); renderHub(true);
          showToast(`👍 Đã nâng đỡ ${p.given}!`, true);
        }));

        document.querySelectorAll('[data-succ-check]').forEach(b => b.addEventListener('click', () => {
          const p = getChar(b.dataset.succCheck);
          if (!p) return;
          p.extraFactionPower = Math.max(-25, (p.extraFactionPower || 0) - 12);
          p.prestige = clamp((p.prestige || 40) - 6);
          addLog(`⚖️ Hoàng thượng răn đe Hoàng tử ${p.name} chớ kết bè tranh ngôi.`);
          saveGame(); renderAll(); renderHub(true);
          showToast(`⚖️ Đã răn đe ${p.given}!`, true);
        }));

        document.querySelectorAll('[data-tour-spot]').forEach(b => b.addEventListener('click', () => {
          if (isTourAnimating) return;
          selectedTourSpotId = b.dataset.tourSpot;
          renderHub(true);
        }));
        document.querySelectorAll('[data-tour-comp]').forEach(b => b.addEventListener('click', () => {
          if (isTourAnimating) return;
          selectedTourCompanionId = b.dataset.tourComp;
          renderHub(true);
        }));
        document.getElementById('hub-tour-go')?.addEventListener('click', () => {
          if (isTourAnimating) return;
          const curCnt = state.tourYear === state.year ? (state.tourCount || 0) : 0;
          if (curCnt >= 3) { showToast('Năm nay đã vi hành đủ 3 lần!', true); return; }
          state.tourYear = state.year;
          state.tourCount = curCnt + 1;
          isTourAnimating = true;
          const spot = getTourMapSpots().find(s => s.id === selectedTourSpotId) || getTourMapSpots()[0];
          const compObj = selectedTourCompanionId ? getChar(selectedTourCompanionId) : null;
          const btnGo = document.getElementById('hub-tour-go');
          if (btnGo) { btnGo.disabled = true; btnGo.textContent = '🚶 Đang vi hành...'; }
          const partyEl = document.getElementById('tour-travel-party');
          const bannerEl = document.getElementById('tour-map-banner');
          const lblEl = document.getElementById('tour-party-lbl');
          if (partyEl) partyEl.classList.remove('hidden');
          if (bannerEl) bannerEl.classList.remove('hidden');

          const outPts = getTourRoadRoute(spot.id);
          const retPts = outPts.slice().reverse();
          const goDur = 2100, stayDur = 1550, backDur = 1850;
          const t0 = performance.now();
          if (tourAnimId) { try { cancelAnimationFrame(tourAnimId); } catch (e) {} }

          const evalPoly = (pts, p) => {
            const lens = []; let total = 0;
            for (let k = 0; k < pts.length - 1; k++) { const d = Math.hypot(pts[k + 1].x - pts[k].x, pts[k + 1].y - pts[k].y); lens.push(d); total += d; }
            let target = Math.max(0, Math.min(1, p)) * total;
            for (let k = 0; k < lens.length; k++) {
              if (target <= lens[k] || k === lens.length - 1) {
                const lt = lens[k] > 0 ? Math.max(0, Math.min(1, target / lens[k])) : 1;
                return { x: pts[k].x + (pts[k + 1].x - pts[k].x) * lt, y: pts[k].y + (pts[k + 1].y - pts[k].y) * lt, i: k };
              }
              target -= lens[k];
            }
            return { x: pts[pts.length - 1].x, y: pts[pts.length - 1].y, i: Math.max(0, pts.length - 2) };
          };

          const stepTour = (now) => {
            const cv = document.getElementById('tour-trail-canvas');
            const pEl = document.getElementById('tour-travel-party');
            if (!cv || !pEl || currentModalType !== 'imperial_life_hub' || curTab !== 'tour') {
              isTourAnimating = false;
              return;
            }
            const elap = now - t0;
            const ctx = cv.getContext('2d');
            ctx.clearRect(0, 0, cv.width, cv.height);
            let pos = { x: 140, y: 86 };

            if (elap < goDur) {
              pos = evalPoly(outPts, elap / goDur);
              if (bannerEl) bannerEl.textContent = `🚶 Ngày 1/4: Hướng tới ${spot.name}...`;
              if (lblEl) lblEl.textContent = '🚶 Đang hành trình';
              ctx.save(); ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 4.5; ctx.setLineDash([12, 8]); ctx.lineDashOffset = -(elap * 0.05);
              ctx.beginPath(); ctx.moveTo(outPts[0].x, outPts[0].y);
              for (let k = 1; k <= pos.i; k++) ctx.lineTo(outPts[k].x, outPts[k].y);
              ctx.lineTo(pos.x, pos.y); ctx.stroke(); ctx.restore();
            } else if (elap < goDur + stayDur) {
              const sp = (elap - goDur) / stayDur;
              pos = { x: spot.x, y: spot.y };
              if (bannerEl) bannerEl.textContent = `${spot.icon} ${sp < 0.5 ? 'Ngày 2/4: Lắng nghe dân tình...' : 'Ngày 3/4: Bất ngờ gặp kỳ ngộ!'}`;
              if (lblEl) lblEl.textContent = `${spot.icon} ${spot.name}`;
              ctx.save(); ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 4;
              ctx.beginPath(); ctx.arc(spot.x, spot.y, 26 + Math.sin(elap * 0.01) * 14, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
            } else {
              pos = evalPoly(retPts, Math.min(1, (elap - goDur - stayDur) / backDur));
              if (bannerEl) bannerEl.textContent = '🏯 Ngày 4/4: Khởi giá hồi cung!';
              if (lblEl) lblEl.textContent = '🏯 Đang hồi cung';
              ctx.save(); ctx.strokeStyle = '#4ADE80'; ctx.lineWidth = 4.5; ctx.setLineDash([12, 8]); ctx.lineDashOffset = -(elap * 0.05);
              ctx.beginPath(); ctx.moveTo(retPts[0].x, retPts[0].y);
              for (let k = 1; k <= pos.i; k++) ctx.lineTo(retPts[k].x, retPts[k].y);
              ctx.lineTo(pos.x, pos.y); ctx.stroke(); ctx.restore();
            }

            pEl.style.left = `${pos.x}px`;
            pEl.style.top = `${pos.y}px`;

            if (elap < goDur + stayDur + backDur) {
              tourAnimId = requestAnimationFrame(stepTour);
            } else {
              isTourAnimating = false;
              if (compObj && compObj.alive) compObj.favor = clamp((compObj.favor || 50) + 6);
              const roll = Math.random();
              if ((spot.id === 'tour_market' || spot.id === 'tour_pier') && roll < 0.48) {
                const clan = rand(NOBLE_CLANS);
                const given = pickUniqueGivenName('female');
                const beauty = randInt(83, 99);
                const empNow = getEmperor();
                const folk = {
                  id: uid('folk'), clan, given, name: fmtFemale(clan, given),
                  gender: 'female', role: 'consort', rank: CONSORT_RANKS[1] || CONSORT_RANKS[0],
                  age: randInt(17, 21), trait: rand(['Ôn nhu', 'Vô tư', 'Túc trí', 'Hiền thục']),
                  beauty, peakBeauty: beauty, power: randInt(35, 65), favor: randInt(70, 88), prestige: 45,
                  alive: true, originalEmperorId: empNow ? empNow.id : null, palaceName: rand(getPalaceNamePool().slice(0, 8)),
                  headpieceVariant: Math.floor(Math.random() * 100000), outfitVariant: Math.floor(Math.random() * 100000), jewelVariant: Math.floor(Math.random() * 100000),
                  history: [`Năm ${state.year}: Kỳ ngộ tại ${spot.name}, nhập cung phong ${CONSORT_RANKS[1] || CONSORT_RANKS[0]}.`]
                };
                state.characters.push(folk);
                lastTourStory = `<div class="flex items-center gap-2"><div class="portrait-box w-11 h-11 shrink-0">${generatePortraitSVG(folk)}</div><div>🌸 Kỳ ngộ tại <strong>${escapeCloudHtml(spot.name)}</strong>: Đón <strong>${escapeCloudHtml(folk.name)}</strong> (Nhan ${beauty}) hồi cung!</div></div>`;
                addLog(`🎭 Vi hành ${spot.name}: Đón mỹ nhân dân gian ${folk.name} (Nhan sắc ${beauty}) nhập cung!`);
                showToast(`🎭 Kỳ ngộ! Đón ${folk.given} nhập cung!`, true);
              } else if (spot.id === 'tour_yamen') {
                state.treasury += 115; state.morale = clamp((state.morale || 70) + 8);
                lastTourStory = `⚖️ Thanh tra <strong>${escapeCloudHtml(spot.name)}</strong>: Bắt quan tham (<strong>+115💰, +8🙏</strong>)!`;
                addLog(`🎭 Vi hành ${spot.name}: Bắt quan tham (+115💰, +8🙏)!`);
                showToast('💰 Bắt quan tham! +115💰, +8🙏!', true);
              } else if (spot.id === 'tour_tea') {
                state.prestige = clamp((state.prestige || 75) + 8); state.morale = clamp((state.morale || 70) + 5);
                lastTourStory = `🍵 Đối ẩm tại <strong>${escapeCloudHtml(spot.name)}</strong>: Hiền tài hiến kế (<strong>+8👑, +5🙏</strong>)!`;
                addLog(`🎭 Vi hành ${spot.name}: Gặp danh sĩ hiến kế (+8👑, +5🙏).`);
                showToast('🍵 Gặp hiền tài! +8👑, +5🙏!', true);
              } else if (spot.id === 'tour_temple') {
                state.buddhaBlessing = (state.buddhaBlessing || 20) + 15;
                const empNow = getEmperor();
                if (empNow) empNow.healthBonus = Math.min(25, (empNow.healthBonus || 0) + 4);
                lastTourStory = `⛩️ Cầu phúc tại <strong>${escapeCloudHtml(spot.name)}</strong> (<strong>+15 Phúc khí, +4❤️</strong>)!`;
                addLog(`🎭 Vi hành ${spot.name}: Dâng hương cầu an (+15 Phúc khí, +4❤️).`);
                showToast('⛩️ +15 Phúc khí & +4❤️!', true);
              } else if (spot.id === 'tour_village') {
                state.morale = clamp((state.morale || 70) + 10); state.military = clamp((state.military || 70) + 5);
                lastTourStory = `🌾 Thăm hỏi <strong>${escapeCloudHtml(spot.name)}</strong>: An dân khuyến nông (<strong>+10🙏, +5⚔️</strong>)!`;
                addLog(`🎭 Vi hành ${spot.name}: An dân khuyến nông (+10🙏, +5⚔️).`);
                showToast('🌾 +10🙏, +5⚔️!', true);
              } else {
                state.treasury += 75; state.morale = clamp((state.morale || 70) + 6);
                lastTourStory = `⛵ Thị sát <strong>${escapeCloudHtml(spot.name)}</strong> (<strong>+75💰, +6🙏</strong>)!`;
                addLog(`🎭 Vi hành ${spot.name}: Thị sát thương thuyền (+75💰, +6🙏).`);
                showToast('⛵ +75💰, +6🙏!', true);
              }
              saveGame(); renderAll(); renderHub(true);
            }
          };
          tourAnimId = requestAnimationFrame(stepTour);
        });
      }

      renderHub(false);
    }

    // -------------------------------------------------------------------------
    // PHÒNG CHỤP ẢNH HOÀNG GIA (6 PHÔNG KIẾN TRÚC CHI TIẾT • KHUNG VÀNG • XUẤT PNG)
    // -------------------------------------------------------------------------
    const PHOTO_STUDIO_BGS = [
      { id: 'throne',  short: 'Chính Điện', name: '🏯 Chính Điện Hoàng Kim',   c1: '#5C1010', c2: '#9E1B1E', c3: '#2C0606', accent: '#FACC15', light: false },
      { id: 'garden',  short: 'Hoa Viên',   name: '🌸 Ngự Hoa Viên Hoa Đào',   c1: '#FDE8EE', c2: '#F9B8D0', c3: '#9D174D', accent: '#FFFDF8', light: true  },
      { id: 'snow',    short: 'Đêm Tuyết',  name: '❄️ Đêm Tuyết Hoàng Thành',  c1: '#0F172A', c2: '#1E3A5F', c3: '#091120', accent: '#E2E8F0', light: false },
      { id: 'lotus',   short: 'Hồ Sen',     name: '🪷 Hồ Sen Ánh Trăng',       c1: '#082F49', c2: '#0F4C5C', c3: '#042F2E', accent: '#FEF08A', light: false },
      { id: 'summer',  short: 'Sơn Thủy',   name: '⛰️ Hành Cung Sơn Thủy',     c1: '#14532D', c2: '#1E6B43', c3: '#062C1A', accent: '#FDE047', light: false },
      { id: 'wedding', short: 'Đại Hôn',    name: '🏮 Trướng Đỏ Đại Hôn',      c1: '#7F1D1D', c2: '#B91C1C', c3: '#450A0A', accent: '#FEF08A', light: false }
    ];

    function buildPhotoStudioBackdropSvg(bgId, accent) {
      if (bgId === 'throne') {
        return `
          <!-- Cột rồng son vàng hai bên -->
          <rect x="46" y="0" width="54" height="720" fill="#681010" stroke="#D4A93F" stroke-width="2.5"/>
          <rect x="1100" y="0" width="54" height="720" fill="#681010" stroke="#D4A93F" stroke-width="2.5"/>
          <path d="M54,100 Q92,150 54,200 T54,300 T54,400 T54,500 T54,600" fill="none" stroke="#FACC15" stroke-width="4" opacity="0.55"/>
          <path d="M1146,100 Q1108,150 1146,200 T1146,300 T1146,400 T1146,500 T1146,600" fill="none" stroke="#FACC15" stroke-width="4" opacity="0.55"/>
          <!-- Hào quang long ấn trung tâm & mái trần điện -->
          <path d="M100,0 L1100,0 L1060,54 L140,54 Z" fill="#450A0A" stroke="#FACC15" stroke-width="2" opacity="0.72"/>
          <circle cx="600" cy="360" r="300" fill="#FACC15" opacity="0.09"/>
          <circle cx="600" cy="360" r="245" fill="none" stroke="#FACC15" stroke-width="1.8" stroke-dasharray="10 8" opacity="0.32"/>
          <!-- Đôi đèn lồng cung đình -->
          <g transform="translate(172,115)"><line x1="0" y1="-115" x2="0" y2="-18" stroke="#FACC15" stroke-width="2.5"/><circle r="48" fill="#F59E0B" opacity="0.18"/><ellipse rx="24" ry="30" fill="#DC2626" stroke="#FEF08A" stroke-width="2.2"/><rect x="-14" y="-34" width="28" height="8" rx="3" fill="#B45309"/><rect x="-14" y="26" width="28" height="8" rx="3" fill="#B45309"/><line x1="0" y1="34" x2="0" y2="62" stroke="#FACC15" stroke-width="3"/></g>
          <g transform="translate(1028,115)"><line x1="0" y1="-115" x2="0" y2="-18" stroke="#FACC15" stroke-width="2.5"/><circle r="48" fill="#F59E0B" opacity="0.18"/><ellipse rx="24" ry="30" fill="#DC2626" stroke="#FEF08A" stroke-width="2.2"/><rect x="-14" y="-34" width="28" height="8" rx="3" fill="#B45309"/><rect x="-14" y="26" width="28" height="8" rx="3" fill="#B45309"/><line x1="0" y1="34" x2="0" y2="62" stroke="#FACC15" stroke-width="3"/></g>
          <!-- Bậc thềm thảm đỏ -->
          <rect x="100" y="612" width="1000" height="108" fill="#450A0A" opacity="0.65"/>
          <line x1="100" y1="612" x2="1100" y2="612" stroke="#FACC15" stroke-width="2" opacity="0.6"/>
        `;
      }
      if (bgId === 'garden') {
        let petals = '';
        for (let i = 0; i < 32; i++) {
          const sx = (i * 113 + 35) % 1160 + 20, sy = (i * 67 + 45) % 640 + 25;
          petals += `<ellipse cx="${sx}" cy="${sy}" rx="7.5" ry="3.8" transform="rotate(${(i * 37) % 180} ${sx} ${sy})" fill="${i % 2 ? '#FFF1F2' : '#F472B6'}" opacity="0.68"/>`;
        }
        return `
          <circle cx="960" cy="145" r="95" fill="#FFFDF8" opacity="0.45"/>
          <!-- Hồ sen & cầu đá vòm phía xa -->
          <path d="M0,565 Q300,525 600,558 T1200,545 L1200,720 L0,720 Z" fill="#0EA5E9" opacity="0.28"/>
          <path d="M120,575 Q240,510 360,575" fill="none" stroke="#991B1B" stroke-width="10" opacity="0.45"/>
          <!-- Đình bát giác bên phải -->
          <g transform="translate(1035,470)" opacity="0.58">
            <rect x="-46" y="-22" width="92" height="68" fill="#7F1D1D"/>
            <path d="M-74,-20 Q0,-86 74,-20 Z" fill="#B91C1C" stroke="#FACC15" stroke-width="2"/>
            <path d="M-50,-48 Q0,-98 50,-48 Z" fill="#D97706" stroke="#FEF08A" stroke-width="1.8"/>
          </g>
          <!-- Cành hoa đào rủ hai góc trên -->
          <path d="M0,85 Q140,115 245,195 M0,130 Q105,165 168,245 M1200,90 Q1060,120 960,198" stroke="#6B3E26" stroke-width="7" fill="none" stroke-linecap="round"/>
          <g fill="#F472B6"><circle cx="110" cy="112" r="22"/><circle cx="168" cy="142" r="20"/><circle cx="222" cy="182" r="18"/><circle cx="72" cy="165" r="19"/><circle cx="1090" cy="116" r="22"/><circle cx="1028" cy="148" r="20"/><circle cx="972" cy="184" r="18"/></g>
          <g fill="#FBCFE8"><circle cx="122" cy="105" r="14"/><circle cx="182" cy="135" r="13"/><circle cx="1075" cy="112" r="14"/><circle cx="1015" cy="142" r="13"/></g>
          ${petals}
        `;
      }
      if (bgId === 'snow') {
        let flakes = '';
        for (let i = 0; i < 48; i++) {
          const sx = (i * 97 + 30) % 1200, sy = (i * 53 + 25) % 690, sr = 1.8 + (i % 4);
          flakes += `<circle cx="${sx}" cy="${sy}" r="${sr}" fill="#FFFFFF" opacity="${(0.32 + (i % 5) * 0.12).toFixed(2)}"/>`;
        }
        return `
          <circle cx="1020" cy="128" r="68" fill="#FEF9C3" opacity="0.22"/>
          <circle cx="1020" cy="128" r="44" fill="#FEF9C3" opacity="0.88"/>
          <!-- Mái cung tuyết phủ hai bên -->
          <g opacity="0.82">
            <path d="M0,520 Q160,445 340,515 L340,720 L0,720 Z" fill="#1E293B"/>
            <path d="M0,520 Q160,445 340,515" fill="none" stroke="#F8FAFC" stroke-width="10"/>
            <path d="M860,515 Q1040,445 1200,520 L1200,720 L860,720 Z" fill="#1E293B"/>
            <path d="M860,515 Q1040,445 1200,520" fill="none" stroke="#F8FAFC" stroke-width="10"/>
          </g>
          <circle cx="165" cy="548" r="34" fill="#F97316" opacity="0.28"/><circle cx="165" cy="548" r="11" fill="#EF4444" stroke="#FEF08A" stroke-width="2"/>
          <circle cx="1035" cy="548" r="34" fill="#F97316" opacity="0.28"/><circle cx="1035" cy="548" r="11" fill="#EF4444" stroke="#FEF08A" stroke-width="2"/>
          ${flakes}
        `;
      }
      if (bgId === 'lotus') {
        return `
          <circle cx="600" cy="135" r="120" fill="#FEF08A" opacity="0.14"/>
          <circle cx="600" cy="135" r="56" fill="#FEF9C3" opacity="0.85"/>
          <ellipse cx="600" cy="640" rx="540" ry="72" fill="#0EA5E9" opacity="0.22"/>
          <g fill="#15803D" opacity="0.72"><ellipse cx="180" cy="625" rx="46" ry="16"/><ellipse cx="320" cy="650" rx="38" ry="13"/><ellipse cx="890" cy="648" rx="42" ry="14"/><ellipse cx="1035" cy="622" rx="48" ry="16"/></g>
          <g fill="#F472B6"><circle cx="180" cy="614" r="14"/><circle cx="1035" cy="610" r="15"/><circle cx="890" cy="638" r="12"/></g>
          <g fill="#FEF08A" opacity="0.78"><circle cx="115" cy="95" r="2.2"/><circle cx="235" cy="68" r="2.5"/><circle cx="385" cy="108" r="2"/><circle cx="835" cy="82" r="2.4"/><circle cx="975" cy="112" r="2"/><circle cx="1095" cy="76" r="2.6"/></g>
        `;
      }
      if (bgId === 'summer') {
        return `
          <circle cx="980" cy="135" r="88" fill="#FDE047" opacity="0.22"/>
          <path d="M0,455 Q195,255 390,410 Q595,235 815,395 Q1015,245 1200,380 L1200,720 L0,720 Z" fill="#064E3B" opacity="0.58"/>
          <path d="M0,520 Q260,365 520,490 Q810,360 1200,480 L1200,720 L0,720 Z" fill="#065F46" opacity="0.68"/>
          <ellipse cx="300" cy="485" rx="220" ry="30" fill="#FFFDF5" opacity="0.14"/>
          <ellipse cx="900" cy="465" rx="250" ry="34" fill="#FFFDF5" opacity="0.14"/>
        `;
      }
      // wedding
      return `
        <path d="M0,0 L280,0 Q200,260 110,420 Q60,540 0,720 Z" fill="#680E0E" stroke="#FACC15" stroke-width="2.5" opacity="0.88"/>
        <path d="M1200,0 L920,0 Q1000,260 1090,420 Q1140,540 1200,720 Z" fill="#680E0E" stroke="#FACC15" stroke-width="2.5" opacity="0.88"/>
        <circle cx="600" cy="360" r="250" fill="#FACC15" opacity="0.1"/>
        <text x="600" y="425" text-anchor="middle" font-family="Georgia,serif" font-size="220" font-weight="900" fill="#FACC15" opacity="0.12">囍</text>
        <g transform="translate(155,585)"><rect x="-14" y="-65" width="28" height="90" rx="5" fill="#DC2626" stroke="#FEF08A" stroke-width="2"/><path d="M0,-98 Q12,-76 0,-64 Q-12,-76 0,-98 Z" fill="#FDE047"/><circle cx="0" cy="-78" r="24" fill="#FEF08A" opacity="0.28"/></g>
        <g transform="translate(1045,585)"><rect x="-14" y="-65" width="28" height="90" rx="5" fill="#DC2626" stroke="#FEF08A" stroke-width="2"/><path d="M0,-98 Q12,-76 0,-64 Q-12,-76 0,-98 Z" fill="#FDE047"/><circle cx="0" cy="-78" r="24" fill="#FEF08A" opacity="0.28"/></g>
      `;
    }

    function buildRoyalPhotoCompositeSvg(chars, bgObj, titleText, showLabels = true) {
      const W = 1200, H = 720;
      const n = Math.max(1, chars.length);
      const cardW = n <= 3 ? 284 : (n === 4 ? 236 : 198);
      const gap = n <= 3 ? 38 : (n === 4 ? 26 : 18);
      const totalW = n * cardW + (n - 1) * gap;
      const startX = Math.round((W - totalW) / 2);
      const cardY = 172;
      const dynLabel = isVN() ? `${getVnDynastyName()} (${getVnCountryName()})` : getTqDynastyName();
      const dateStr = formatAncientDateHeader();
      const titleCol = bgObj.light ? '#7A1212' : '#FFF8DC';
      const subCol = bgObj.light ? '#831843' : '#FFEBA8';

      const cardsSvg = chars.map((c, idx) => {
        const x = startX + idx * (cardW + gap);
        const rawSvg = generatePortraitSVG(c);
        const innerMatch = rawSvg.match(/<svg[^>]*>([\s\S]*)<\/svg>/i);
        const inner = innerMatch ? innerMatch[1] : '';
        const roleTagRaw = c.consortTitle && c.rank !== 'Hoàng hậu' ? `${c.consortTitle} ${c.rank}` : (c.rank || '');
        const cleanName = String(c.name || '').replace(/\(\s+/g, '(').replace(/\s+\)/g, ')').trim();
        const nameFs = cleanName.length > 24 ? (n >= 5 ? 11.5 : 13) : (cleanName.length > 18 ? (n >= 5 ? 12.5 : 14) : (n >= 5 ? 13.5 : 16));
        const roleFs = n >= 5 ? 11 : 12.5;
        const labelH = showLabels ? 68 : 0;
        const fullH = cardW + labelH;
        return `
          <g transform="translate(${x}, ${cardY})">
            <rect x="-5" y="4" width="${cardW + 10}" height="${fullH + 10}" rx="22" fill="#000000" opacity="0.28"/>
            <rect x="-5" y="-5" width="${cardW + 10}" height="${fullH + 10}" rx="21" fill="url(#psGoldFrame)"/>
            <rect x="0" y="0" width="${cardW}" height="${fullH}" rx="16" fill="#FFFDF8"/>
            <svg x="0" y="0" width="${cardW}" height="${cardW}" viewBox="0 0 120 120">${inner}</svg>
            ${showLabels ? `
              <rect x="0" y="${cardW}" width="${cardW}" height="${labelH}" rx="0" fill="#FFF8EB"/>
              <path d="M0,${cardW + labelH - 16} L0,${cardW + labelH} L16,${cardW + labelH} Z" fill="#FFF8EB" opacity="0"/>
              <line x1="14" y1="${cardW}" x2="${cardW - 14}" y2="${cardW}" stroke="#C9A24B" stroke-width="1.6"/>
              <text x="${cardW / 2}" y="${cardW + 27}" text-anchor="middle" font-family="Georgia, serif" font-size="${nameFs}" font-weight="800" fill="#7A1212">${escapeCloudHtml(cleanName)}</text>
              <text x="${cardW / 2}" y="${cardW + 49}" text-anchor="middle" font-family="sans-serif" font-size="${roleFs}" font-weight="700" fill="#5C4634">${escapeCloudHtml(roleTagRaw)}</text>
            ` : ''}
            <rect x="0" y="0" width="${cardW}" height="${fullH}" rx="16" fill="none" stroke="#D4A93F" stroke-width="1.5"/>
          </g>
        `;
      }).join('');

      return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
        <defs>
          <linearGradient id="psBgGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${bgObj.c1}"/><stop offset="55%" stop-color="${bgObj.c2}"/><stop offset="100%" stop-color="${bgObj.c3}"/>
          </linearGradient>
          <linearGradient id="psGoldFrame" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FEF9C3"/><stop offset="50%" stop-color="#EAB308"/><stop offset="100%" stop-color="#B45309"/>
          </linearGradient>
        </defs>
        <rect width="${W}" height="${H}" fill="url(#psBgGrad)"/>
        ${buildPhotoStudioBackdropSvg(bgObj.id, bgObj.accent)}
        <rect x="16" y="16" width="${W - 32}" height="${H - 32}" rx="24" fill="none" stroke="${bgObj.accent}" stroke-width="3.2" opacity="0.85"/>
        <rect x="26" y="26" width="${W - 52}" height="${H - 52}" rx="18" fill="none" stroke="${bgObj.accent}" stroke-width="1.2" opacity="0.52"/>
        <!-- Ngự Ấn Đỏ góc phải dưới -->
        <g transform="translate(1118,644)">
          <rect x="-26" y="-26" width="52" height="52" rx="6" fill="#991B1B" stroke="#FEF08A" stroke-width="2" opacity="0.9"/>
          <text x="0" y="-4" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="900" fill="#FEF9C3">NGỰ</text>
          <text x="0" y="14" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="900" fill="#FEF9C3">ẢNH</text>
        </g>
        <text x="600" y="76" text-anchor="middle" font-family="Georgia, serif" font-size="34" font-weight="800" fill="${titleCol}">${escapeCloudHtml(titleText || `HOÀNG TRIỀU ${dynLabel.toUpperCase()}`)}</text>
        <text x="600" y="114" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="700" fill="${subCol}">${escapeCloudHtml(dynLabel)} • ${escapeCloudHtml(dateStr)}</text>
        ${cardsSvg}
        <text x="600" y="${H - 38}" text-anchor="middle" font-family="Georgia, serif" font-size="14" font-weight="700" fill="${subCol}" opacity="0.9">✦ Hoàng Triều Gia Phả — Lưu Ảnh Kỷ Niệm Hoàng Gia ✦</text>
      </svg>`;
    }

    function openRoyalPhotoStudioModal() {
      if (!state) return;
      const emp = getEmperor();
      const empress = getEmpress();
      const defaultIds = [];
      if (emp) defaultIds.push(emp.id);
      if (empress) defaultIds.push(empress.id);
      if (defaultIds.length < 2) {
        getConsorts(true).slice(0, 2).forEach(x => { if (!defaultIds.includes(x.id)) defaultIds.push(x.id); });
      }
      const pickedIds = new Set(defaultIds.slice(0, 5));
      let bgId = PHOTO_STUDIO_BGS[0].id;
      let showLabels = true;
      let customTitle = `HOÀNG TRIỀU ${(isVN() ? getVnDynastyName() : getTqDynastyName()).toUpperCase()}`;

      function renderStudio() {
        const bgObj = PHOTO_STUDIO_BGS.find(b => b.id === bgId) || PHOTO_STUDIO_BGS[0];
        const pickedChars = Array.from(pickedIds).map(id => getChar(id)).filter(Boolean);
        const allPool = state.characters.filter(c => c.role !== 'family_member').slice(0, 48);
        const svgPreview = buildRoyalPhotoCompositeSvg(pickedChars.length ? pickedChars : [emp].filter(Boolean), bgObj, customTitle, showLabels);

        openModal(
          '📸 Phòng Chụp Ảnh Hoàng Gia',
          `
            <div class="rounded-xl overflow-hidden border-2 border-[#C9A24B] shadow-md bg-[#1A0D0D] flex justify-center">
              <div id="ps-preview-wrap" class="w-full" style="aspect-ratio: 1200 / 720; max-height: 335px; max-width: 558px;">${svgPreview.replace('<svg ', '<svg style="width:100%;height:100%;display:block;" ')}</div>
            </div>

            <div class="space-y-2 text-xs">
              <div class="flex flex-wrap items-center gap-1.5">
                <input id="ps-title-inp" type="text" maxlength="44" value="${escapeCloudHtml(customTitle)}" class="flex-1 min-w-[160px] px-2.5 py-1.5 rounded-xl border border-[#C9A24B] bg-white text-xs font-bold text-[#3A2618]" placeholder="Tiêu đề ảnh..." />
                <button type="button" data-ps-preset="couple" class="btn-soft px-2 py-1.5 rounded-lg text-[10px]">👑 Đế Hậu</button>
                <button type="button" data-ps-preset="family" class="btn-soft px-2 py-1.5 rounded-lg text-[10px]">👨‍👩‍👧 Hoàng Gia</button>
                <button type="button" data-ps-preset="harem" class="btn-soft px-2 py-1.5 rounded-lg text-[10px]">🌸 Lục Cung</button>
                <button type="button" data-ps-preset="court" class="btn-soft px-2 py-1.5 rounded-lg text-[10px]">🏛️ Triều Thần</button>
              </div>
              <div class="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                ${PHOTO_STUDIO_BGS.map(b => `
                  <button type="button" class="flex items-center justify-center gap-1 px-1.5 py-1.5 rounded-xl text-[10px] font-bold border transition ${bgId === b.id ? 'border-2 border-[#FACC15] ring-1 ring-[#8B1E1E] text-[#FFFDF5]' : 'border-[#D5BF94] text-[#3A2618] bg-[#FFFDF8]'}" style="${bgId === b.id ? `background:linear-gradient(135deg,${b.c1},${b.c2});color:${b.light ? '#7A1212' : '#FEF9C3'};` : ''}" data-ps-bg="${b.id}">
                    <span>${b.name.split(' ')[0]}</span><span class="truncate">${b.short}</span>
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="space-y-1">
              <div class="flex items-center justify-between text-[11px]">
                <span class="font-bold text-[#8B1E1E]">Nhân vật (${pickedIds.size}/5)</span>
                <label class="inline-flex items-center gap-1 text-[10.5px] text-[#5C4634] cursor-pointer">
                  <input id="ps-lbl-chk" type="checkbox" ${showLabels ? 'checked' : ''} /> Hiện tên &amp; vị phân
                </label>
              </div>
              <div data-keep-scroll="ps-chars" class="grid grid-cols-3 sm:grid-cols-4 gap-1.5 max-h-[145px] overflow-y-auto pr-0.5">
                ${allPool.map(c => {
                  const sel = pickedIds.has(c.id);
                  return `
                    <button type="button" class="flex items-center gap-1.5 p-1 rounded-lg border text-left ${sel ? 'border-2 border-[#8B1E1E] bg-[#FFF3DA]' : 'border-[#D5BF94] bg-[#FFFDF8]'}" data-ps-char="${c.id}">
                      <div class="portrait-box w-8 h-8 shrink-0">${generatePortraitSVG(c)}</div>
                      <div class="min-w-0 flex-1">
                        <div class="text-[10px] font-bold text-[#3A2618] truncate">${escapeCloudHtml(c.given || c.name)}</div>
                        <div class="text-[8.5px] text-[#765840] truncate">${escapeCloudHtml(c.rank)}</div>
                      </div>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <button id="ps-btn-download" type="button" class="w-full btn-gold py-2.5 rounded-xl text-xs font-extrabold">📥 Tải Ảnh PNG Hoàng Gia (1200×720)</button>
          `,
          'photo_studio'
        );

        const card = document.getElementById('modal-card');
        if (card) { card.classList.remove('manor-wide'); card.classList.add('kvk-hub-wide'); }

        document.getElementById('ps-title-inp')?.addEventListener('input', (e) => {
          customTitle = e.target.value;
          const wrap = document.getElementById('ps-preview-wrap');
          const bgO = PHOTO_STUDIO_BGS.find(b => b.id === bgId) || PHOTO_STUDIO_BGS[0];
          const pCh = Array.from(pickedIds).map(id => getChar(id)).filter(Boolean);
          if (wrap) wrap.innerHTML = buildRoyalPhotoCompositeSvg(pCh.length ? pCh : [emp].filter(Boolean), bgO, customTitle, showLabels).replace('<svg ', '<svg style="width:100%;height:100%;display:block;" ');
        });
        document.getElementById('ps-lbl-chk')?.addEventListener('change', (e) => { showLabels = e.target.checked; renderStudio(); });
        document.querySelectorAll('[data-ps-bg]').forEach(b => b.addEventListener('click', () => { bgId = b.dataset.psBg; renderStudio(); }));
        document.querySelectorAll('[data-ps-preset]').forEach(b => b.addEventListener('click', () => {
          const mode = b.dataset.psPreset;
          const list = [];
          const eNow = getEmperor(), qNow = getEmpress();
          if (mode === 'couple') {
            if (eNow) list.push(eNow);
            if (qNow) list.push(qNow);
            else getConsorts(true).slice(0, 1).forEach(x => list.push(x));
          } else if (mode === 'family') {
            if (eNow) list.push(eNow);
            if (qNow) list.push(qNow);
            getChildren().slice(0, 3).forEach(x => list.push(x));
          } else if (mode === 'harem') {
            if (eNow) list.push(eNow);
            getConsorts(true).slice(0, 4).forEach(x => list.push(x));
          } else if (mode === 'court') {
            if (eNow) list.push(eNow);
            getMinisters().slice(0, 4).forEach(x => list.push(x));
          }
          if (list.length) {
            pickedIds.clear();
            list.slice(0, 5).forEach(x => pickedIds.add(x.id));
            renderStudio();
          }
        }));
        document.querySelectorAll('[data-ps-char]').forEach(b => b.addEventListener('click', () => {
          const id = b.dataset.psChar;
          if (pickedIds.has(id)) {
            if (pickedIds.size > 1) pickedIds.delete(id);
          } else if (pickedIds.size < 5) {
            pickedIds.add(id);
          } else {
            showToast('Tối đa 5 nhân vật trên một khung ảnh!', true);
            return;
          }
          renderStudio();
        }));

        document.getElementById('ps-btn-download')?.addEventListener('click', () => {
          const bgO = PHOTO_STUDIO_BGS.find(b => b.id === bgId) || PHOTO_STUDIO_BGS[0];
          const pCh = Array.from(pickedIds).map(id => getChar(id)).filter(Boolean);
          const finalSvg = buildRoyalPhotoCompositeSvg(pCh.length ? pCh : [emp].filter(Boolean), bgO, customTitle, showLabels);
          const svgBlob = new Blob([finalSvg], { type: 'image/svg+xml;charset=utf-8' });
          const url = URL.createObjectURL(svgBlob);
          const img = new Image();
          img.onload = () => {
            try {
              const canvas = document.createElement('canvas');
              canvas.width = 1200; canvas.height = 720;
              const ctx = canvas.getContext('2d');
              ctx.drawImage(img, 0, 0, 1200, 720);
              URL.revokeObjectURL(url);
              const pngUrl = canvas.toDataURL('image/png');
              const a = document.createElement('a');
              a.href = pngUrl;
              a.download = `HoangTrieuGiaPha-${Date.now()}.png`;
              document.body.appendChild(a); a.click(); document.body.removeChild(a);
              showToast('📸 Đã tải ảnh PNG Hoàng Gia thành công!', true);
            } catch (err) {
              URL.revokeObjectURL(url);
              showToast('Không thể xuất PNG trên trình duyệt này.', true);
            }
          };
          img.onerror = () => { URL.revokeObjectURL(url); showToast('Lỗi dựng ảnh PNG!', true); };
          img.src = url;
        });
      }

      renderStudio();
    }

    // -------------------------------------------------------------------------
    // A. BẢN ĐỒ CHÂU PHỦ & DẸP LOẠN (PVE) — SVG ĐỊA HÌNH NÚI SÔNG ĐỒI CỎ CHI TIẾT
    // -------------------------------------------------------------------------
    function ensurePveProvinces() {
      if (!state) return [];
      const vn = isVN();
      const lore = getDynastyLore();
      if (!Array.isArray(state.pveProvinces) || state.pveProvinces.length < 7) {
        state.pveProvinces = [
          { id: 'prov_cap',  name: lore.capitalName, x: 630, y: 360, isCapital: true,  rebel: false, rebelName: '', power: 0, rewardSilver: 0, terrain: 'Hoàng Thành' },
          { id: 'prov_n',    name: vn ? 'Ải Bắc Quan Ngoại'     : 'Bắc Cương Nhạn Môn Quan', x: 620, y: 125, isCapital: false, rebel: false, rebelName: '', power: 68, rewardSilver: 145, terrain: 'Núi tuyết & Ải đá' },
          { id: 'prov_nw',   name: vn ? 'Tây Bắc Sơn Cước'      : 'Tây Vực Ngọc Môn Quan',   x: 245, y: 185, isCapital: false, rebel: true,  rebelName: 'Giặc Thảo Khấu Biên Ải', power: 64, rewardSilver: 135, terrain: 'Hoang mạc & Núi cao' },
          { id: 'prov_sw',   name: vn ? 'Tây Nguyên Đại Ngàn'   : 'Ba Thục Hiểm Trở',        x: 255, y: 545, isCapital: false, rebel: false, rebelName: '', power: 66, rewardSilver: 130, terrain: 'Rừng rậm & Đồi núi' },
          { id: 'prov_ne',   name: vn ? 'Đông Bắc Hải Ải'       : 'Liêu Đông Thiết Thành',   x: 1005, y: 190, isCapital: false, rebel: false, rebelName: '', power: 72, rewardSilver: 155, terrain: 'Đồi thông & Biển Bắc' },
          { id: 'prov_se',   name: vn ? 'Hải Phòng Cửa Biển'    : 'Giang Nam Thủy Trấn',     x: 1010, y: 525, isCapital: false, rebel: false, rebelName: '', power: 62, rewardSilver: 140, terrain: 'Sông lớn & Đồng bằng' },
          { id: 'prov_s',    name: vn ? 'Nam Bộ Phú Quý'        : 'Lĩnh Nam Biên Thùy',      x: 640, y: 635, isCapital: false, rebel: false, rebelName: '', power: 65, rewardSilver: 135, terrain: 'Đồng cỏ & Sông ngòi' }
        ];
      } else if (state.pveProvinces[0] && state.pveProvinces[0].isCapital) {
        state.pveProvinces[0].name = lore.capitalName;
      }
      return state.pveProvinces;
    }

    function buildPveTerrainSvg() {
      const lore = getDynastyLore();
      const mtn = (x, y, s, cL, cR, snow = false) => `<g transform="translate(${x},${y}) scale(${s})">
        <ellipse cx="6" cy="24" rx="58" ry="15" fill="#1E3A2F" opacity="0.22"/>
        <polygon points="0,-66 -60,24 60,24" fill="${cL}" stroke="#2F4F3E" stroke-width="1.4"/>
        <polygon points="0,-66 4,24 60,24" fill="${cR}"/>
        <polygon points="0,-66 -18,-10 -60,24 4,24" fill="#FFFFFF" opacity="0.1"/>
        ${snow ? '<polygon points="0,-66 -21,-34 -9,-26 0,-36 10,-25 22,-34" fill="#F8FAFC"/><polygon points="0,-66 10,-25 22,-34" fill="#CBD5E1" opacity="0.72"/>' : ''}
      </g>`;
      const pine = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
        <ellipse cx="2" cy="10" rx="10" ry="3.5" fill="#14532D" opacity="0.24"/>
        <rect x="-2" y="2" width="4" height="8" fill="#6B4423"/>
        <polygon points="0,-21 -11,-4 11,-4" fill="#15803D"/>
        <polygon points="0,-12 -14,3 14,3" fill="#166534"/>
        <polygon points="0,-21 0,-4 11,-4" fill="#4ADE80" opacity="0.4"/>
      </g>`;
      const blossom = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
        <rect x="-2" y="1" width="4" height="9" fill="#6B3E26"/>
        <circle cx="-6" cy="-5" r="8.5" fill="#F472B6"/><circle cx="6" cy="-4" r="8.5" fill="#FB7185"/><circle cx="0" cy="-12" r="9.5" fill="#FBCFE8"/>
      </g>`;
      const maple = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
        <rect x="-2" y="1" width="4" height="9" fill="#5C3A21"/>
        <circle cx="-6" cy="-5" r="8.5" fill="#DC2626"/><circle cx="6" cy="-4" r="8.5" fill="#EA580C"/><circle cx="0" cy="-12" r="9.5" fill="#F59E0B"/>
      </g>`;
      const village = (x, y, roof = '#8B1E1E') => `<g transform="translate(${x},${y})">
        <rect x="-24" y="0" width="22" height="14" fill="#FFF8EB" stroke="#78350F" stroke-width="1.1"/>
        <polygon points="-28,1 -13,-10 2,1" fill="${roof}" stroke="#FEF08A" stroke-width="1"/>
        <rect x="4" y="5" width="20" height="13" fill="#FEF3C7" stroke="#78350F" stroke-width="1.1"/>
        <polygon points="0,6 14,-4 28,6" fill="#B45309" stroke="#FEF08A" stroke-width="1"/>
      </g>`;
      const tower = (x, y) => `<g transform="translate(${x},${y})">
        <rect x="-10" y="-12" width="20" height="20" rx="2" fill="#57534E" stroke="#E7E5E4" stroke-width="1.2"/>
        <rect x="-12" y="-16" width="24" height="5" fill="#44403C"/>
        <line x1="0" y1="-16" x2="0" y2="-28" stroke="#FEF08A" stroke-width="1.5"/>
        <polygon points="0,-28 12,-24 0,-20" fill="#DC2626"/>
      </g>`;
      const ship = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><g class="tour-boat-bob">
        <path d="M-22,4 Q0,14 22,4 L15,12 L-15,12 Z" fill="#7C2D12" stroke="#FACC15" stroke-width="1"/>
        <line x1="0" y1="-28" x2="0" y2="5" stroke="#451A03" stroke-width="1.8"/>
        <path d="M1,-26 Q18,-13 15,3 L1,3 Z" fill="#FFFDF5" stroke="#C9A24B" stroke-width="1.2"/>
        <path d="M-1,-19 Q-13,-10 -10,3 L-1,3 Z" fill="#FEF3C7" stroke="#C9A24B" stroke-width="1"/>
      </g></g>`;
      const cloud = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})" opacity="0.54"><g class="emp-cloud">
        <ellipse cx="0" cy="0" rx="38" ry="12" fill="#FFFFFF"/><ellipse cx="-18" cy="-5" rx="20" ry="9" fill="#FFFFFF"/><ellipse cx="18" cy="-4" rx="22" ry="9" fill="#FFFFFF"/>
      </g></g>`;

      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1260 760" width="1260" height="760" style="position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;">
        <defs>
          <linearGradient id="pveMeadow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#DCEFB6"/><stop offset="45%" stop-color="#ADD87E"/><stop offset="100%" stop-color="#80B75C"/>
          </linearGradient>
          <radialGradient id="pveDesert" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FDE68A" stop-opacity="0.95"/><stop offset="68%" stop-color="#F59E0B" stop-opacity="0.42"/><stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="pveRiver" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#38BDF8"/><stop offset="50%" stop-color="#0EA5E9"/><stop offset="100%" stop-color="#0369A1"/>
          </linearGradient>
          <linearGradient id="pveSea" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#7DD3FC" stop-opacity="0.76"/><stop offset="35%" stop-color="#0EA5E9" stop-opacity="0.92"/><stop offset="100%" stop-color="#075985" stop-opacity="0.98"/>
          </linearGradient>
        </defs>

        <rect width="1260" height="760" fill="url(#pveMeadow)"/>
        <!-- Cồn cát Tây Bắc & Ốc đảo xanh -->
        <ellipse cx="220" cy="185" rx="245" ry="140" fill="url(#pveDesert)"/>
        <path d="M85,220 Q155,195 225,218 M120,255 Q195,234 275,256" fill="none" stroke="#D97706" stroke-width="2.5" opacity="0.35"/>
        <ellipse cx="145" cy="242" rx="24" ry="11" fill="#38BDF8" stroke="#FDE68A" stroke-width="2" opacity="0.82"/>
        <!-- Đồng bằng màu mỡ & ruộng bậc thang Nam -->
        <ellipse cx="620" cy="340" rx="290" ry="160" fill="#C4E396" opacity="0.72"/>
        <ellipse cx="640" cy="610" rx="320" ry="140" fill="#B5DF7D" opacity="0.74"/>
        <ellipse cx="265" cy="560" rx="240" ry="144" fill="#77B056" opacity="0.64"/>
        <g transform="translate(505,552)" opacity="0.78">
          <rect x="0" y="0" width="124" height="62" rx="10" fill="#FDE047" stroke="#CA8A04" stroke-width="1.6"/>
          <rect x="134" y="12" width="126" height="58" rx="10" fill="#BEF264" stroke="#65A30D" stroke-width="1.6"/>
          <path d="M12,22 H112 M12,42 H112 M146,32 H248 M146,50 H248" stroke="#FFFFFF" stroke-width="1.4" stroke-dasharray="8 6" opacity="0.6"/>
        </g>

        <!-- Biển Đông & Hạm đội -->
        <path d="M1105,0 C1050,145 1128,285 1082,425 C1042,555 1102,665 1052,760 L1260,760 L1260,0 Z" fill="#FDE68A" opacity="0.78"/>
        <path d="M1122,0 C1068,145 1144,285 1098,425 C1058,555 1118,665 1070,760 L1260,760 L1260,0 Z" fill="url(#pveSea)"/>
        <path d="M1140,120 Q1172,110 1204,120 M1126,285 Q1160,274 1196,285 M1112,470 Q1148,460 1184,470 M1108,640 Q1144,630 1180,640" fill="none" stroke="#E0F2FE" stroke-width="2.5" opacity="0.75"/>
        ${ship(1182, 195, 1.08)}${ship(1162, 545, 1.18)}

        <!-- Đại Giang & Nhánh sông Bắc -->
        <path d="M-20,315 C150,275 265,400 435,368 C585,336 720,448 895,418 C1015,396 1068,462 1138,472" fill="none" stroke="#ECD7A3" stroke-width="58" stroke-linecap="round"/>
        <path d="M-20,315 C150,275 265,400 435,368 C585,336 720,448 895,418 C1015,396 1068,462 1138,472" fill="none" stroke="#7DD3FC" stroke-width="40" stroke-linecap="round"/>
        <path d="M-20,315 C150,275 265,400 435,368 C585,336 720,448 895,418 C1015,396 1068,462 1138,472" fill="none" stroke="url(#pveRiver)" stroke-width="30" stroke-linecap="round"/>
        <path d="M12,313 C155,274 268,396 435,365 C585,333 720,445 895,415" fill="none" stroke="#E0F2FE" stroke-width="3" stroke-dasharray="14 16" opacity="0.88"/>
        <path d="M475,-10 C492,95 448,182 508,276 C528,308 522,336 508,358" fill="none" stroke="#ECD7A3" stroke-width="30" stroke-linecap="round"/>
        <path d="M475,-10 C492,95 448,182 508,276 C528,308 522,336 508,358" fill="none" stroke="url(#pveRiver)" stroke-width="18" stroke-linecap="round"/>
        ${ship(332, 366, 0.74)}${ship(748, 412, 0.78)}

        <!-- Phòng tuyến trường lũy biên ải phía Bắc -->
        <path d="M310,122 Q450,96 585,112 T860,118 T1035,142" fill="none" stroke="#57534E" stroke-width="10" stroke-linecap="round" opacity="0.82"/>
        <path d="M310,122 Q450,96 585,112 T860,118 T1035,142" fill="none" stroke="#E7E5E4" stroke-width="3" stroke-dasharray="8 6" opacity="0.85"/>
        ${tower(412, 108)}${tower(758, 114)}${tower(942, 130)}

        <!-- Đường quan lộ lát đá nối Kinh Đô với 6 Châu Phủ -->
        <g fill="none" stroke-linecap="round">
          <path d="M630,360 L620,125 M630,360 L245,185 M630,360 L255,545 M630,360 L1005,190 M630,360 L1010,525 M630,360 L640,635" stroke="#8C6B42" stroke-width="14"/>
          <path d="M630,360 L620,125 M630,360 L245,185 M630,360 L255,545 M630,360 L1005,190 M630,360 L1010,525 M630,360 L640,635" stroke="#F4E7C8" stroke-width="7.5"/>
          <path d="M630,360 L620,125 M630,360 L245,185 M630,360 L255,545 M630,360 L1005,190 M630,360 L1010,525 M630,360 L640,635" stroke="#B45309" stroke-width="1.8" stroke-dasharray="10 10" opacity="0.65"/>
        </g>

        <!-- 2 Cầu đá lan can son vàng bắc qua Đại Giang -->
        <g transform="translate(462,360) rotate(-10)">
          <rect x="-24" y="-22" width="48" height="44" rx="5" fill="#EDE0C7" stroke="#78350F" stroke-width="2.3"/>
          <rect x="-24" y="-23" width="48" height="6" fill="#991B1B" stroke="#FACC15" stroke-width="1"/>
          <rect x="-24" y="17" width="48" height="6" fill="#991B1B" stroke="#FACC15" stroke-width="1"/>
        </g>
        <g transform="translate(835,422) rotate(-8)">
          <rect x="-24" y="-22" width="48" height="44" rx="5" fill="#EDE0C7" stroke="#78350F" stroke-width="2.3"/>
          <rect x="-24" y="-23" width="48" height="6" fill="#991B1B" stroke="#FACC15" stroke-width="1"/>
          <rect x="-24" y="17" width="48" height="6" fill="#991B1B" stroke="#FACC15" stroke-width="1"/>
        </g>

        <!-- KINH THÀNH TRUNG ƯƠNG (Đồng bộ 10 triều đại) -->
        <g transform="translate(630,360)">
          <rect x="-92" y="-70" width="184" height="140" rx="14" fill="#38BDF8" opacity="0.48" stroke="#0284C7" stroke-width="2.2"/>
          <rect x="-78" y="-56" width="156" height="112" rx="8" fill="#F5E6C8" stroke="#991B1B" stroke-width="5.5"/>
          <rect x="-78" y="-56" width="156" height="112" rx="8" fill="none" stroke="#FACC15" stroke-width="1.6"/>
          <rect x="-84" y="-62" width="18" height="18" fill="#991B1B" stroke="#FACC15" stroke-width="1.5"/>
          <rect x="66" y="-62" width="18" height="18" fill="#991B1B" stroke="#FACC15" stroke-width="1.5"/>
          <rect x="-84" y="44" width="18" height="18" fill="#991B1B" stroke="#FACC15" stroke-width="1.5"/>
          <rect x="66" y="44" width="18" height="18" fill="#991B1B" stroke="#FACC15" stroke-width="1.5"/>
          <rect x="-36" y="-24" width="72" height="42" fill="#B91C1C" stroke="#FEF08A" stroke-width="1.8"/>
          <polygon points="-50,-20 0,-48 50,-20" fill="#EAB308" stroke="#92400E" stroke-width="1.8"/>
          <polygon points="-34,-35 0,-56 34,-35" fill="#FACC15" stroke="#92400E" stroke-width="1.6"/>
        </g>

        ${village(552, 414, '#991B1B')}${village(714, 314, '#B45309')}
        ${village(170, 232, '#B45309')}${village(318, 578, '#0F766E')}
        ${village(932, 238, '#1E40AF')}${village(942, 565, '#9F1239')}${village(565, 658, '#8B1E1E')}

        ${mtn(115, 118, 1.38, '#6B8E78', '#3F5D4B', true)}${mtn(195, 98, 1.18, '#7A9B82', '#496853', true)}
        ${mtn(382, 82, 1.15, '#648374', '#3D564A', true)}${mtn(530, 74, 1.28, '#5E7D70', '#385147', true)}
        ${mtn(718, 80, 1.32, '#6A8B7A', '#405B4E', true)}${mtn(905, 102, 1.25, '#5B7C68', '#365041', true)}
        ${mtn(102, 495, 1.28, '#55824F', '#32542F', false)}${mtn(175, 622, 1.15, '#65965C', '#3C6436', false)}
        ${mtn(430, 665, 1.05, '#5E8E57', '#385F34', false)}${mtn(845, 662, 1.1, '#588652', '#345831', false)}

        ${pine(340, 245, 1.08)}${pine(368, 260, 0.95)}${pine(325, 272, 0.9)}
        ${pine(782, 225, 1.1)}${pine(812, 240, 0.96)}${pine(760, 254, 0.9)}
        ${pine(378, 482, 1.08)}${pine(406, 498, 0.95)}${pine(356, 508, 0.9)}
        ${pine(888, 565, 1.05)}${pine(916, 582, 0.92)}${pine(138, 385, 1.02)}
        ${blossom(520, 295, 1.08)}${blossom(748, 368, 1.08)}${blossom(698, 515, 1.08)}${blossom(1042, 420, 1.02)}
        ${maple(265, 438, 1.1)}${maple(855, 295, 1.1)}${maple(492, 545, 1.08)}
        ${cloud(300, 52, 0.98)}${cloud(820, 56, 1.08)}${cloud(1115, 76, 0.88)}

        <!-- La bàn Hoàng Gia -->
        <g transform="translate(74,72)">
          <circle cx="0" cy="0" r="38" fill="#FFFDF6" fill-opacity="0.95" stroke="#8B1E1E" stroke-width="2.5"/>
          <circle cx="0" cy="0" r="31" fill="none" stroke="#C9A24B" stroke-width="1.4" stroke-dasharray="3 3"/>
          <polygon points="0,-26 -6,-4 0,-9 6,-4" fill="#B91C1C"/><polygon points="0,26 -6,4 0,9 6,4" fill="#78350F"/>
          <polygon points="-24,0 -4,-5 -8,0 -4,5" fill="#C9A24B"/><polygon points="24,0 4,-5 8,0 4,5" fill="#C9A24B"/>
          <circle cx="0" cy="0" r="4" fill="#FACC15" stroke="#8B1E1E" stroke-width="1.2"/>
          <text x="0" y="-28" text-anchor="middle" font-size="9" font-weight="800" fill="#8B1E1E">BẮC</text>
          <text x="0" y="36" text-anchor="middle" font-size="8" font-weight="700" fill="#5C4634">NAM</text>
        </g>
        <rect x="440" y="14" width="380" height="32" rx="16" fill="#7F1D1D" stroke="#FACC15" stroke-width="2.2"/>
        <text x="630" y="35" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="800" fill="#FEF08A">🗺️ BẢN ĐỒ ${escapeCloudHtml(lore.capitalShort)} &amp; CÁC CHÂU PHỦ</text>
      </svg>`;
    }

    function suppressPveRebellion(provId, genId, isAuto = false) {
      if (!state) return false;
      const prov = ensurePveProvinces().find(p => p.id === provId);
      if (!prov || !prov.rebel) return false;
      const gen = genId ? getChar(genId) : null;
      const empMil = state.military || 70;
      const genPow = gen ? ((gen.power || 70) + (gen.eduMil || 40) * 0.35) : 72;
      const winRate = Math.min(0.95, Math.max(0.45, (empMil * 0.55 + genPow * 0.55) / (prov.power * 1.45)));
      const won = Math.random() < winRate;
      if (won) {
        prov.rebel = false;
        prov.rebelName = '';
        state.treasury += prov.rewardSilver || 135;
        state.prestige = clamp((state.prestige || 75) + 7);
        state.military = clamp((state.military || 70) + 4);
        state.morale = clamp((state.morale || 70) + 5);
        if (gen) {
          gen.merit = (gen.merit || 0) + 2;
          gen.prestige = clamp((gen.prestige || 60) + 10);
          ensureHistory(gen);
          gen.history.push(`Năm ${state.year}: Phụng mệnh cầm quân bình định phản loạn tại ${prov.name}, lập đại công!`);
        }
        addLog(`⚔️ Dẹp loạn đại thắng tại ${prov.name}${gen ? ` (do ${gen.name} thống soái)` : ''}! Thu +${prov.rewardSilver || 135} Ngân khố, +7 Uy vọng!`);
        if (!isAuto) showToast(`🏆 Đại thắng tại ${prov.name}! +${prov.rewardSilver || 135} Ngân khố!`, true);
      } else {
        state.military = clamp((state.military || 70) - 5);
        prov.power = Math.max(40, prov.power - 14);
        addLog(`⚔️ Quân triều đình giao chiến ác liệt tại ${prov.name}, địch suy yếu nhưng chưa tan hẳn (-5 Quân sự).`);
        if (!isAuto) showToast(`⚔️ Địch đã suy yếu (sức mạnh còn ${prov.power}), hãy tiếp tục tiến công!`, true);
      }
      saveGame(); renderAll();
      return won;
    }

    function ensurePveDailyLimits() {
      if (!state) return { date: getKvkTodayKey(), battleCount: 0, patrolCount: 0 };
      const today = getKvkTodayKey();
      if (!state.pveDaily || state.pveDaily.date !== today) {
        state.pveDaily = { date: today, battleCount: 0, patrolCount: 0 };
      }
      if (typeof state.pveDaily.battleCount !== 'number') state.pveDaily.battleCount = 0;
      if (typeof state.pveDaily.patrolCount !== 'number') state.pveDaily.patrolCount = 0;
      return state.pveDaily;
    }

    function openPveTerritoryMapModal() {
      if (!state) return;
      const provs = ensurePveProvinces();
      let selectedProvId = (provs.find(p => p.rebel) || provs[0]).id;
      const getCommanders = () => state.characters.filter(c => c.alive && (
        (c.role === 'minister' && c.ministerSide === 'military') ||
        c.role === 'prince_regent' ||
        (c.role === 'prince' && (c.age || 0) >= 16)
      ));
      let selectedGenId = (getCommanders()[0] || {}).id || '';
      let isMarching = false;
      let lastBattleNote = '';

      function launchFiveArmiesMarch(prov, genId) {
        if (isMarching || !prov || !prov.rebel) return;
        const daily = ensurePveDailyLimits();
        if (daily.battleCount >= 5) {
          showToast('Hôm nay đã bình định biên cương đủ 5/5 lần!', true);
          return;
        }
        daily.battleCount += 1;
        isMarching = true;
        saveGame();

        const btnAtk = document.getElementById('pve-btn-attack');
        if (btnAtk) { btnAtk.disabled = true; btnAtk.textContent = '⚔️ 5 Đạo Quân Đang Hành Quân...'; }
        const statusEl = document.getElementById('pve-march-status');
        if (statusEl) {
          statusEl.classList.remove('hidden');
          statusEl.textContent = `🚩 5 Đạo Quân KvK xuất phát từ Kinh Đô tiến công ${prov.name}!`;
        }

        const kvk = typeof ensureKvkState === 'function' ? ensureKvkState() : null;
        const tr = (kvk && kvk.troops) ? kvk.troops : { infantry: 1400, cavalry: 800, spearmen: 950, archers: 850, royalGuard: 450 };
        const armies = [
          { unitKey: 'infantry',   name: 'Bộ Binh',    icon: '🛡️', color: '#D97706', count: Math.max(200, tr.infantry || 1200),  offX: 0,   offY: -36, isRanged: false },
          { unitKey: 'cavalry',    name: 'Kỵ Binh',    icon: '🐎', color: '#DC2626', count: Math.max(150, tr.cavalry || 700),    offX: -48, offY: -12, isRanged: false },
          { unitKey: 'spearmen',   name: 'Thương Binh',icon: '🔱', color: '#2563EB', count: Math.max(150, tr.spearmen || 850),   offX: 48,  offY: -12, isRanged: false },
          { unitKey: 'archers',    name: 'Cung Thủ',   icon: '🏹', color: '#16A34A', count: Math.max(150, tr.archers || 750),    offX: -36, offY: 36,  isRanged: true  },
          { unitKey: 'royalGuard', name: 'Cấm Quân',   icon: '👑', color: '#9333EA', count: Math.max(100, tr.royalGuard || 350), offX: 36,  offY: 36,  isRanged: false }
        ];

        const startX = 630, startY = 360;
        const targetX = prov.x, targetY = prov.y;
        const marchDur = 2300;
        const battleDur = 2100;
        const t0 = performance.now();
        let lastDrawTs = 0;
        const sparks = [];

        if (pveMarchAnimId) { try { cancelAnimationFrame(pveMarchAnimId); } catch (e) {} }

        function frame(now) {
          const canvas = document.getElementById('pve-march-canvas');
          if (lastDrawTs && (now - lastDrawTs) < getTargetFrameIntervalMs() * 0.92) {
            pveMarchAnimId = requestAnimationFrame(frame);
            return;
          }
          lastDrawTs = now;
          if (!canvas || currentModalType !== 'pve_map') {
            pveMarchAnimId = null;
            isMarching = false;
            return;
          }
          const ctx = canvas.getContext('2d');
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          const elapsed = now - t0;
          const marchP = Math.min(1, elapsed / marchDur);
          const battleP = elapsed > marchDur ? Math.min(1, (elapsed - marchDur) / battleDur) : 0;

          ctx.save();
          ctx.strokeStyle = '#FACC15';
          ctx.lineWidth = 4.5;
          ctx.setLineDash([12, 8]);
          ctx.lineDashOffset = -(elapsed * 0.06);
          ctx.beginPath();
          ctx.moveTo(startX, startY);
          ctx.lineTo(targetX, targetY);
          ctx.stroke();
          ctx.restore();

          if (battleP > 0) {
            const hpPct = Math.max(0.05, 1 - battleP * 0.95);
            ctx.save();
            // Vòng xung kích giao chiến
            const pulseR = 32 + ((elapsed * 0.08) % 34);
            ctx.strokeStyle = `rgba(250,204,21,${(0.65 * (1 - (pulseR - 32) / 34)).toFixed(2)})`;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(targetX, targetY, pulseR, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = 'rgba(24, 12, 12, 0.88)';
            ctx.fillRect(targetX - 50, targetY - 62, 100, 12);
            ctx.fillStyle = '#EF4444';
            ctx.fillRect(targetX - 48, targetY - 60, 96 * hpPct, 8);
            ctx.strokeStyle = '#FEF08A';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(targetX - 50, targetY - 62, 100, 12);
            ctx.restore();
            if (statusEl) statusEl.textContent = `⚔️ 5 Đạo Quân đang công phá ${prov.name} (${Math.round(battleP * 100)}%)!`;
          }

          const ease = marchP < 0.5 ? 2 * marchP * marchP : 1 - Math.pow(-2 * marchP + 2, 2) / 2;
          const facing = targetX >= startX ? 1 : -1;
          const stepPhase = Math.floor(elapsed / 120) % 2;
          armies.forEach((a, idx) => {
            const spread = 0.68 + ease * 0.68;
            let ax = startX + (targetX - startX) * ease + a.offX * spread;
            let ay = startY + (targetY - startY) * ease + a.offY * spread;
            if (battleP > 0) {
              const ang = (idx / 5) * Math.PI * 2 + battleP * 0.5;
              const rad = a.isRanged ? 74 : 46;
              const jitter = Math.sin(elapsed * 0.025 + idx) * (a.isRanged ? 2 : 5);
              ax = targetX + Math.cos(ang) * (rad + jitter);
              ay = targetY + Math.sin(ang) * (rad + jitter);
              if (a.isRanged && Math.sin(elapsed * 0.03 + idx) > 0.15) {
                for (let ar = 0; ar < 3; ar++) {
                  const arrowP = (elapsed * 0.0045 + idx * 0.3 + ar * 0.28) % 1;
                  const arX = ax + (targetX - ax) * arrowP;
                  const arY = ay + (targetY - ay) * arrowP - Math.sin(arrowP * Math.PI) * (24 + ar * 6);
                  ctx.save();
                  ctx.strokeStyle = '#FEF08A';
                  ctx.lineWidth = 2.4;
                  ctx.beginPath();
                  ctx.moveTo(arX - (targetX - ax) * 0.09, arY - (targetY - ay) * 0.09);
                  ctx.lineTo(arX, arY);
                  ctx.stroke();
                  ctx.restore();
                }
              } else if (!a.isRanged && Math.random() < 0.32) {
                sparks.push({ x: targetX + (Math.random() - 0.5) * 46, y: targetY + (Math.random() - 0.5) * 34, life: 1, dmg: randInt(120, 380) });
              }
            }

            // Vẽ đội hình mini-legion thực thụ (sprite KvK + cờ chiến tung bay)
            ctx.save();
            ctx.fillStyle = 'rgba(0,0,0,0.22)';
            ctx.beginPath();
            ctx.ellipse(ax, ay + 14, 24, 9, 0, 0, Math.PI * 2);
            ctx.fill();

            const sp = (typeof getKvkSoldierSprite === 'function')
              ? getKvkSoldierSprite(a.unitKey, true, stepPhase, false)
              : null;
            if (sp && sp.width) {
              const cols = a.unitKey === 'cavalry' ? 3 : 4;
              const rows = 2;
              const sw = a.unitKey === 'cavalry' ? 20 : 15;
              const sh = Math.round(sw * (sp.height / sp.width));
              ctx.save();
              ctx.translate(ax, ay);
              ctx.scale(facing, 1);
              for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                  const sx = (c - (cols - 1) / 2) * (a.unitKey === 'cavalry' ? 12 : 9) + (r % 2 ? 3 : -2);
                  const sy = (r - 0.5) * 10 - sh * 0.35;
                  ctx.drawImage(sp, sx - sw / 2, sy - sh / 2, sw, sh);
                }
              }
              ctx.restore();
            } else {
              ctx.beginPath();
              ctx.arc(ax, ay, 18, 0, Math.PI * 2);
              ctx.fillStyle = a.color;
              ctx.fill();
              ctx.lineWidth = 2.5;
              ctx.strokeStyle = '#FEF08A';
              ctx.stroke();
              ctx.font = '15px sans-serif';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(a.icon, ax, ay);
            }

            // Cờ hiệu binh chủng tung bay
            const wave = Math.sin(elapsed * 0.015 + idx) * 3;
            ctx.strokeStyle = '#FEF08A';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(ax - 18, ay + 10);
            ctx.lineTo(ax - 18, ay - 26);
            ctx.stroke();
            ctx.fillStyle = a.color;
            ctx.beginPath();
            ctx.moveTo(ax - 18, ay - 26);
            ctx.lineTo(ax - 2, ay - 21 + wave);
            ctx.lineTo(ax - 18, ay - 14);
            ctx.closePath();
            ctx.fill();

            // Thanh máu đạo quân
            const unitHp = Math.max(0.55, 1 - battleP * (0.14 + idx * 0.04));
            ctx.fillStyle = 'rgba(0,0,0,0.78)';
            ctx.fillRect(ax - 24, ay - 34, 48, 6);
            ctx.fillStyle = '#22C55E';
            ctx.fillRect(ax - 23, ay - 33, 46 * unitHp, 4);

            // Nhãn tên + quân số
            ctx.fillStyle = 'rgba(28, 12, 10, 0.88)';
            ctx.fillRect(ax - 36, ay + 18, 72, 15);
            ctx.strokeStyle = '#D4A93F';
            ctx.lineWidth = 1;
            ctx.strokeRect(ax - 36, ay + 18, 72, 15);
            ctx.fillStyle = '#FFEBA8';
            ctx.font = 'bold 9.5px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(`${a.name} (${a.count})`, ax, ay + 26);
            ctx.restore();
          });

          for (let i = sparks.length - 1; i >= 0; i--) {
            const sp = sparks[i];
            sp.life -= 0.045;
            sp.y -= 0.9;
            if (sp.life <= 0) { sparks.splice(i, 1); continue; }
            ctx.save();
            ctx.globalAlpha = sp.life;
            ctx.fillStyle = '#FEF08A';
            ctx.font = 'bold 12px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(`-${sp.dmg}`, sp.x, sp.y);
            ctx.restore();
          }

          if (elapsed < marchDur + battleDur) {
            pveMarchAnimId = requestAnimationFrame(frame);
          } else {
            pveMarchAnimId = null;
            isMarching = false;
            const won = suppressPveRebellion(prov.id, genId, false);
            lastBattleNote = won
              ? `🏆 Đại thắng tại ${prov.name} (+${prov.rewardSilver || 135}💰, +7👑)!`
              : `⚔️ Địch suy yếu tại ${prov.name} (còn ${prov.power}), có thể tiếp tục công phá!`;
            renderPve(true);
          }
        }

        pveMarchAnimId = requestAnimationFrame(frame);
      }

      function renderPve(keepPos = false) {
        const list = ensurePveProvinces();
        const daily = ensurePveDailyLimits();
        const curP = list.find(p => p.id === selectedProvId) || list[0];
        const cmds = getCommanders();
        if (!cmds.some(g => g.id === selectedGenId) && cmds.length) selectedGenId = cmds[0].id;
        const curGen = cmds.find(g => g.id === selectedGenId) || null;
        const rebelCnt = list.filter(p => p.rebel).length;
        const battleLeft = Math.max(0, 5 - daily.battleCount);
        const patrolLeft = Math.max(0, 10 - daily.patrolCount);

        const nodesHtml = list.map(p => {
          const isSel = p.id === curP.id;
          return `
            <button type="button" class="pve-node-btn ${p.isCapital ? 'capital' : ''} ${p.rebel ? 'rebel' : ''} ${isSel ? 'selected' : ''}" style="left:${p.x}px; top:${p.y}px;" data-pve-node="${p.id}">
              <div class="text-base leading-none">${p.isCapital ? '🏯' : (p.rebel ? '🔥⚔️' : '🏰')}</div>
              <div class="font-royal text-[11px] font-extrabold text-[#5C1010] leading-tight whitespace-nowrap">${escapeCloudHtml(p.name)}</div>
              <div class="text-[9px] font-bold ${p.rebel ? 'text-red-700' : (p.isCapital ? 'text-amber-800' : 'text-emerald-800')}">
                ${p.isCapital ? '👑 Kinh Đô' : (p.rebel ? `⚠️ ${escapeCloudHtml(p.rebelName || 'Phản loạn')} (${p.power})` : '✅ Thái Bình')}
              </div>
            </button>
          `;
        }).join('');

        openModal(
          '🗺️ Bản Đồ Châu Phủ & Bình Định Biên Cương',
          `
            <div class="flex flex-wrap items-center justify-between gap-1.5 shrink-0">
              <div class="flex items-center gap-1">
                <button id="pve-zoom-out" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-xs">−</button>
                <span id="pve-zoom-label" class="text-xs font-bold text-[#8B1E1E] min-w-[40px] text-center">72%</span>
                <button id="pve-zoom-in" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-xs">+</button>
                <button id="pve-zoom-reset" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-xs">Đặt lại</button>
              </div>
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FFF7DF] text-[#8B1E1E] border border-[#C9A24B]">⚔️ ${daily.battleCount}/5</span>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${rebelCnt ? 'bg-red-100 text-red-800 border border-red-300' : 'bg-emerald-100 text-emerald-800 border border-emerald-300'}">
                  ${rebelCnt ? `🔥 ${rebelCnt} biến` : '✅ Thái bình'}
                </span>
                <button id="pve-spawn-patrol" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-[10.5px]" ${patrolLeft <= 0 ? 'disabled style="opacity:0.5"' : ''}>🔍 Tuần tra (${daily.patrolCount}/10)</button>
              </div>
            </div>

            <div id="pve-map-viewport" class="tree-viewport manor-viewport">
              <div id="pve-map-canvas" class="pve-map-canvas">
                ${buildPveTerrainSvg()}
                ${nodesHtml}
                <canvas id="pve-march-canvas" width="1260" height="760" style="position:absolute;inset:0;width:1260px;height:760px;pointer-events:none;z-index:12;"></canvas>
              </div>
            </div>

            <div class="rounded-xl border-2 border-[#C9A24B] bg-[#FFF9EC] p-2 shrink-0 space-y-1.5 text-xs">
              <div id="pve-march-status" class="${lastBattleNote ? '' : 'hidden'} rounded-lg bg-white border border-[#D5BF94] px-2.5 py-1 text-[11px] font-bold text-[#8B1E1E]">${escapeCloudHtml(lastBattleNote)}</div>
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2 min-w-0 flex-1">
                  ${curGen ? `<div class="portrait-box w-11 h-11 shrink-0">${generatePortraitSVG(curGen)}</div>` : ''}
                  <div class="min-w-0 flex-1">
                    <div class="font-royal font-bold text-sm text-[#8B1E1E] truncate">${curP.isCapital ? '🏯' : (curP.rebel ? '🔥' : '🏰')} ${escapeCloudHtml(curP.name)}</div>
                    <div class="flex flex-wrap items-center gap-1 mt-0.5 text-[10px] font-bold">
                      <span class="px-1.5 py-0.5 rounded bg-[#EFE3CE] text-[#5C4634]">⛰️ ${escapeCloudHtml(curP.terrain)}</span>
                      ${curP.rebel ? `<span class="px-1.5 py-0.5 rounded bg-red-100 text-red-800">⚔️ ${escapeCloudHtml(curP.rebelName)} (${curP.power})</span><span class="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">💰 +${curP.rewardSilver}</span>` : '<span class="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">✅ Thái bình</span>'}
                    </div>
                  </div>
                </div>
                ${curP.rebel ? `
                  <button id="pve-btn-attack" type="button" class="btn-primary px-3.5 py-2 rounded-xl text-xs shrink-0" ${battleLeft <= 0 || isMarching ? 'disabled style="opacity:0.55"' : ''}>
                    ${battleLeft <= 0 ? '✓ Hết lượt' : '⚔️ Xuất 5 Đạo Quân'}
                  </button>
                ` : ''}
              </div>
              ${curP.rebel && cmds.length ? `
                <div data-keep-scroll="pve-gens" class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-0.5">
                  <span class="text-[10px] font-bold text-[#765840] shrink-0">Thống soái:</span>
                  ${cmds.map(g => `
                    <button type="button" class="flex items-center gap-1.5 px-2 py-1 rounded-lg border shrink-0 ${g.id === selectedGenId ? 'border-2 border-[#8B1E1E] bg-[#FFF3DA]' : 'border-[#D5BF94] bg-white'}" data-pve-gen="${g.id}">
                      <div class="portrait-box w-7 h-7">${generatePortraitSVG(g)}</div>
                      <div class="text-left">
                        <div class="text-[10px] font-bold text-[#3A2618] leading-tight">${escapeCloudHtml(g.given || g.name)}</div>
                        <div class="text-[8.5px] text-[#765840]">${escapeCloudHtml(g.rank)}</div>
                      </div>
                    </button>
                  `).join('')}
                </div>
              ` : ''}
            </div>
          `,
          'pve_map'
        );

        const card = document.getElementById('modal-card');
        if (card) { card.classList.remove('kvk-hub-wide', 'edict-wide'); card.classList.add('manor-wide'); }

        const ctl = bindGenericPanZoom({
          vpId: 'pve-map-viewport', cvId: 'pve-map-canvas', lblId: 'pve-zoom-label',
          zinId: 'pve-zoom-in', zoutId: 'pve-zoom-out', zrstId: 'pve-zoom-reset',
          contentW: 1260, contentH: 760,
          getState: () => ({ s: pveMapScale, x: pveMapX, y: pveMapY }),
          setState: (s, x, y) => { pveMapScale = s; pveMapX = x; pveMapY = y; },
          getCtrl: () => pveMapPanAbortCtrl, setCtrl: (c) => { pveMapPanAbortCtrl = c; }
        });
        if (keepPos) ctl.apply();
        else setTimeout(ctl.center, 25);

        document.querySelectorAll('[data-pve-node]').forEach(b => b.addEventListener('click', () => {
          if (isMarching) return;
          selectedProvId = b.dataset.pveNode;
          renderPve(true);
        }));
        document.querySelectorAll('[data-pve-gen]').forEach(b => b.addEventListener('click', () => {
          if (isMarching) return;
          selectedGenId = b.dataset.pveGen;
          renderPve(true);
        }));
        document.getElementById('pve-btn-attack')?.addEventListener('click', () => {
          launchFiveArmiesMarch(curP, selectedGenId);
        });
        document.getElementById('pve-spawn-patrol')?.addEventListener('click', () => {
          if (isMarching) return;
          const d = ensurePveDailyLimits();
          if (d.patrolCount >= 10) { showToast('Hôm nay đã tuần tra biên ải đủ 10/10 lần!', true); return; }
          const calm = ensurePveProvinces().filter(p => !p.isCapital && !p.rebel);
          if (!calm.length) { showToast('Các châu phủ đều đang có biến!', true); return; }
          d.patrolCount += 1;
          const t = rand(calm);
          t.rebel = true;
          t.rebelName = rand(['Giặc Thảo Khấu', 'Hải Tặc Duyên Hải', 'Phản Quân Châu Phủ', 'Kỵ Binh Biên Ải']);
          t.power = randInt(58, 80);
          t.rewardSilver = randInt(125, 170);
          selectedProvId = t.id;
          lastBattleNote = `🔍 Tuần tra (${d.patrolCount}/10): Phát hiện ${t.rebelName} tại ${t.name}!`;
          addLog(`🔥 Tuần tra biên ải: Phát hiện ${t.rebelName} tại ${t.name}!`);
          saveGame(); renderPve(true);
          showToast(`🔥 Phát hiện ${t.rebelName} tại ${t.name}!`, true);
        });
      }

      renderPve(false);
    }

    // -------------------------------------------------------------------------
    // B. PHẬT ĐƯỜNG HOÀNG GIA — ĐIỆN THỜ ĐỒNG BỘ 10 TRIỀU ĐẠI • TƯỢNG PHẬT, LƯ HƯƠNG, NẾN, HOA SEN
    // -------------------------------------------------------------------------
    function buildBuddhaHallSvg() {
      const lore = getDynastyLore();
      const bannerTxt = escapeCloudHtml(lore.buddhaBanner || 'PHẬT ĐƯỜNG HOÀNG GIA');
      const rays = Array.from({ length: 16 }, (_, i) => {
        const a = (i * 22.5 * Math.PI) / 180;
        const x1 = (540 + Math.cos(a) * 52).toFixed(1);
        const y1 = (205 + Math.sin(a) * 52).toFixed(1);
        const x2 = (540 + Math.cos(a) * 145).toFixed(1);
        const y2 = (205 + Math.sin(a) * 145).toFixed(1);
        return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#FEF08A" stroke-width="${i % 2 === 0 ? 2.4 : 1.3}" opacity="${i % 2 === 0 ? 0.36 : 0.2}"/>`;
      }).join('');
      const pillar = (x) => `<g transform="translate(${x},0)">
        <rect x="0" y="0" width="52" height="680" fill="url(#bhPillar)" stroke="#D4A93F" stroke-width="2.4"/>
        <rect x="-6" y="452" width="64" height="22" rx="4" fill="#92400E" stroke="#FACC15" stroke-width="1.8"/>
        <rect x="-10" y="474" width="72" height="16" rx="3" fill="#57534E" stroke="#C9A24B" stroke-width="1.4"/>
        <path d="M8,96 Q26,112 44,96 M8,162 Q26,178 44,162 M8,228 Q26,244 44,228 M8,294 Q26,310 44,294 M8,360 Q26,376 44,360" fill="none" stroke="#FACC15" stroke-width="1.8" opacity="0.58"/>
        <circle cx="26" cy="130" r="9" fill="none" stroke="#FEF08A" stroke-width="1.3" opacity="0.45"/>
        <circle cx="26" cy="262" r="9" fill="none" stroke="#FEF08A" stroke-width="1.3" opacity="0.45"/>
        <circle cx="26" cy="394" r="9" fill="none" stroke="#FEF08A" stroke-width="1.3" opacity="0.45"/>
      </g>`;
      const streamer = (x, dir) => `<g transform="translate(${x},66)">
        <rect x="-16" y="0" width="32" height="11" rx="3" fill="#B45309" stroke="#FEF08A" stroke-width="1.4"/>
        <path d="M-13,11 L13,11 L15,168 L0,192 L-15,168 Z" fill="url(#bhSilk)" stroke="#FACC15" stroke-width="1.6"/>
        <path d="M-7,28 L7,28 M-7,58 L7,58 M-7,88 L7,88 M-7,118 L7,118 M-7,148 L7,148" stroke="#FEF08A" stroke-width="1.4" opacity="0.7"/>
        <circle cx="0" cy="196" r="4.5" fill="#FACC15"/>
        <path d="M-4,200 L-7,228 M0,200 L0,234 M4,200 L7,228" stroke="#EF4444" stroke-width="2" stroke-linecap="round"/>
        <path d="M${dir * 16},20 Q${dir * 26},85 ${dir * 18},155" fill="none" stroke="#FACC15" stroke-width="1.2" opacity="0.5"/>
      </g>`;
      const lantern = (x, y) => `<g transform="translate(${x},${y})">
        <line x1="0" y1="-44" x2="0" y2="-18" stroke="#FACC15" stroke-width="2.2"/>
        <circle cx="0" cy="8" r="34" fill="#F59E0B" opacity="0.22"/>
        <rect x="-14" y="-19" width="28" height="7" rx="2" fill="#92400E" stroke="#FACC15" stroke-width="1.3"/>
        <ellipse cx="0" cy="8" rx="21" ry="25" fill="url(#bhLantern)" stroke="#FEF08A" stroke-width="1.6"/>
        <path d="M-9,-16 Q-12,8 -9,32 M9,-16 Q12,8 9,32" fill="none" stroke="#FACC15" stroke-width="1.2" opacity="0.72"/>
        <rect x="-12" y="31" width="24" height="6" rx="2" fill="#92400E" stroke="#FACC15" stroke-width="1.2"/>
        <line x1="0" y1="37" x2="0" y2="58" stroke="#EF4444" stroke-width="2.6"/>
        <line x1="-4" y1="42" x2="-6" y2="56" stroke="#FACC15" stroke-width="1.4"/>
        <line x1="4" y1="42" x2="6" y2="56" stroke="#FACC15" stroke-width="1.4"/>
      </g>`;
      const fruitTray = (x, y) => `<g transform="translate(${x},${y})">
        <ellipse cx="0" cy="14" rx="28" ry="8" fill="#92400E" stroke="#FACC15" stroke-width="1.5"/>
        <rect x="-10" y="18" width="20" height="8" rx="2" fill="#78350F" stroke="#FACC15" stroke-width="1.2"/>
        <circle cx="-11" cy="6" r="8" fill="#FB7185" stroke="#FFF1F2" stroke-width="0.9"/>
        <circle cx="11" cy="6" r="8" fill="#FB923C" stroke="#FEF3C7" stroke-width="0.9"/>
        <circle cx="0" cy="0" r="9" fill="#F472B6" stroke="#FEF08A" stroke-width="1"/>
        <path d="M-2,-9 Q2,-14 7,-10" fill="none" stroke="#22C55E" stroke-width="2" stroke-linecap="round"/>
      </g>`;

      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 680" width="1080" height="680" style="position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;">
        <defs>
          <radialGradient id="bhGlow" cx="50%" cy="30%" r="52%">
            <stop offset="0%" stop-color="#FEF9C3" stop-opacity="0.68"/>
            <stop offset="35%" stop-color="#F59E0B" stop-opacity="0.32"/>
            <stop offset="72%" stop-color="#7F1D1D" stop-opacity="0.58"/>
            <stop offset="100%" stop-color="#1E0705" stop-opacity="0.98"/>
          </radialGradient>
          <linearGradient id="bhGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FEFCE8"/>
            <stop offset="38%" stop-color="#FDE047"/>
            <stop offset="75%" stop-color="#D97706"/>
            <stop offset="100%" stop-color="#854D0E"/>
          </linearGradient>
          <linearGradient id="bhPillar" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#450A0A"/>
            <stop offset="32%" stop-color="#991B1B"/>
            <stop offset="62%" stop-color="#7F1D1D"/>
            <stop offset="100%" stop-color="#3B0707"/>
          </linearGradient>
          <linearGradient id="bhSilk" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#B91C1C"/>
            <stop offset="50%" stop-color="#D97706"/>
            <stop offset="100%" stop-color="#991B1B"/>
          </linearGradient>
          <radialGradient id="bhLantern" cx="45%" cy="40%" r="58%">
            <stop offset="0%" stop-color="#FEF08A"/>
            <stop offset="50%" stop-color="#EF4444"/>
            <stop offset="100%" stop-color="#991B1B"/>
          </radialGradient>
          <linearGradient id="bhFloor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#581C15"/>
            <stop offset="55%" stop-color="#3D120D"/>
            <stop offset="100%" stop-color="#210806"/>
          </linearGradient>
          <linearGradient id="bhAltar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#7C2D12"/>
            <stop offset="45%" stop-color="#5B1912"/>
            <stop offset="100%" stop-color="#350B08"/>
          </linearGradient>
        </defs>

        <rect width="1080" height="680" fill="#2A0A07"/>
        <rect width="1080" height="474" fill="url(#bhGlow)"/>
        <!-- Nền bình phong chạm mây vàng sau tượng Phật -->
        <rect x="112" y="76" width="856" height="392" rx="8" fill="#3B0E0A" opacity="0.48" stroke="#B45309" stroke-width="1.5"/>
        <g stroke="#FACC15" stroke-width="1" opacity="0.16">
          <line x1="220" y1="76" x2="220" y2="468"/><line x1="330" y1="76" x2="330" y2="468"/>
          <line x1="750" y1="76" x2="750" y2="468"/><line x1="860" y1="76" x2="860" y2="468"/>
          <line x1="112" y1="160" x2="968" y2="160"/><line x1="112" y1="250" x2="968" y2="250"/>
        </g>

        <!-- Sàn gạch cung đình phối cảnh + Thảm đỏ viền kim tuyến -->
        <polygon points="0,472 1080,472 1080,680 0,680" fill="url(#bhFloor)"/>
        <g stroke="#D4A93F" stroke-width="1" opacity="0.22">
          <line x1="0" y1="510" x2="1080" y2="510"/><line x1="0" y1="556" x2="1080" y2="556"/>
          <line x1="0" y1="612" x2="1080" y2="612"/>
          <line x1="540" y1="472" x2="540" y2="680"/>
          <line x1="400" y1="472" x2="260" y2="680"/><line x1="680" y1="472" x2="820" y2="680"/>
          <line x1="250" y1="472" x2="20" y2="680"/><line x1="830" y1="472" x2="1060" y2="680"/>
        </g>
        <polygon points="340,474 740,474 875,680 205,680" fill="#7F1D1D" opacity="0.62" stroke="#FACC15" stroke-width="2.2"/>
        <polygon points="365,478 715,478 835,680 245,680" fill="none" stroke="#FEF08A" stroke-width="1.1" stroke-dasharray="10 6" opacity="0.65"/>
        <line x1="0" y1="472" x2="1080" y2="472" stroke="#FACC15" stroke-width="3.2"/>

        <!-- Xà ngang mái điện chạm trổ -->
        <rect x="0" y="0" width="1080" height="44" fill="#450A0A" stroke="#D4A93F" stroke-width="2"/>
        <rect x="0" y="42" width="1080" height="10" fill="#B45309"/>
        <!-- Màn gấm hoàng kim hai bên -->
        <path d="M88,52 L285,52 Q245,165 168,245 Q122,292 88,370 Z" fill="#991B1B" opacity="0.82" stroke="#FACC15" stroke-width="2.2"/>
        <path d="M992,52 L795,52 Q835,165 912,245 Q958,292 992,370 Z" fill="#991B1B" opacity="0.82" stroke="#FACC15" stroke-width="2.2"/>
        ${pillar(38)}${pillar(990)}
        ${streamer(168, 1)}${streamer(912, -1)}
        ${lantern(258, 118)}${lantern(822, 118)}

        <!-- Hoành phi ngự tự đồng bộ triều đại -->
        <g transform="translate(540,42)">
          <rect x="-192" y="-26" width="384" height="54" rx="10" fill="#4C0909" stroke="#FACC15" stroke-width="3.2"/>
          <rect x="-184" y="-19" width="368" height="40" rx="6" fill="none" stroke="#FEF08A" stroke-width="1.2" opacity="0.72"/>
          <circle cx="-172" cy="1" r="4" fill="#FACC15"/><circle cx="172" cy="1" r="4" fill="#FACC15"/>
          <text x="0" y="9" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="800" fill="#FEF08A" letter-spacing="4">${bannerTxt}</text>
        </g>

        <!-- Hào quang Phật Pháp 16 tia & Vòng Mandala xoay -->
        ${rays}
        <circle cx="540" cy="205" r="140" fill="#FEF08A" opacity="0.11"/>
        <circle cx="540" cy="205" r="114" fill="none" stroke="#FACC15" stroke-width="1.6" opacity="0.45"/>
        <circle class="bh-halo-spin" cx="540" cy="205" r="102" fill="none" stroke="#FEF08A" stroke-width="2.8" stroke-dasharray="10 6" opacity="0.88"/>
        <circle cx="540" cy="164" r="46" fill="#FEF08A" opacity="0.28" stroke="#FDE047" stroke-width="2"/>

        <!-- Tượng Phật Vàng Ngự Tòa Sen Đa Tầng -->
        <g transform="translate(540, 232)">
          <!-- Búi tóc nhục kế & khuôn mặt từ bi -->
          <circle cx="0" cy="-102" r="10.5" fill="url(#bhGold)" stroke="#854D0E" stroke-width="1.3"/>
          <circle cx="0" cy="-94" r="16" fill="#92400E" stroke="#FACC15" stroke-width="1.1"/>
          <circle cx="0" cy="-73" r="24" fill="url(#bhGold)" stroke="#854D0E" stroke-width="1.6"/>
          <ellipse cx="-26" cy="-68" rx="4.8" ry="12" fill="url(#bhGold)" stroke="#854D0E" stroke-width="1.1"/>
          <ellipse cx="26" cy="-68" rx="4.8" ry="12" fill="url(#bhGold)" stroke="#854D0E" stroke-width="1.1"/>
          <circle cx="0" cy="-78" r="2.5" fill="#DC2626"/>
          <path d="M-12,-71 Q-7,-67 -2.5,-71 M2.5,-71 Q7,-67 12,-71" fill="none" stroke="#78350F" stroke-width="1.7" stroke-linecap="round"/>
          <path d="M-6,-58 Q0,-53 6,-58" fill="none" stroke="#78350F" stroke-width="1.6" stroke-linecap="round"/>
          <!-- Y áo cà sa vàng rực & thủ ấn thiền định -->
          <path d="M-50,36 C-52,-14 -34,-45 0,-47 C34,-45 52,-14 50,36 Z" fill="url(#bhGold)" stroke="#854D0E" stroke-width="2"/>
          <path d="M-40,-34 Q-2,-2 42,-20 M-44,8 Q0,27 44,8 M-24,-43 Q6,-18 32,20" fill="none" stroke="#92400E" stroke-width="1.8" opacity="0.72"/>
          <ellipse cx="0" cy="18" rx="25" ry="10.5" fill="#FEF9C3" stroke="#92400E" stroke-width="1.5"/>
          <circle cx="0" cy="15" r="5" fill="#FDE047" stroke="#B45309" stroke-width="1.2"/>
          <!-- Đài sen 3 tầng hồng kim tuyến -->
          <path d="M-86,42 Q-58,14 -30,42 Q0,10 30,42 Q58,14 86,42 L74,67 L-74,67 Z" fill="#EC4899" stroke="#FEF08A" stroke-width="1.8"/>
          <path d="M-66,48 Q-34,22 0,48 Q34,22 66,48 L56,69 L-56,69 Z" fill="#F9A8D4" stroke="#FEF08A" stroke-width="1.5"/>
          <path d="M-42,54 Q-16,35 0,54 Q16,35 42,54 L36,70 L-36,70 Z" fill="#FDE047" stroke="#B45309" stroke-width="1.2"/>
          <rect x="-96" y="68" width="192" height="20" rx="5" fill="#7C2D12" stroke="#FACC15" stroke-width="2.2"/>
          <rect x="-82" y="73" width="164" height="10" rx="3" fill="none" stroke="#FEF08A" stroke-width="1" opacity="0.65"/>
        </g>

        <!-- Hương Án Sơn Son Thếp Vàng -->
        <rect x="218" y="320" width="644" height="152" rx="10" fill="url(#bhAltar)" stroke="#FACC15" stroke-width="3.2"/>
        <rect x="234" y="335" width="612" height="122" rx="5" fill="none" stroke="#FEF08A" stroke-width="1.4" opacity="0.72"/>
        <path d="M234,398 H846" stroke="#D4A93F" stroke-width="1.6" opacity="0.5"/>
        <!-- Khăn phủ hương án thêu chữ Vạn / Hoa sen -->
        <polygon points="448,398 632,398 595,462 485,462" fill="#991B1B" stroke="#FACC15" stroke-width="2"/>
        <circle cx="540" cy="430" r="14" fill="none" stroke="#FEF08A" stroke-width="1.6"/>
        <circle cx="540" cy="430" r="5" fill="#FACC15"/>

        <!-- Lư Hương Đồng Cổ Tai Rồng + Khói Trầm Bay Bổng -->
        <g transform="translate(540,362)">
          <path class="bh-smoke" d="M-12,-42 Q-26,-70 -6,-94 Q10,-116 -10,-142" fill="none" stroke="#F8FAFC" stroke-width="3.4" opacity="0.62"/>
          <path class="bh-smoke" style="animation-delay:1.1s" d="M10,-42 Q26,-72 6,-98 Q-8,-120 12,-146" fill="none" stroke="#FEF9C3" stroke-width="2.8" opacity="0.56"/>
          <path class="bh-smoke" style="animation-delay:2.1s" d="M0,-46 Q-12,-76 4,-102 Q14,-126 0,-150" fill="none" stroke="#FEF08A" stroke-width="2.4" opacity="0.5"/>
          <line x1="-10" y1="-16" x2="-12" y2="-42" stroke="#DC2626" stroke-width="2.2"/><circle cx="-12" cy="-43" r="2.4" fill="#F97316"/>
          <line x1="0" y1="-16" x2="0" y2="-47" stroke="#DC2626" stroke-width="2.2"/><circle cx="0" cy="-48" r="2.6" fill="#F97316"/>
          <line x1="10" y1="-16" x2="12" y2="-42" stroke="#DC2626" stroke-width="2.2"/><circle cx="12" cy="-43" r="2.4" fill="#F97316"/>
          <!-- Quai rồng hai bên lư -->
          <path d="M-40,-4 Q-54,-12 -46,8 Q-40,14 -34,8" fill="none" stroke="#FACC15" stroke-width="3"/>
          <path d="M40,-4 Q54,-12 46,8 Q40,14 34,8" fill="none" stroke="#FACC15" stroke-width="3"/>
          <ellipse cx="0" cy="4" rx="44" ry="23" fill="#B45309" stroke="#FEF08A" stroke-width="2.2"/>
          <ellipse cx="0" cy="-12" rx="35" ry="8.5" fill="#78350F" stroke="#FACC15" stroke-width="1.6"/>
          <rect x="-26" y="25" width="52" height="10" rx="4" fill="#78350F" stroke="#FACC15" stroke-width="1.6"/>
        </g>

        <!-- Mõ gỗ & Chuông đồng cúng dường -->
        <g transform="translate(454,376)">
          <ellipse cx="0" cy="2" rx="16" ry="12" fill="#B45309" stroke="#FEF08A" stroke-width="1.4"/>
          <path d="M-12,2 H10" stroke="#451A03" stroke-width="2.5"/>
        </g>
        <g transform="translate(626,374)">
          <path d="M-14,12 Q-12,-10 0,-12 Q12,-10 14,12 Z" fill="#D97706" stroke="#FEF08A" stroke-width="1.5"/>
          <circle cx="0" cy="-13" r="3" fill="#FACC15"/>
        </g>

        <!-- Đôi Đèn Nến Long Phụng + Đĩa Ngũ Quả + Đôi Bình Sen Ngọc Bích -->
        <g transform="translate(362,348)">
          <rect x="-9" y="-34" width="18" height="58" rx="3" fill="#DC2626" stroke="#FEF08A" stroke-width="1.3"/>
          <path d="M-4,-22 Q4,-10 -4,2 Q4,12 -3,18" fill="none" stroke="#FACC15" stroke-width="1.3" opacity="0.8"/>
          <path class="bh-flame" d="M0,-58 Q9,-42 0,-34 Q-9,-42 0,-58 Z" fill="#FDE047"/>
          <circle cx="0" cy="-44" r="18" fill="#FEF08A" opacity="0.32"/>
          <rect x="-20" y="24" width="40" height="10" rx="3" fill="#B45309" stroke="#FEF08A" stroke-width="1.4"/>
        </g>
        <g transform="translate(718,348)">
          <rect x="-9" y="-34" width="18" height="58" rx="3" fill="#DC2626" stroke="#FEF08A" stroke-width="1.3"/>
          <path d="M4,-22 Q-4,-10 4,2 Q-4,12 3,18" fill="none" stroke="#FACC15" stroke-width="1.3" opacity="0.8"/>
          <path class="bh-flame" d="M0,-58 Q9,-42 0,-34 Q-9,-42 0,-58 Z" fill="#FDE047"/>
          <circle cx="0" cy="-44" r="18" fill="#FEF08A" opacity="0.32"/>
          <rect x="-20" y="24" width="40" height="10" rx="3" fill="#B45309" stroke="#FEF08A" stroke-width="1.4"/>
        </g>
        ${fruitTray(412, 362)}${fruitTray(668, 362)}
        <g transform="translate(278,358)">
          <ellipse cx="0" cy="10" rx="20" ry="26" fill="#0D9488" stroke="#CCFBF1" stroke-width="1.6"/>
          <rect x="-9" y="-22" width="18" height="10" rx="3" fill="#0F766E" stroke="#CCFBF1" stroke-width="1.3"/>
          <line x1="-5" y1="-16" x2="-15" y2="-54" stroke="#15803D" stroke-width="2.6"/>
          <line x1="0" y1="-16" x2="0" y2="-62" stroke="#15803D" stroke-width="2.6"/>
          <line x1="5" y1="-16" x2="14" y2="-50" stroke="#15803D" stroke-width="2.6"/>
          <circle cx="-15" cy="-56" r="10" fill="#F472B6" stroke="#FFF1F2" stroke-width="1.1"/>
          <circle cx="0" cy="-65" r="11" fill="#FB7185" stroke="#FFF1F2" stroke-width="1.1"/>
          <circle cx="14" cy="-52" r="9" fill="#F9A8D4" stroke="#FFF1F2" stroke-width="1"/>
        </g>
        <g transform="translate(802,358)">
          <ellipse cx="0" cy="10" rx="20" ry="26" fill="#0D9488" stroke="#CCFBF1" stroke-width="1.6"/>
          <rect x="-9" y="-22" width="18" height="10" rx="3" fill="#0F766E" stroke="#CCFBF1" stroke-width="1.3"/>
          <line x1="-5" y1="-16" x2="-14" y2="-50" stroke="#15803D" stroke-width="2.6"/>
          <line x1="0" y1="-16" x2="0" y2="-62" stroke="#15803D" stroke-width="2.6"/>
          <line x1="5" y1="-16" x2="15" y2="-54" stroke="#15803D" stroke-width="2.6"/>
          <circle cx="-14" cy="-52" r="9" fill="#F9A8D4" stroke="#FFF1F2" stroke-width="1"/>
          <circle cx="0" cy="-65" r="11" fill="#FB7185" stroke="#FFF1F2" stroke-width="1.1"/>
          <circle cx="15" cy="-56" r="10" fill="#F472B6" stroke="#FFF1F2" stroke-width="1.1"/>
        </g>

        <!-- 3 Bồ Đoàn Thêu Kim Tuyến Quỳ Lễ Phật -->
        <g>
          <ellipse cx="300" cy="608" rx="76" ry="27" fill="#991B1B" stroke="#FACC15" stroke-width="3"/>
          <ellipse cx="300" cy="605" rx="58" ry="18" fill="none" stroke="#FEF08A" stroke-width="1.2" stroke-dasharray="6 4"/>
          <ellipse cx="540" cy="614" rx="88" ry="30" fill="#B45309" stroke="#FEF08A" stroke-width="3.6"/>
          <ellipse cx="540" cy="611" rx="68" ry="21" fill="none" stroke="#FEF9C3" stroke-width="1.4" stroke-dasharray="7 4"/>
          <ellipse cx="780" cy="608" rx="76" ry="27" fill="#991B1B" stroke="#FACC15" stroke-width="3"/>
          <ellipse cx="780" cy="605" rx="58" ry="18" fill="none" stroke="#FEF08A" stroke-width="1.2" stroke-dasharray="6 4"/>
        </g>
      </svg>`;
    }

    function openBuddhaHallModal() {
      if (!state) return;
      if (typeof state.buddhaBlessing !== 'number') state.buddhaBlessing = 20;
      const getWorshippers = () => [
        ...getDowagers(),
        getEmperor(),
        getEmpress(),
        ...getConsorts(false),
        ...getColdPalace(true)
      ].filter(Boolean);
      let activeWorshipperId = (getWorshippers()[0] || {}).id || '';

      function renderBuddha(keepPos = false) {
        const lore = getDynastyLore();
        const list = getWorshippers();
        if (!list.some(x => x.id === activeWorshipperId) && list.length) activeWorshipperId = list[0].id;
        const cur = list.find(x => x.id === activeWorshipperId) || list[0];
        const centerChar = cur;
        const leftChar = list.find(x => x.id !== cur?.id && x.role === 'dowager') || list.find(x => x.id !== cur?.id);
        const rightChar = list.find(x => x.id !== cur?.id && x.id !== leftChar?.id);
        const isCold = Boolean(cur && (cur.role === 'cold_palace' || cur.coldPalace));

        const cushionSlot = (ch, x, y, isCenter = false) => ch ? `
          <button type="button" class="buddha-cushion-slot ${isCenter ? 'active' : ''}" style="left:${x}px; top:${y}px; background:transparent; border:none; padding:0;" data-bh-pick="${ch.id}">
            <div class="portrait-box ${isCenter ? 'w-24 h-24' : 'w-20 h-20'}">${generatePortraitSVG(ch)}</div>
            <div class="px-2.5 py-0.5 rounded-full bg-[#3A0A0A]/92 text-[#FFEBA8] border border-[#FACC15] text-[10.5px] font-bold whitespace-nowrap shadow">
              ${isCenter ? '🙏 ' : ''}${escapeCloudHtml(ch.given || ch.name)} (${escapeCloudHtml(ch.rank)})
            </div>
          </button>
        ` : '';

        openModal(
          `🪷 ${lore.buddhaHallName} — Dâng Hương & Cầu Phúc`,
          `
            <div class="flex flex-wrap items-center justify-between gap-1.5 shrink-0">
              <div class="flex items-center gap-1">
                <button id="bh-zoom-out" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-xs">−</button>
                <span id="bh-zoom-label" class="text-xs font-bold text-[#8B1E1E] min-w-[40px] text-center">76%</span>
                <button id="bh-zoom-in" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-xs">+</button>
                <button id="bh-zoom-reset" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-xs">Đặt lại</button>
              </div>
              <div class="flex items-center gap-1.5">
                ${typeof renderAutoPillHtml === 'function' ? renderAutoPillHtml('autoBuddhaHall', 'Tự dâng hương') : ''}
                <span class="px-2.5 py-1 rounded-full bg-[#FFF7DF] text-[#8B1E1E] border border-[#C9A24B] text-[11px] font-extrabold">
                  ✨ Phúc Khí: ${state.buddhaBlessing}
                </span>
              </div>
            </div>

            <div id="bh-viewport" class="tree-viewport manor-viewport">
              <div id="bh-canvas" class="buddha-hall-canvas">
                ${buildBuddhaHallSvg()}
                ${cushionSlot(leftChar, 300, 540, false)}
                ${cushionSlot(centerChar, 540, 545, true)}
                ${cushionSlot(rightChar, 780, 540, false)}
              </div>
            </div>

            <div class="rounded-xl border-2 border-[#C9A24B] bg-[#FFF9EC] p-2 shrink-0 space-y-2 text-xs">
              ${cur ? `
                <div class="flex items-center gap-2.5 p-1.5 rounded-xl bg-white/95 border border-[#D9C9A8]">
                  <div class="portrait-box ${cur.rank === 'Hoàng hậu' ? 'empress-box' : (cur.role === 'emperor' ? 'emperor-box' : (cur.role === 'dowager' ? 'dowager-box' : ''))} w-12 h-12 shrink-0">${generatePortraitSVG(cur)}</div>
                  <div class="min-w-0 flex-1 space-y-0.5">
                    <div class="flex items-center justify-between gap-1.5">
                      <span class="font-royal font-extrabold text-xs sm:text-sm text-[#8B1E1E] truncate">${escapeCloudHtml(cur.name)}</span>
                      <span class="px-2 py-0.5 rounded-full bg-[#EFE3CE] text-[#8B1E1E] text-[9.5px] font-bold shrink-0">${escapeCloudHtml(cur.rank)}</span>
                    </div>
                    <div class="flex flex-wrap items-center gap-1.5 text-[10px] font-bold text-[#5C4634]">
                      <span>📿 Kinh: ${cur.buddhaMerit || 0}</span>
                      <span>• ❤️ +${cur.healthBonus || 0}</span>
                      ${cur.ill ? '<span class="text-red-700">• 🤒 Đang bệnh</span>' : '<span class="text-emerald-700">• ✨ Khỏe</span>'}
                      ${isCold ? '<span class="text-slate-600">• 🏚️ Lãnh cung</span>' : ''}
                    </div>
                  </div>
                </div>
              ` : ''}
              <div data-keep-scroll="bh-picker" class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                ${list.slice(0, 18).map(ch => `
                  <button type="button" class="flex items-center gap-1.5 pl-1 pr-2 py-1 rounded-xl border shrink-0 transition ${ch.id === cur?.id ? 'bg-[#8B1E1E] text-[#FFEBA8] border-[#F2D16B] shadow-sm' : 'bg-white text-[#3A2618] border-[#D5BF94] hover:border-[#8B1E1E]'}" data-bh-pick="${ch.id}">
                    <div class="portrait-box w-8 h-8 shrink-0" style="border-radius:0.5rem;">${generatePortraitSVG(ch)}</div>
                    <div class="text-left leading-tight">
                      <div class="text-[10.5px] font-extrabold whitespace-nowrap">${escapeCloudHtml(ch.given || ch.name)}</div>
                      <div class="text-[8.5px] opacity-85 whitespace-nowrap">${escapeCloudHtml(ch.coldPalace ? 'Lãnh cung' : ch.rank)}</div>
                    </div>
                  </button>
                `).join('')}
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                <button id="bh-act-incense" type="button" class="btn-gold py-1.5 rounded-xl text-[11px]">🕯️ Dâng Hương (-15)</button>
                <button id="bh-act-sutra" type="button" class="btn-soft py-1.5 rounded-xl text-[11px]">📜 Chép Kinh</button>
                <button id="bh-act-fertility" type="button" class="btn-primary py-1.5 rounded-xl text-[11px]">🕊️ Phóng Sinh (-25)</button>
                <button id="bh-act-pardon" type="button" class="btn-soft py-1.5 rounded-xl text-[11px]" ${!isCold ? 'disabled style="opacity:0.45"' : ''}>🙏 Ân Xá (-30✨)</button>
              </div>
            </div>
          `,
          'buddha_hall'
        );

        const card = document.getElementById('modal-card');
        if (card) { card.classList.remove('kvk-hub-wide', 'edict-wide'); card.classList.add('manor-wide'); }
        if (typeof bindAutoPillButtons === 'function') bindAutoPillButtons(() => renderBuddha(true));

        const ctl = bindGenericPanZoom({
          vpId: 'bh-viewport', cvId: 'bh-canvas', lblId: 'bh-zoom-label',
          zinId: 'bh-zoom-in', zoutId: 'bh-zoom-out', zrstId: 'bh-zoom-reset',
          contentW: 1080, contentH: 680,
          getState: () => ({ s: buddhaScale, x: buddhaX, y: buddhaY }),
          setState: (s, x, y) => { buddhaScale = s; buddhaX = x; buddhaY = y; },
          getCtrl: () => buddhaPanAbortCtrl, setCtrl: (c) => { buddhaPanAbortCtrl = c; }
        });
        if (keepPos) ctl.apply();
        else setTimeout(ctl.center, 25);

        document.querySelectorAll('[data-bh-pick]').forEach(b => b.addEventListener('click', () => {
          activeWorshipperId = b.dataset.bhPick;
          renderBuddha(true);
        }));

        document.getElementById('bh-act-incense')?.addEventListener('click', () => {
          if (!cur) return;
          if (state.treasury < 15) { showToast('Không đủ 15 Ngân khố!', true); return; }
          state.treasury -= 15;
          state.buddhaBlessing = (state.buddhaBlessing || 0) + 12;
          state.morale = clamp((state.morale || 70) + 4);
          state.haremTension = clamp((state.haremTension || 30) - 6);
          cur.prestige = clamp((cur.prestige || 45) + 5);
          addLog(`🪷 ${cur.name} dâng hương tại ${lore.buddhaHallName} (+12 Phúc khí, +4 Dân tâm, giảm sóng ngầm).`);
          saveGame(); renderAll(); renderBuddha(true);
          showToast(`🕯️ ${cur.given || cur.name} đã dâng hương tích phúc!`, true);
        });

        document.getElementById('bh-act-sutra')?.addEventListener('click', () => {
          if (!cur) return;
          state.buddhaBlessing = (state.buddhaBlessing || 0) + 6;
          cur.ill = false;
          cur.healthBonus = Math.min(25, (cur.healthBonus || 0) + 4);
          cur.buddhaMerit = (cur.buddhaMerit || 0) + 1;
          addLog(`📜 ${cur.name} thành tâm chép kinh nơi ${lore.buddhaHallName}, thân tâm an lạc, giải trừ bệnh tật.`);
          saveGame(); renderAll(); renderBuddha(true);
          showToast(`📜 ${cur.given || cur.name} chép kinh tĩnh tâm (+4 Khí huyết)!`, true);
        });

        document.getElementById('bh-act-fertility')?.addEventListener('click', () => {
          if (!cur) return;
          if (state.treasury < 25) { showToast('Không đủ 25 Ngân khố!', true); return; }
          state.treasury -= 25;
          state.buddhaBlessing = (state.buddhaBlessing || 0) + 15;
          if (cur.role === 'consort' && !cur.pregnant && !cur.confined && Math.random() < 0.35) {
            cur.pregnant = true;
            addLog(`🌸 Linh ứng ${lore.buddhaHallName}! ${cur.name} phóng sinh cầu tự và bất ngờ hoài long thai!`);
            showToast(`🌸 Linh ứng! ${cur.given} đã hoài long thai!`, true);
          } else {
            cur.favor = clamp((cur.favor || 50) + 6);
            addLog(`🕊️ ${cur.name} phóng sinh cầu tự tại ${lore.buddhaHallName} (+15 Phúc khí, +6 Thánh sủng).`);
            showToast(`🕊️ Đã phóng sinh cầu phúc (+15 Phúc khí)!`, true);
          }
          saveGame(); renderAll(); renderBuddha(true);
        });

        document.getElementById('bh-act-pardon')?.addEventListener('click', () => {
          if (!cur || !isCold) return;
          if ((state.buddhaBlessing || 0) < 30) { showToast('Cần tối thiểu 30 Phúc khí để cảm động thánh tâm xin ân xá!', true); return; }
          state.buddhaBlessing -= 30;
          cur.coldPalace = false;
          cur.role = 'consort';
          cur.rank = CONSORT_RANKS[0];
          cur.confined = false;
          addLog(`🙏 Nhờ thành tâm lễ Phật tại ${lore.buddhaHallName}, ${cur.name} được Hoàng thượng ân xá rời Lãnh cung, phục vị ${cur.rank}!`);
          saveGame(); renderAll(); renderBuddha(true);
          showToast(`🙏 Đã ân xá cho ${cur.given} rời Lãnh cung!`, true);
        });
      }

      renderBuddha(false);
    }

    // -------------------------------------------------------------------------
    // C. THÚ CƯNG CUNG ĐÌNH (4 SVG), THƯƠNG HỘI, BÍ MẬT, SINH THẦN, KHÂM THIÊN GIÁM, THƯ HÒA THÂN
    // -------------------------------------------------------------------------
    function svgRoyalPet(type) {
      if (type === 'cat') {
        return `<svg viewBox="0 0 80 80" width="60" height="60"><rect width="80" height="80" rx="14" fill="#FFF7ED"/><polygon points="22,30 26,12 38,24" fill="#FFFFFF" stroke="#D6C5A2" stroke-width="1.5"/><polygon points="58,30 54,12 42,24" fill="#FFFFFF" stroke="#D6C5A2" stroke-width="1.5"/><polygon points="25,26 27,17 34,24" fill="#FBCFE8"/><polygon points="55,26 53,17 46,24" fill="#FBCFE8"/><ellipse cx="40" cy="44" rx="22" ry="19" fill="#FFFFFF" stroke="#D6C5A2" stroke-width="1.5"/><circle cx="32" cy="41" r="3" fill="#0EA5E9"/><circle cx="48" cy="41" r="3" fill="#0EA5E9"/><polygon points="40,45 37,48 43,48" fill="#F472B6"/><path d="M35,51 Q40,55 45,51" fill="none" stroke="#9F1239" stroke-width="1.4"/><path d="M24,60 Q40,66 56,60" fill="none" stroke="#DC2626" stroke-width="4" stroke-linecap="round"/><circle cx="40" cy="64" r="4.5" fill="#FACC15" stroke="#92400E" stroke-width="1"/></svg>`;
      }
      if (type === 'dog') {
        return `<svg viewBox="0 0 80 80" width="60" height="60"><rect width="80" height="80" rx="14" fill="#FEF3C7"/><ellipse cx="19" cy="42" rx="9" ry="16" fill="#92400E"/><ellipse cx="61" cy="42" rx="9" ry="16" fill="#92400E"/><ellipse cx="40" cy="43" rx="22" ry="19" fill="#FDE68A" stroke="#B45309" stroke-width="1.4"/><ellipse cx="40" cy="49" rx="11" ry="8" fill="#FFFBEB"/><circle cx="31" cy="39" r="3.2" fill="#1C1917"/><circle cx="49" cy="39" r="3.2" fill="#1C1917"/><ellipse cx="40" cy="46" rx="4" ry="2.8" fill="#1C1917"/><path d="M26,61 Q40,67 54,61" fill="none" stroke="#B91C1C" stroke-width="4.5" stroke-linecap="round"/><circle cx="40" cy="65" r="4" fill="#FACC15"/></svg>`;
      }
      if (type === 'parrot') {
        return `<svg viewBox="0 0 80 80" width="60" height="60"><rect width="80" height="80" rx="14" fill="#ECFDF5"/><line x1="12" y1="64" x2="68" y2="64" stroke="#92400E" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="40" cy="44" rx="16" ry="21" fill="#10B981" stroke="#065F46" stroke-width="1.4"/><path d="M26,38 Q40,28 54,38 Q48,54 40,58 Q32,54 26,38 Z" fill="#EF4444" opacity="0.88"/><circle cx="40" cy="24" r="12" fill="#059669"/><circle cx="35" cy="22" r="2.6" fill="#FFFFFF"/><circle cx="35" cy="22" r="1.3" fill="#0F172A"/><path d="M44,23 Q55,24 51,33 Q45,30 44,23 Z" fill="#FACC15" stroke="#92400E" stroke-width="1"/></svg>`;
      }
      return `<svg viewBox="0 0 80 80" width="60" height="60"><rect width="80" height="80" rx="14" fill="#EFF6FF"/><path d="M30,26 L22,10 M26,18 L18,16 M50,26 L58,10 M54,18 L62,16" stroke="#D97706" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="40" cy="46" rx="19" ry="18" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/><ellipse cx="22" cy="36" rx="7" ry="4" transform="rotate(-25 22 36)" fill="#F8FAFC" stroke="#CBD5E1"/><ellipse cx="58" cy="36" rx="7" ry="4" transform="rotate(25 58 36)" fill="#F8FAFC" stroke="#CBD5E1"/><circle cx="33" cy="43" r="2.8" fill="#1E293B"/><circle cx="47" cy="43" r="2.8" fill="#1E293B"/><ellipse cx="40" cy="52" rx="3.5" ry="2.5" fill="#475569"/><circle cx="40" cy="32" r="3" fill="#FACC15"/></svg>`;
    }

    function ensureRoyalPets() {
      if (!state) return [];
      const lore = getDynastyLore();
      const pn = Array.isArray(lore.petNames) ? lore.petNames : ['Mèo Ngọc Hoàng Cung', 'Chó Ngự Kinh Đô', 'Vẹt Xanh Biết Nói', 'Bạch Lộc Ngự Uyển'];
      if (!Array.isArray(state.royalPets) || state.royalPets.length < 4) {
        state.royalPets = [
          { id: 'pet_cat',    type: 'cat',    name: pn[0], cost: 45, owned: false, ownerId: null, perk: '+4 Thánh sủng • Giảm sóng ngầm' },
          { id: 'pet_dog',    type: 'dog',    name: pn[1], cost: 55, owned: false, ownerId: null, perk: 'Phát hiện độc dược bảo hộ chủ nhân' },
          { id: 'pet_parrot', type: 'parrot', name: pn[2], cost: 60, owned: false, ownerId: null, perk: 'Giảm 50% phí điều tra Bí Mật Ẩn' },
          { id: 'pet_deer',   type: 'deer',   name: pn[3], cost: 80, owned: false, ownerId: null, perk: '+6 Dân tâm • +10 Phúc khí/năm' }
        ];
      }
      return state.royalPets;
    }

    function openRoyalPetOwnerPicker(petId, onDone) {
      const pt = ensureRoyalPets().find(x => x.id === petId);
      if (!pt || !state) return;
      const owners = [getEmperor(), ...getDowagers(), ...getConsorts(true)].filter(Boolean);
      const wrap = document.createElement('div');
      wrap.className = 'kvk-royal-picker-backdrop';
      wrap.innerHTML = `
        <div class="kvk-royal-picker-card">
          <div class="royal-confirm-head">
            <div class="flex items-center gap-2 min-w-0">
              <span>👑</span>
              <h4 class="font-royal text-sm font-bold truncate">Chọn Chủ Nhân Cho ${escapeCloudHtml(pt.name)}</h4>
            </div>
            <button type="button" class="pet-pk-close text-[#FFEBA8] font-bold text-lg px-1 leading-none">×</button>
          </div>
          <div class="p-3 space-y-1.5 overflow-y-auto flex-1">
            <button type="button" class="kvk-picker-opt ${!pt.ownerId ? 'active' : ''}" data-pick-owner="">
              <div class="flex items-center gap-2">
                <span class="text-xl">🏡</span>
                <div>
                  <div class="text-xs font-bold text-[#8B1E1E]">Ngự Uyển Chung</div>
                  <div class="text-[10px] text-[#765840]">Thả tự do trong Ngự Uyển Thú Cưng</div>
                </div>
              </div>
              ${!pt.ownerId ? '<span class="text-xs font-extrabold text-[#8B1E1E]">✓</span>' : ''}
            </button>
            ${owners.map(o => {
              const isAct = pt.ownerId === o.id;
              return `
                <button type="button" class="kvk-picker-opt ${isAct ? 'active' : ''}" data-pick-owner="${o.id}">
                  <div class="flex items-center gap-2 min-w-0">
                    <div class="portrait-box w-9 h-9 shrink-0">${generatePortraitSVG(o)}</div>
                    <div class="min-w-0">
                      <div class="text-xs font-bold text-[#3A2618] truncate">${escapeCloudHtml(o.name)}</div>
                      <div class="text-[10px] text-[#765840] truncate">${escapeCloudHtml(o.rank)}</div>
                    </div>
                  </div>
                  ${isAct ? '<span class="text-xs font-extrabold text-[#8B1E1E]">✓</span>' : ''}
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
      document.body.appendChild(wrap);
      const close = () => { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); };
      wrap.addEventListener('click', (e) => { if (e.target === wrap) close(); });
      wrap.querySelector('.pet-pk-close')?.addEventListener('click', close);
      wrap.querySelectorAll('[data-pick-owner]').forEach(btn => btn.addEventListener('click', () => {
        pt.ownerId = btn.dataset.pickOwner || null;
        saveGame();
        close();
        if (typeof onDone === 'function') onDone();
        showToast(`👑 Đã giao ${pt.name} cho ${pt.ownerId ? (getChar(pt.ownerId)?.given || 'Chủ nhân mới') : 'Ngự Uyển chung'}!`, true);
      }));
    }

    function openRoyalPetRenameModal(petId, onDone) {
      const pt = ensureRoyalPets().find(x => x.id === petId);
      if (!pt || !state) return;
      const presets = pt.type === 'cat'
        ? ['Tuyết Cầu', 'Bạch Ngọc', 'Tiểu Bạch', 'Ngọc Lộ', 'Cẩm Lý']
        : (pt.type === 'dog'
          ? ['Kim Sư', 'Phúc Bảo', 'Tiểu Hoàng', 'Ngự Khuyển', 'Cát Tường']
          : (pt.type === 'parrot'
            ? ['Thúy Vũ', 'Linh Lung', 'Ngọc Khê', 'Thanh Yến', 'Bảo Châu']
            : ['Tiên Lộc', 'Bạch Vân', 'Thụy Lộc', 'Linh Chi', 'Ngọc Lộc']));
      const wrap = document.createElement('div');
      wrap.className = 'kvk-royal-picker-backdrop';
      wrap.innerHTML = `
        <div class="kvk-royal-picker-card">
          <div class="royal-confirm-head">
            <div class="flex items-center gap-2 min-w-0">
              <span>🏷️</span>
              <h4 class="font-royal text-sm font-bold truncate">Ban Tên Cho Thú Cưng</h4>
            </div>
            <button type="button" class="pet-rn-close text-[#FFEBA8] font-bold text-lg px-1 leading-none">×</button>
          </div>
          <div class="p-3.5 space-y-2.5 text-xs">
            <div class="flex items-center gap-2.5 bg-[#FFF8EB] border border-[#C9A24B] rounded-xl p-2">
              <div class="shrink-0 rounded-lg overflow-hidden border border-[#C9A24B]">${svgRoyalPet(pt.type)}</div>
              <div class="min-w-0">
                <div class="font-royal font-bold text-[#8B1E1E]">Tên hiện tại: ${escapeCloudHtml(pt.name)}</div>
                <div class="text-[10px] text-[#765840]">Chọn tên cung đình gợi ý hoặc tự đặt tên mới</div>
              </div>
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${presets.map(n => `<button type="button" class="pet-rn-preset px-2.5 py-1 rounded-full border border-[#C9A24B] bg-[#FFFDF8] text-[11px] font-bold text-[#8B1E1E] hover:bg-[#FFF3DA]" data-rn-val="${n}">${n}</button>`).join('')}
            </div>
            <input id="pet-rn-input" type="text" maxlength="24" value="${escapeCloudHtml(pt.name)}" placeholder="Nhập tên thú cưng..." class="w-full px-3 py-2 rounded-xl border-2 border-[#C9A24B] bg-white text-xs font-bold text-[#3A2618] focus:outline-none focus:border-[#8B1E1E]" />
            <div class="grid grid-cols-2 gap-2 pt-1">
              <button type="button" class="pet-rn-close btn-soft py-2 rounded-xl text-xs">Hủy</button>
              <button id="pet-rn-save" type="button" class="btn-gold py-2 rounded-xl text-xs">👑 Xác Nhận Tên</button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(wrap);
      const close = () => { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); };
      const inp = wrap.querySelector('#pet-rn-input');
      wrap.addEventListener('click', (e) => { if (e.target === wrap) close(); });
      wrap.querySelectorAll('.pet-rn-close').forEach(b => b.addEventListener('click', close));
      wrap.querySelectorAll('.pet-rn-preset').forEach(b => b.addEventListener('click', () => {
        if (inp) inp.value = b.dataset.rnVal || '';
      }));
      wrap.querySelector('#pet-rn-save')?.addEventListener('click', () => {
        const val = inp ? inp.value.trim().slice(0, 24) : '';
        if (!val) { showToast('Vui lòng nhập tên cho thú cưng!', true); return; }
        pt.name = val;
        saveGame();
        close();
        if (typeof onDone === 'function') onDone();
        showToast(`🏷️ Đã ban tên mới: ${val}!`, true);
      });
    }

    function buildPetSanctuarySvg() {
      const lore = getDynastyLore();
      const blossomTree = (x, y, s = 1, c1 = '#F472B6', c2 = '#FBCFE8') => `<g transform="translate(${x},${y}) scale(${s})">
        <ellipse cx="2" cy="18" rx="18" ry="6" fill="#14532D" opacity="0.22"/>
        <path d="M-2,18 Q-1,4 -9,-8 M2,18 Q3,4 10,-6" stroke="#6B3E26" stroke-width="4" fill="none" stroke-linecap="round"/>
        <circle cx="-13" cy="-12" r="14" fill="${c1}"/><circle cx="12" cy="-10" r="13" fill="${c1}"/>
        <circle cx="0" cy="-21" r="15" fill="${c2}"/><circle cx="-4" cy="-8" r="9" fill="#FFF1F2" opacity="0.82"/>
      </g>`;
      const bamboo = (x, y) => `<g transform="translate(${x},${y})">
        <path d="M-12,24 Q-10,0 -14,-34 M0,24 Q2,-4 -2,-42 M12,24 Q14,0 10,-30" stroke="#15803D" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <ellipse cx="-19" cy="-22" rx="8" ry="3" transform="rotate(-25 -19 -22)" fill="#22C55E"/>
        <ellipse cx="-7" cy="-32" rx="9" ry="3" transform="rotate(20 -7 -32)" fill="#4ADE80"/>
        <ellipse cx="7" cy="-28" rx="8" ry="3" transform="rotate(-18 7 -28)" fill="#22C55E"/>
        <ellipse cx="16" cy="-18" rx="8" ry="3" transform="rotate(24 16 -18)" fill="#4ADE80"/>
      </g>`;
      const flowerBed = (x, y) => `<g transform="translate(${x},${y})">
        <ellipse cx="0" cy="4" rx="22" ry="9" fill="#15803D" opacity="0.32"/>
        <circle cx="-11" cy="2" r="3.4" fill="#F472B6"/><circle cx="-3" cy="-2" r="3.6" fill="#FACC15"/>
        <circle cx="6" cy="1" r="3.4" fill="#FB7185"/><circle cx="13" cy="4" r="3" fill="#FFFDF5"/>
        <circle cx="1" cy="5" r="3" fill="#C084FC"/>
      </g>`;
      const lantern = (x, y) => `<g transform="translate(${x},${y})">
        <circle cx="0" cy="6" r="14" fill="#F97316" opacity="0.22"/>
        <ellipse cx="0" cy="6" rx="6.5" ry="8.5" fill="#EF4444" stroke="#FEF08A" stroke-width="1.2"/>
        <line x1="0" y1="14" x2="0" y2="21" stroke="#FACC15" stroke-width="1.4"/>
      </g>`;
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 660" width="1120" height="660" style="position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;">
        <defs>
          <linearGradient id="pgGrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#D7ECC0"/>
            <stop offset="52%" stop-color="#B9DD96"/>
            <stop offset="100%" stop-color="#9AC872"/>
          </linearGradient>
          <radialGradient id="pgPond" cx="46%" cy="42%" r="55%">
            <stop offset="0%" stop-color="#BAE6FD"/>
            <stop offset="55%" stop-color="#0EA5E9"/>
            <stop offset="100%" stop-color="#0369A1"/>
          </radialGradient>
          <linearGradient id="pgWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#991B1B"/>
            <stop offset="100%" stop-color="#5C1010"/>
          </linearGradient>
        </defs>

        <!-- Thảm cỏ Ngự Uyển & viền đá bao quanh -->
        <rect width="1120" height="660" fill="url(#pgGrass)"/>
        <ellipse cx="250" cy="240" rx="190" ry="110" fill="#CFE8B4" opacity="0.55"/>
        <ellipse cx="870" cy="240" rx="190" ry="110" fill="#CFE8B4" opacity="0.55"/>
        <ellipse cx="250" cy="520" rx="190" ry="105" fill="#CBE5AD" opacity="0.55"/>
        <ellipse cx="870" cy="520" rx="195" ry="105" fill="#CBE5AD" opacity="0.55"/>

        <!-- Tường cung son ngói lưu ly phía sau + Cổng vòm Nguyệt Môn -->
        <rect x="0" y="0" width="1120" height="86" fill="url(#pgWall)"/>
        <path d="M0,12 H1120 M0,24 H1120" stroke="#FACC15" stroke-width="1.6" opacity="0.45"/>
        <rect x="0" y="82" width="1120" height="10" fill="#FACC15"/>
        <circle cx="145" cy="86" r="32" fill="#450A0A" stroke="#FACC15" stroke-width="3"/>
        <circle cx="975" cy="86" r="32" fill="#450A0A" stroke="#FACC15" stroke-width="3"/>
        ${lantern(96, 62)}${lantern(194, 62)}${lantern(926, 62)}${lantern(1024, 62)}

        <!-- Hoành phi Ngự Uyển Thú Cưng -->
        <rect x="270" y="14" width="580" height="52" rx="12" fill="#4C0909" stroke="#FACC15" stroke-width="3"/>
        <rect x="278" y="20" width="564" height="40" rx="8" fill="none" stroke="#FEF08A" stroke-width="1.1" opacity="0.72"/>
        <text x="560" y="47" text-anchor="middle" font-family="Georgia,serif" font-size="19.5" font-weight="800" fill="#FFEBA8" letter-spacing="2">🐾 NGỰ UYỂN THÚ CƯNG • ${escapeCloudHtml(lore.capitalShort)}</text>

        <!-- Lối đi lát đá phiến chữ thập & đường viền -->
        <path d="M560,92 L560,652 M96,356 L1024,356" stroke="#C5AF89" stroke-width="52" stroke-linecap="round"/>
        <path d="M560,92 L560,652 M96,356 L1024,356" stroke="#F2E8D4" stroke-width="38" stroke-linecap="round"/>
        <path d="M560,92 L560,652 M96,356 L1024,356" stroke="#D4BC94" stroke-width="2" stroke-dasharray="12 10"/>

        <!-- Hồ Cá Koi Hoàng Gia trung tâm + Sen nở + Cá Koi + Cầu gỗ vòm đỏ -->
        <ellipse cx="560" cy="356" rx="146" ry="86" fill="#C7B28E"/>
        <ellipse cx="560" cy="356" rx="136" ry="78" fill="url(#pgPond)" stroke="#EFE4CE" stroke-width="5"/>
        <g stroke="#E0F2FE" stroke-width="1.5" fill="none" opacity="0.55">
          <path d="M465,332 q14,-5 28,0 t28,0"/>
          <path d="M608,376 q14,-5 28,0 t28,0"/>
        </g>
        <!-- Lá sen & hoa sen -->
        <circle cx="485" cy="336" r="14" fill="#15803D" opacity="0.9"/><circle cx="490" cy="331" r="6" fill="#F472B6" stroke="#FFF1F2" stroke-width="0.9"/>
        <circle cx="628" cy="378" r="15" fill="#16A34A" opacity="0.9"/><circle cx="632" cy="373" r="6.5" fill="#FB7185" stroke="#FFF1F2" stroke-width="0.9"/>
        <circle cx="508" cy="396" r="12" fill="#15803D" opacity="0.88"/>
        <circle cx="634" cy="322" r="11" fill="#16A34A" opacity="0.88"/><circle cx="636" cy="318" r="4.5" fill="#F9A8D4"/>
        <!-- Đàn cá Koi cam vàng đỏ -->
        <g><ellipse cx="518" cy="364" rx="10" ry="4" transform="rotate(-14 518 364)" fill="#F97316"/><polygon points="508,366 501,363 503,370" fill="#FB923C"/></g>
        <g><ellipse cx="602" cy="336" rx="9" ry="3.5" transform="rotate(18 602 336)" fill="#EF4444"/><polygon points="593,333 587,329 588,337" fill="#FCA5A5"/></g>
        <g><ellipse cx="578" cy="396" rx="8.5" ry="3.4" transform="rotate(-8 578 396)" fill="#FACC15"/></g>
        <!-- Cầu gỗ sơn son bắc qua Hồ Koi -->
        <g transform="translate(560,356)">
          <rect x="-26" y="-82" width="52" height="164" rx="6" fill="#DDD0B4" stroke="#78350F" stroke-width="2.2"/>
          <rect x="-30" y="-82" width="7" height="164" rx="2" fill="#991B1B" stroke="#FACC15" stroke-width="1"/>
          <rect x="23" y="-82" width="7" height="164" rx="2" fill="#991B1B" stroke="#FACC15" stroke-width="1"/>
          <circle cx="-26" cy="-64" r="4.5" fill="#FACC15"/><circle cx="26" cy="-64" r="4.5" fill="#FACC15"/>
          <circle cx="-26" cy="0" r="4.5" fill="#FACC15"/><circle cx="26" cy="0" r="4.5" fill="#FACC15"/>
          <circle cx="-26" cy="64" r="4.5" fill="#FACC15"/><circle cx="26" cy="64" r="4.5" fill="#FACC15"/>
        </g>

        <!-- Khu 1 (Trái trên): Cát Tường Miêu Các (Lầu mái cong đỏ vàng + khóm trúc) -->
        <g transform="translate(245,212)">
          <ellipse cx="0" cy="54" rx="122" ry="50" fill="#FFF7ED" stroke="#C9A24B" stroke-width="2.4" opacity="0.94"/>
          <rect x="-68" y="-44" width="136" height="58" rx="6" fill="#FFFDF8" stroke="#991B1B" stroke-width="2.4"/>
          <rect x="-52" y="-32" width="20" height="22" rx="3" fill="#FEF08A" stroke="#92400E" stroke-width="1.2"/>
          <rect x="32" y="-32" width="20" height="22" rx="3" fill="#FEF08A" stroke="#92400E" stroke-width="1.2"/>
          <rect x="-15" y="-26" width="30" height="40" rx="12" fill="#7C2D12" stroke="#FACC15" stroke-width="1.4"/>
          <path d="M-88,-38 Q0,-96 88,-38 L78,-34 L-78,-34 Z" fill="#991B1B" stroke="#FACC15" stroke-width="2.6"/>
          <path d="M-66,-56 Q0,-94 66,-56 Z" fill="#B91C1C" stroke="#FEF08A" stroke-width="1.8"/>
          <text x="0" y="-46" text-anchor="middle" font-size="11" font-weight="800" fill="#FFEBA8">CÁT TƯỜNG MIÊU CÁC</text>
        </g>

        <!-- Khu 2 (Phải trên): Ngự Khuyển Điện (Điện ngói hổ phách + đèn lồng) -->
        <g transform="translate(875,212)">
          <ellipse cx="0" cy="54" rx="122" ry="50" fill="#FEF3C7" stroke="#C9A24B" stroke-width="2.4" opacity="0.94"/>
          <rect x="-70" y="-44" width="140" height="58" rx="6" fill="#FFFBEB" stroke="#B45309" stroke-width="2.4"/>
          <rect x="-54" y="-32" width="20" height="22" rx="3" fill="#FDE68A" stroke="#92400E" stroke-width="1.2"/>
          <rect x="34" y="-32" width="20" height="22" rx="3" fill="#FDE68A" stroke="#92400E" stroke-width="1.2"/>
          <rect x="-16" y="-26" width="32" height="40" rx="4" fill="#92400E" stroke="#FEF08A" stroke-width="1.4"/>
          <path d="M-90,-38 Q0,-96 90,-38 L80,-34 L-80,-34 Z" fill="#B45309" stroke="#FEF08A" stroke-width="2.6"/>
          <path d="M-66,-56 Q0,-94 66,-56 Z" fill="#D97706" stroke="#FEF08A" stroke-width="1.8"/>
          <text x="0" y="-46" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFDF5">NGỰ KHUYỂN ĐIỆN</text>
        </g>

        <!-- Khu 3 (Trái dưới): Thúy Vũ Đình (Đình lục giác mái ngọc + giá đậu vàng) -->
        <g transform="translate(245,498)">
          <ellipse cx="0" cy="48" rx="122" ry="48" fill="#ECFDF5" stroke="#10B981" stroke-width="2.4" opacity="0.94"/>
          <rect x="-54" y="-42" width="6" height="58" fill="#991B1B"/><rect x="48" y="-42" width="6" height="58" fill="#991B1B"/>
          <path d="M-74,-38 Q0,-86 74,-38 L66,-34 L-66,-34 Z" fill="#047857" stroke="#FACC15" stroke-width="2.4"/>
          <rect x="-4" y="-44" width="8" height="60" fill="#92400E"/>
          <rect x="-42" y="-30" width="84" height="7" rx="3.5" fill="#D97706" stroke="#FEF08A" stroke-width="1.4"/>
          <text x="0" y="-46" text-anchor="middle" font-size="11" font-weight="800" fill="#FEF08A">THÚY VŨ ĐÌNH (VẸT)</text>
        </g>

        <!-- Khu 4 (Phải dưới): Bạch Lộc Hoa Viên (Cổng tròn + cây đào + tảng đá Thái Hồ) -->
        <g transform="translate(875,498)">
          <ellipse cx="0" cy="48" rx="126" ry="50" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2.4" opacity="0.92"/>
          <circle cx="-54" cy="-22" r="30" fill="none" stroke="#94A3B8" stroke-width="7"/>
          <circle cx="-54" cy="-22" r="26" fill="none" stroke="#E2E8F0" stroke-width="2"/>
          <ellipse cx="64" cy="10" rx="22" ry="12" fill="#94A3B8" stroke="#64748B" stroke-width="1.5"/>
          <rect x="64" y="-58" width="11" height="70" fill="#78350F"/>
          <circle cx="70" cy="-68" r="30" fill="#F472B6" opacity="0.9"/>
          <circle cx="48" cy="-52" r="21" fill="#F9A8D4" opacity="0.9"/>
          <circle cx="92" cy="-52" r="21" fill="#FB7185" opacity="0.9"/>
          <text x="-8" y="-62" text-anchor="middle" font-size="11" font-weight="800" fill="#1E3A8A">BẠCH LỘC HOA VIÊN</text>
        </g>

        <!-- Cây hoa, khóm trúc & bồn hoa trang trí 4 góc vườn -->
        ${blossomTree(78, 165, 1.05)}${blossomTree(1042, 165, 1.05, '#FB923C', '#FDE68A')}
        ${bamboo(82, 470)}${bamboo(1045, 455)}
        ${blossomTree(430, 148, 0.85)}${blossomTree(692, 148, 0.85, '#FB7185', '#FECDD3')}
        ${flowerBed(426, 294)}${flowerBed(696, 294)}${flowerBed(426, 428)}${flowerBed(696, 428)}
        ${flowerBed(86, 300)}${flowerBed(1036, 300)}${flowerBed(438, 608)}${flowerBed(686, 608)}
      </svg>`;
    }

    function openPetSanctuaryModal() {
      if (!state) return;
      const pets = ensureRoyalPets();
      let activePetId = (pets.find(p => p.owned) || pets[0]).id;
      const coords = {
        pet_cat:    { x: 245, y: 245 },
        pet_dog:    { x: 875, y: 245 },
        pet_parrot: { x: 245, y: 520 },
        pet_deer:   { x: 875, y: 520 }
      };

      function renderGarden(keepPos = false) {
        const list = ensureRoyalPets();
        const cur = list.find(p => p.id === activePetId) || list[0];
        if (typeof cur.affection !== 'number') cur.affection = 20;
        const emp = getEmperor();
        const owner = cur.ownerId ? getChar(cur.ownerId) : null;
        const badgePerson = owner || emp;

        const slotsHtml = list.map(pt => {
          const pos = coords[pt.id] || { x: 560, y: 350 };
          const isAct = pt.id === cur.id;
          const ow = pt.ownerId ? getChar(pt.ownerId) : emp;
          return `
            <button type="button" class="pet-garden-slot ${isAct ? 'active' : ''}" style="left:${pos.x}px; top:${pos.y}px; background:transparent; border:none; padding:0;" data-pg-pick="${pt.id}">
              ${pt.owned ? `
                <div class="relative flex items-end gap-1">
                  <div class="pet-avatar-ring w-20 h-20 flex items-center justify-center p-1">${svgRoyalPet(pt.type)}</div>
                  ${ow ? `<div class="portrait-box w-10 h-10 -ml-3 mb-0.5">${generatePortraitSVG(ow)}</div>` : ''}
                </div>
                <div class="px-2.5 py-0.5 rounded-full bg-[#681414]/95 text-[#FFEBA8] border border-[#FACC15] text-[10.5px] font-bold whitespace-nowrap shadow">
                  🐾 ${escapeCloudHtml(pt.name)} • ❤️ ${pt.affection || 20}
                </div>
              ` : `
                <div class="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/92 border-2 border-dashed border-[#C9A24B] text-[10.5px] font-bold text-[#765840] shadow">
                  <div class="w-8 h-8 rounded-lg overflow-hidden border border-[#D5BF94] opacity-80">${svgRoyalPet(pt.type)}</div>
                  <span>🔒 ${escapeCloudHtml(pt.name)}</span>
                </div>
              `}
            </button>
          `;
        }).join('');

        openModal(
          '🏡 Ngự Uyển Thú Cưng — Khu Nuôi Dưỡng Hoàng Gia',
          `
            <div class="flex flex-wrap items-center justify-between gap-1.5 shrink-0">
              <div class="flex items-center gap-1">
                <button id="pg-zoom-out" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-xs">−</button>
                <span id="pg-zoom-label" class="text-xs font-bold text-[#8B1E1E] min-w-[40px] text-center">74%</span>
                <button id="pg-zoom-in" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-xs">+</button>
                <button id="pg-zoom-reset" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-xs">Đặt lại</button>
              </div>
              <div class="flex items-center gap-1.5">
                ${typeof renderAutoPillHtml === 'function' ? renderAutoPillHtml('autoPetCare', 'Tự chăm sóc') : ''}
                <button id="pg-back-ia" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-[10.5px]">↩️ Nội Vụ Phủ</button>
              </div>
            </div>

            <div id="pg-viewport" class="tree-viewport manor-viewport">
              <div id="pg-canvas" class="pet-garden-canvas">
                ${buildPetSanctuarySvg()}
                ${slotsHtml}
              </div>
            </div>

            <div class="rounded-xl border-2 border-[#C9A24B] bg-[#FFF9EC] p-2 shrink-0 space-y-2 text-xs">
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2 min-w-0">
                  <div class="relative shrink-0">
                    <div class="rounded-lg overflow-hidden border border-[#C9A24B] w-11 h-11">${svgRoyalPet(cur.type)}</div>
                    ${badgePerson ? `<div class="portrait-box w-6 h-6 absolute -right-1.5 -bottom-1.5" style="border-width:1.5px;">${generatePortraitSVG(badgePerson)}</div>` : ''}
                  </div>
                  <div class="min-w-0">
                    <div class="font-royal font-bold text-xs sm:text-sm text-[#8B1E1E] truncate">${escapeCloudHtml(cur.name)} ${cur.owned ? `<span class="text-[10.5px] text-rose-700">❤️ ${cur.affection || 20}/100</span>` : ''}</div>
                    <div class="text-[10.5px] text-[#5C4634] truncate">${escapeCloudHtml(cur.perk)} • Chủ: <strong>${owner ? escapeCloudHtml(owner.given || owner.name) : 'Ngự Uyển'}</strong></div>
                  </div>
                </div>
                ${!cur.owned ? `<button id="pg-buy" type="button" class="btn-gold px-3 py-1.5 rounded-xl text-xs shrink-0">🐾 Đón (-${cur.cost}💰)</button>` : ''}
              </div>
              ${cur.owned ? `
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  <button id="pg-feed" type="button" class="btn-gold py-1.5 rounded-xl text-[11px]">🍖 Cho Ăn (-5)</button>
                  <button id="pg-play" type="button" class="btn-primary py-1.5 rounded-xl text-[11px]">💕 Vuốt Ve</button>
                  <button id="pg-rename" type="button" class="btn-soft py-1.5 rounded-xl text-[11px]">🏷️ Đổi Tên</button>
                  <button id="pg-owner" type="button" class="btn-soft py-1.5 rounded-xl text-[11px]">👑 Chọn Chủ</button>
                </div>
              ` : ''}
            </div>
          `,
          'pet_sanctuary'
        );

        const card = document.getElementById('modal-card');
        if (card) { card.classList.remove('kvk-hub-wide', 'edict-wide'); card.classList.add('manor-wide'); }
        if (typeof bindAutoPillButtons === 'function') bindAutoPillButtons(() => renderGarden(true));

        const ctl = bindGenericPanZoom({
          vpId: 'pg-viewport', cvId: 'pg-canvas', lblId: 'pg-zoom-label',
          zinId: 'pg-zoom-in', zoutId: 'pg-zoom-out', zrstId: 'pg-zoom-reset',
          contentW: 1120, contentH: 660,
          getState: () => ({ s: petGardenScale, x: petGardenX, y: petGardenY }),
          setState: (s, x, y) => { petGardenScale = s; petGardenX = x; petGardenY = y; },
          getCtrl: () => petGardenPanAbortCtrl, setCtrl: (c) => { petGardenPanAbortCtrl = c; }
        });
        if (keepPos) ctl.apply();
        else setTimeout(ctl.center, 25);

        document.getElementById('pg-back-ia')?.addEventListener('click', () => openInnerAffairsHubModal('pets'));
        document.querySelectorAll('[data-pg-pick]').forEach(b => b.addEventListener('click', () => {
          activePetId = b.dataset.pgPick;
          renderGarden(true);
        }));
        document.getElementById('pg-buy')?.addEventListener('click', () => {
          if (state.treasury < cur.cost) { showToast(`Không đủ ${cur.cost} Ngân khố!`, true); return; }
          state.treasury -= cur.cost; cur.owned = true; cur.affection = 25;
          addLog(`🐾 Đón thú cưng cung đình "${cur.name}" về Ngự Uyển Thú Cưng!`);
          saveGame(); renderAll(); renderGarden(true);
          showToast(`🐾 Đã đón ${cur.name} vào Ngự Uyển!`, true);
        });
        document.getElementById('pg-feed')?.addEventListener('click', () => {
          if (state.treasury < 5) { showToast('Không đủ 5 Ngân khố!', true); return; }
          state.treasury -= 5;
          cur.affection = Math.min(100, (cur.affection || 20) + 12);
          if (owner) owner.favor = clamp((owner.favor || 50) + 4);
          saveGame(); renderAll(); renderGarden(true);
          showToast(`🍖 Đã cho ${cur.name} ăn ngon (+12 Thân mật)!`, true);
        });
        document.getElementById('pg-play')?.addEventListener('click', () => {
          cur.affection = Math.min(100, (cur.affection || 20) + 6);
          if (owner) owner.favor = clamp((owner.favor || 50) + 3);
          state.haremTension = clamp((state.haremTension || 30) - 3);
          saveGame(); renderAll(); renderGarden(true);
          showToast(`💕 ${cur.name} quấn quýt vui vẻ (-3 Sóng ngầm)!`, true);
        });
        document.getElementById('pg-rename')?.addEventListener('click', () => {
          openRoyalPetRenameModal(cur.id, () => renderGarden(true));
        });
        document.getElementById('pg-owner')?.addEventListener('click', () => {
          openRoyalPetOwnerPicker(cur.id, () => renderGarden(true));
        });
      }

      renderGarden(false);
    }

    function ensureCommerceGuilds() {
      if (!state) return [];
      const vn = isVN();
      if (!Array.isArray(state.commerceGuilds) || state.commerceGuilds.length < 4) {
        state.commerceGuilds = [
          { id: 'com_silk',  icon: '🧵', name: vn ? 'Xưởng Lụa Vạn Phúc'   : 'Xưởng Gấm Tô Châu',  level: 1, baseIncome: 42, upgradeCost: 90 },
          { id: 'com_wine',  icon: '🍶', name: vn ? 'Tửu Lâu Kinh Thành'   : 'Tửu Lâu Trường An',  level: 1, baseIncome: 38, upgradeCost: 85 },
          { id: 'com_carav', icon: '🐪', name: vn ? 'Thương Thuyền Nam Hải': 'Thương Đội Tơ Lụa',  level: 0, baseIncome: 58, upgradeCost: 120 },
          { id: 'com_jade',  icon: '💎', name: vn ? 'Xưởng Ngọc Cố Đô'     : 'Mỏ Ngọc Phỉ Thúy',   level: 0, baseIncome: 70, upgradeCost: 150 }
        ];
      }
      return state.commerceGuilds;
    }

    function ensureAstrologyForYear() {
      if (!state) return null;
      if (state.astrologyState && state.astrologyState.year === state.year) return state.astrologyState;
      const omens = [
        { id: 'phoenix', icon: '🔥🦅', title: 'Phượng Hoàng Hiện Thế (Đại Cát)', good: true,  sky: '#1E3A8A', desc: 'Ánh hào quang ngũ sắc rọi sáng chính điện — quốc vận hưng thịnh, hậu cung hòa thuận!', fxText: '+8 Uy vọng • +6 Dân tâm' },
        { id: 'flower',  icon: '🌸✨', title: 'Mưa Hoa Đào Trái Mùa (Cát Tường)', good: true,  sky: '#831843', desc: 'Cánh hoa đào phủ kín Ngự Hoa Viên — điềm báo hỷ sự và long tự dồi dào.', fxText: '+5 Thánh sủng toàn hậu cung' },
        { id: 'comet',   icon: '☄️',  title: 'Sao Chổi Quét Ngang Đêm (Hung Tinh)', good: false, sky: '#1E1B4B', desc: 'Sao chổi sáng rực phương Bắc — kẻ gian dễ thừa cơ mua chuộc thầy bói vu oan phi tần!', fxText: 'Cần Tế Trời Giải Hạn (-30 Ngân khố)' },
        { id: 'eclipse', icon: '🌑',  title: 'Nhật Thực Giữa Ngọ (Dị Tượng)',     good: false, sky: '#0F172A', desc: 'Mặt trời bị che khuất giữa trưa, lòng dân hoang mang — triều đình cần lập đàn cầu an.', fxText: 'Cần Tế Trời Giải Hạn (-30 Ngân khố)' }
      ];
      const pick = rand(omens);
      state.astrologyState = { year: state.year, ...pick, resolved: false };
      return state.astrologyState;
    }

    function ensureHiddenSecret(c) {
      if (!c) return null;
      if (!c.hiddenSecret) {
        const pool = c.role === 'minister'
          ? ['Lén nhận bạc của thương hội muối', 'Qua lại mật thiết với phe đối địch', 'Giấu sổ sách lương thảo biên ải', 'Âm thầm nâng đỡ thân tín trong khoa cử']
          : ['Giấu thư từ thanh mai trúc mã ngoài cung', 'Từng mua chuộc tiểu thái giám tráo thẻ bài', 'Lén cất giữ dược liệu lạ trong rương gấm', 'Giấu giếm chuyện gia tộc bị đàn hặc', 'Lén liên kết với cung nữ phòng bên dò tin'];
        c.hiddenSecret = { text: rand(pool), revealed: false, handled: false };
      }
      return c.hiddenSecret;
    }

    function generatePrincessLettersForYear() {
      if (!state) return;
      if (!Array.isArray(state.princessLetters)) state.princessLetters = [];
      const marriedPcs = state.characters.filter(c => c.alive && c.role === 'princess' && c.married);
      if (!marriedPcs.length) return;
      const p = rand(marriedPcs);
      if (state.princessLetters.some(l => l.year === state.year && l.princessId === p.id)) return;
      const tpl = rand([
        { title: 'Thư Thăm Nhà & Đặc Sản Phương Xa', text: `Con gái ${p.name} kính thăm Phụ hoàng Mẫu hậu! Phủ ${p.marriedTo || 'phò mã'} bình an vô sự, con xin gửi biếu đặc sản và bạc lễ về kinh.`, reward: 'silver', val: 85 },
        { title: 'Báo Tin Vui Hạ Sinh Cháu Ngoại', text: `Khải bẩm Phụ hoàng Mẫu hậu, con vừa bình an hạ sinh cháu ngoại khỏe mạnh! Mong sớm có dịp bế cháu về cung vấn an Người.`, reward: 'morale', val: 8 },
        { title: 'Mật Báo Tình Hình Biên Cương', text: `Phò mã dò được động tĩnh biên ải nên con vội gửi mật thư về báo cho Phụ hoàng phòng bị sớm!`, reward: 'military', val: 9 }
      ]);
      state.princessLetters.unshift({
        id: uid('plet'), year: state.year, princessId: p.id, princessName: p.name,
        title: tpl.title, text: tpl.text, reward: tpl.reward, val: tpl.val, claimed: false
      });
      if (state.princessLetters.length > 15) state.princessLetters.length = 15;
    }

    function runYearlyV127Systems() {
      if (!state) return;
      const provs = ensurePveProvinces();
      const calm = provs.filter(p => !p.isCapital && !p.rebel);
      if (calm.length && Math.random() < 0.28) {
        const t = rand(calm);
        t.rebel = true;
        t.rebelName = rand(['Giặc Thảo Khấu', 'Hải Tặc Duyên Hải', 'Phản Quân Châu Phủ', 'Kỵ Binh Biên Ải']);
        t.power = randInt(58, 78);
        t.rewardSilver = randInt(120, 165);
        addLog(`🗺️ Biên báo: ${t.rebelName} quấy nhiễu tại ${t.name}!`);
      }
      if (isAutoFeatureOn('autoPveSuppress')) {
        const reb = provs.find(p => p.rebel);
        if (reb) {
          const gen = state.characters.find(c => c.alive && ((c.role === 'minister' && c.ministerSide === 'military') || c.role === 'prince_regent'));
          suppressPveRebellion(reb.id, gen ? gen.id : null, true);
        }
      }
      const guilds = ensureCommerceGuilds();
      const totalInc = guilds.reduce((acc, g) => acc + (g.level > 0 ? g.level * g.baseIncome : 0), 0);
      if (totalInc > 0 && isAutoFeatureOn('autoCommerce')) {
        state.treasury += totalInc;
        state.lastCommerceCollectYear = state.year;
        addLog(`🏪 Thương Hội Hoàng Gia thu lợi nhuận năm ${state.year}: +${totalInc} Ngân khố!`);
      }
      if (isAutoFeatureOn('autoBuddhaHall')) {
        state.buddhaBlessing = (state.buddhaBlessing || 20) + 8;
        state.haremTension = clamp((state.haremTension || 30) - 4);
      }
      if (isAutoFeatureOn('autoStipend') && state.lastStipendYear !== state.year) {
        state.lastStipendYear = state.year;
        getConsorts(true).forEach(c => { c.favor = clamp((c.favor || 50) + 2); });
      }
      if (isAutoFeatureOn('autoBirthdayBanquet') && state.lastBirthdayYear !== state.year) {
        state.lastBirthdayYear = state.year;
        state.prestige = clamp((state.prestige || 75) + 4);
        addLog(`🎂 Tổ chức Đại Tiệc Sinh Thần Hoàng Gia năm ${state.year}, lục cung dâng lễ chúc thọ (+4 Uy vọng).`);
      }
      const ast = ensureAstrologyForYear();
      if (ast && !ast.resolved && isAutoFeatureOn('autoAstronomer')) {
        ast.resolved = true;
        if (ast.good) { state.prestige = clamp((state.prestige || 75) + 5); state.morale = clamp((state.morale || 70) + 4); }
        else if (state.treasury >= 30) { state.treasury -= 30; state.morale = clamp((state.morale || 70) + 4); }
      }
      generatePrincessLettersForYear();
      if (isAutoFeatureOn('autoPrincessLetters') && Array.isArray(state.princessLetters)) {
        state.princessLetters.filter(l => !l.claimed).forEach(l => {
          l.claimed = true;
          if (l.reward === 'silver') state.treasury += l.val;
          else if (l.reward === 'morale') state.morale = clamp((state.morale || 70) + l.val);
          else if (l.reward === 'military') state.military = clamp((state.military || 70) + l.val);
        });
      }
      if (isAutoFeatureOn('autoPetCare')) {
        ensureRoyalPets().filter(p => p.owned).forEach(p => {
          if (p.type === 'deer') { state.morale = clamp((state.morale || 70) + 4); state.buddhaBlessing = (state.buddhaBlessing || 0) + 6; }
          if (p.type === 'cat') state.haremTension = clamp((state.haremTension || 30) - 4);
        });
      }
      if (isAutoFeatureOn('autoInvestigateSecrets')) {
        const targets = [...getConsorts(true), ...getMinisters().slice(0, 6)];
        targets.forEach(ensureHiddenSecret);
        const pending = targets.find(t => t.hiddenSecret && !t.hiddenSecret.handled);
        if (pending) {
          const sec = pending.hiddenSecret;
          if (!sec.revealed) {
            const cost = ensureRoyalPets().some(p => p.type === 'parrot' && p.owned) ? 10 : 20;
            if (state.treasury >= cost + 80) {
              state.treasury -= cost;
              sec.revealed = true;
              addLog(`🕵️ Mật thám tự động điều tra phanh phui bí mật của ${pending.name}: "${sec.text}".`);
            }
          } else {
            sec.handled = true;
            state.treasury += 65;
            addLog(`🖤 Mật thám xử lý bí mật của ${pending.name}, thu về +65 Ngân khố.`);
          }
        }
      }
      if (isAutoFeatureOn('autoCrownPrinceTrain')) {
        const cp = typeof getCrownPrince === 'function' ? getCrownPrince(true) : null;
        if (cp && cp.alive) {
          const usedNow = cp.lastTrainYear === state.year ? (cp.trainCountThisYear || 0) : 0;
          if (usedNow < 1 && state.treasury >= 140) {
            state.treasury -= 40;
            cp.lastTrainYear = state.year;
            cp.trainCountThisYear = usedNow + 1;
            cp.prestige = clamp((cp.prestige ?? 65) + randInt(5, 9));
            cp.power = clamp((cp.power ?? 65) + randInt(4, 7));
            cp.favor = clamp((cp.favor ?? 70) + randInt(3, 6));
            if (typeof adjustImperialApproval === 'function') adjustImperialApproval(2);
            ensureHistory(cp);
            cp.history.push(`Năm ${state.year}: Tự động rèn luyện đạo trị quốc tại Phủ Thái Tử (Đông Cung).`);
            addLog(`🏯 Tự rèn luyện Đông Cung: Hoàng Thái Tử ${cp.name} tinh tiến trị quốc (+Uy vọng, +Thế lực, +2 Triều Tâm).`);
          }
        }
      }
      if (isAutoFeatureOn('autoRoyalBrothers') && typeof getRoyalBrothers === 'function') {
        const bros = getRoyalBrothers(true);
        bros.forEach(b => { if (typeof syncRoyalBrotherStats === 'function') syncRoyalBrotherStats(b, 'balance'); });
        const risky = bros.filter(b => (b.ambition || 0) >= 55).sort((a, c) => (c.ambition || 0) - (a.ambition || 0))[0];
        if (risky && state.treasury >= 160) {
          state.treasury -= 50;
          if (typeof shiftRoyalBrotherAmbition === 'function') shiftRoyalBrotherAmbition(risky, -randInt(10, 16));
          if (typeof adjustImperialApproval === 'function') adjustImperialApproval(4);
          addLog(`👑 Tự an phủ Vương Gia: Ban thưởng cho ${risky.rank} ${risky.name} (-Dã tâm, +Trung thành, +4 Triều Tâm).`);
        }
      }
      if (isAutoFeatureOn('autoPrisonJudge')) {
        const prisoners = [...getPrisoners('minister'), ...getPrisoners('harem')].filter(p => (p.prisonConfession || 0) < 100);
        prisoners.slice(0, 2).forEach(curP => {
          const gain = randInt(18, 28);
          curP.prisonConfession = Math.min(100, (curP.prisonConfession || 0) + gain);
          curP.prisonHealth = Math.max(15, (curP.prisonHealth ?? 100) - randInt(4, 7));
          if (!Array.isArray(curP.prisonNotes)) curP.prisonNotes = [];
          let extra = '';
          if (curP.role === 'minister' && !curP._prisonSilverRecovered && curP.prisonConfession >= 60) {
            curP._prisonSilverRecovered = true;
            const silver = randInt(80, 190);
            state.treasury += silver;
            extra = ` — Truy thu +${silver}💰 tang vật!`;
            addLog(`⛓️ Thận Hình Ty tự xét xử ${curP.rank} ${curP.name}, thu hồi +${silver}💰 sung công!`);
          }
          curP.prisonNotes.unshift(`Năm ${state.year}: Tự thẩm vấn công đường (+${gain}% khẩu cung)${extra}`);
          addPrisonLedgerEntry(curP, '🤖 Tự Thẩm Vấn', `Khẩu cung ${curP.prisonConfession}%${extra}`);
        });
      }
      if (typeof ensureKvkState === 'function') {
        const k = ensureKvkState();
        let kvkChanged = false;
        if (isAutoFeatureOn('autoKvkHospital') && Array.isArray(k.woundedPool) && k.woundedPool.length) {
          processKvkWoundedExpiry(true);
          const cap = getKvkMaxTroopCap();
          let curTot = getKvkTotalTroops(k.troops);
          let healedTotal = 0;
          const remain = [];
          k.woundedPool.forEach(batch => {
            const cost = getHealCostForBatch(batch);
            if (state.treasury >= cost + 90) {
              state.treasury -= cost;
              KVK_UNIT_TYPES.forEach(u => {
                const n = Math.max(0, Math.floor(Number(batch.troops && batch.troops[u.key]) || 0));
                const put = Math.min(n, Math.max(0, cap - curTot));
                k.troops[u.key] = (k.troops[u.key] || 0) + put;
                curTot += put; healedTotal += put;
              });
              kvkChanged = true;
            } else {
              remain.push(batch);
            }
          });
          k.woundedPool = remain;
          if (healedTotal > 0) addLog(`🏥 Quân Y Viện KvK tự cứu sống ${healedTotal.toLocaleString('vi-VN')} thương binh trở lại hàng ngũ!`);
        }
        if (isAutoFeatureOn('autoKvkTribute') && Array.isArray(k.vassals) && k.vassals.length) {
          let tribGold = 0, tribCnt = 0;
          k.vassals.forEach(v => {
            if ((state.year || 1) > (v.lastTributeYear || 0)) {
              v.lastTributeYear = state.year || 1;
              tribGold += 80; tribCnt++;
              kvkChanged = true;
            }
          });
          if (tribGold > 0) {
            state.treasury += tribGold;
            addLog(`👑 Tự thu cống phẩm từ ${tribCnt} Chư Hầu KvK: +${tribGold} Ngân khố!`);
          }
        }
        if (isAutoFeatureOn('autoKvkTrain') && state.treasury >= 260) {
          const cap = getKvkMaxTroopCap();
          const curTot = getKvkTotalTroops(k.troops);
          if (curTot + 500 <= cap) {
            const u = KVK_UNIT_TYPES.slice().sort((a, c) => (k.troops[a.key] || 0) - (k.troops[c.key] || 0))[0];
            if (u && state.treasury >= u.costPer500 + 180) {
              state.treasury -= u.costPer500;
              k.troops[u.key] = (k.troops[u.key] || 0) + 500;
              kvkChanged = true;
              addLog(`🪖 Doanh trại KvK tự huấn luyện +500 ${u.name} (-${u.costPer500}💰).`);
            }
          }
        }
        if (kvkChanged && typeof persistKvkBackup === 'function') persistKvkBackup(k);
      }
      tickYearlyPrisonState();
    }

    // =========================================================
    // 10F. THẬN HÌNH TY & THIÊN LAO ĐẠI NGỤC (BẢN ĐỒ CHI TIẾT • TỐNG GIAM • XÉT XỬ • SỔ KHẨU CUNG)
    // =========================================================
    const PRISON_CRIMES_MINISTER = [
      'Tham ô quân lương & ngân khố',
      'Kết bè kéo cánh, lộng quyền triều đường',
      'Khi quân phạm thượng, kháng thánh chỉ',
      'Nhận hối lộ bán quan mua tước',
      'Ém nhẹm thiên tai, làm khổ bách tính',
      'Thông đồng ngoại bang, tiết lộ binh cơ'
    ];
    const PRISON_CRIMES_HAREM = [
      'Bỏ độc xạ hương hại long thai',
      'Yếm bùa ngải trù ếm hoàng thất',
      'Mưu hại tỷ muội trong lục cung',
      'Bất kính Hoàng thượng & Thái hậu',
      'Giả mạo phượng chỉ, khuấy đảo nội đình',
      'Tư thông ngoại thần, phạm cung quy'
    ];
    const PRISON_CELL_COORDS = {
      minister: [
        { code: 'Lao Giáp', x: 148, y: 270 },
        { code: 'Lao Ất',   x: 318, y: 270 },
        { code: 'Lao Bính', x: 148, y: 425 },
        { code: 'Lao Đinh', x: 318, y: 425 }
      ],
      harem: [
        { code: 'Ngục Tý',  x: 942, y: 270 },
        { code: 'Ngục Sửu', x: 1112, y: 270 },
        { code: 'Ngục Dần', x: 942, y: 425 },
        { code: 'Ngục Mão', x: 1112, y: 425 }
      ]
    };

    let prisonMapState = { s: 0.56, x: 0, y: 0 };
    let prisonMapCtrl = null;

    function ensurePrisonLedger() {
      if (!state) return [];
      if (!Array.isArray(state.prisonLedger)) state.prisonLedger = [];
      return state.prisonLedger;
    }

    function addPrisonLedgerEntry(charObj, actionLabel, detailText) {
      if (!state) return;
      const lore = getDynastyLore();
      const ledger = ensurePrisonLedger();
      ledger.unshift({
        id: uid('prl'),
        year: state.year || 1,
        charId: charObj ? charObj.id : '',
        name: charObj ? charObj.name : 'Phạm nhân',
        rank: charObj ? (charObj.rank || '') : '',
        zone: (charObj && (charObj.prisonZone === 'minister' || charObj.role === 'minister')) ? lore.prisonShort : lore.prisonHarem,
        crime: (charObj && charObj.prisonCrime) || 'Trọng tội',
        action: actionLabel,
        detail: detailText
      });
      if (ledger.length > 60) ledger.length = 60;
    }

    function getPrisoners(zone = 'all') {
      if (!state || !Array.isArray(state.characters)) return [];
      return state.characters.filter(c => {
        if (!c || !c.alive || !c.inPrison) return false;
        if (zone === 'minister') return c.prisonZone === 'minister' || c.role === 'minister';
        if (zone === 'harem') return c.prisonZone === 'harem' || c.role !== 'minister';
        return true;
      });
    }

    function imprisonCharacter(charId, crimeText = '') {
      if (!state) return false;
      const lore = getDynastyLore();
      const c = getChar(charId);
      if (!c || !c.alive) {
        showToast('Không tìm thấy nhân vật hợp lệ để tống giam!', true);
        return false;
      }
      if (c.role === 'emperor' || c.role === 'dowager' || c.role === 'retired_emperor') {
        showToast('Không thể tống giam bậc Chí Tôn / Trưởng bối hoàng thất!', true);
        return false;
      }
      const zone = c.role === 'minister' ? 'minister' : 'harem';
      const zoneLbl = zone === 'minister' ? lore.prisonShort : lore.prisonHarem;
      const curInZone = getPrisoners(zone);
      if (curInZone.length >= 4) {
        showToast(`⛓️ ${zoneLbl} đã đủ 4/4 buồng giam! Hãy xét xử bớt tù nhân trước.`, true);
        return false;
      }
      c.inPrison = true;
      c.prisonZone = zone;
      c.prisonYear = state.year || 1;
      c.prisonCrime = crimeText || (zone === 'minister' ? PRISON_CRIMES_MINISTER[0] : PRISON_CRIMES_HAREM[0]);
      c.prisonConfession = Math.min(100, Math.max(10, c.role === 'minister' ? Math.round((c.corruption || 25) * 0.4) : 15));
      c.prisonHealth = 100;
      c.prisonNotes = [`Năm ${state.year}: Bị tống vào ${zoneLbl} chờ xét xử (Tội danh: ${c.prisonCrime}).`];
      if (c.role === 'consort') {
        c.confined = true;
        if (Array.isArray(state.haremManagers)) {
          state.haremManagers = state.haremManagers.filter(id => id !== c.id);
          state.actingManagerId = state.haremManagers[0] || null;
        }
      }
      ensureHistory(c);
      c.history.push(`Năm ${state.year}: Bị tống vào ${zoneLbl} chờ xét xử (${c.prisonCrime}).`);
      addPrisonLedgerEntry(c, '🔒 Tống Giam', `Bị giam chờ xét xử vì tội "${c.prisonCrime}".`);
      addLog(`⛓️ Hoàng thượng hạ chỉ tống ${c.rank} ${c.name} vào ${zoneLbl} chờ xét xử (${c.prisonCrime})!`);
      showToast(`⛓️ Đã tống ${c.given || c.name} vào ${zoneLbl}!`, true);
      saveGame();
      renderAll();
      return true;
    }

    function releasePrisoner(charId, mode = 'pardon') {
      if (!state) return;
      const lore = getDynastyLore();
      const c = getChar(charId);
      if (!c || !c.alive || !c.inPrison) return;
      const zoneName = c.prisonZone === 'minister' ? lore.prisonShort : lore.prisonHarem;
      ensureHistory(c);
      if (mode === 'pardon') {
        addPrisonLedgerEntry(c, '🕊️ Tha Bổng', `Hoàng thượng khai ân phóng thích khỏi ${zoneName}, khôi phục danh phận.`);
        c.inPrison = false;
        c.prisonZone = '';
        c.prisonConfession = 0;
        c.prisonHealth = 100;
        if (c.role === 'consort') c.confined = false;
        state.morale = clamp((state.morale || 70) + 4);
        c.history.push(`Năm ${state.year}: Được Hoàng thượng tha chết, phóng thích khỏi ${zoneName} và khôi phục danh phận.`);
        addLog(`🕊️ Thánh ân tha chết! ${c.rank} ${c.name} được phóng thích khỏi ${zoneName}, khôi phục chức vị (+4 Dân tâm).`);
        showToast(`🕊️ Đã tha chết & phóng thích ${c.given || c.name}!`, true);
      } else if (c.role === 'minister') {
        addPrisonLedgerEntry(c, '⚖️ Cách Chức', `Tha mạng tại ${zoneName}, cách chức biếm làm thứ dân.`);
        c.inPrison = false;
        c.prisonZone = '';
        c.prisonConfession = 0;
        c.prisonHealth = 100;
        markDeceased(c, `Được tha chết tại ${zoneName}, cách chức biếm làm thứ dân`, `⚖️ Hoàng thượng tha mạng nhưng cách chức ${c.rank} ${c.name}, đuổi khỏi triều đình.`);
        const rep = replaceMinister(c, `thay thế đại thần bị cách chức tại ${zoneName}`);
        if (rep) addLog(`🏛️ Bổ nhiệm ${rep.name} nhậm chức ${rep.rank} thay thế.`);
        showToast(`🕊️ Tha mạng & cách chức ${c.given || c.name}!`, true);
      } else {
        addPrisonLedgerEntry(c, '🏚️ Đày Lãnh Cung', `Tha mạng tại ${zoneName}, tước danh phận đày Lãnh Cung.`);
        c.inPrison = false;
        c.prisonZone = '';
        c.prisonConfession = 0;
        c.prisonHealth = 100;
        c.confined = false;
        c.coldPalace = true;
        c.formerRankBeforeExile = c.rank;
        c.role = 'cold_palace';
        c.rank = 'Thứ nhân';
        c.favor = 0;
        c.history.push(`Năm ${state.year}: Được tha mạng tại ${zoneName}, tước vị phân đày vào Lãnh Cung.`);
        addLog(`🏚️ Hoàng thượng tha chết cho ${c.name} tại ${zoneName}, nhưng tước bỏ vị phân đày vào Lãnh Cung!`);
        showToast(`🏚️ Tha mạng & đày ${c.given || c.name} vào Lãnh Cung!`, true);
      }
      saveGame();
      renderAll();
    }

    function executePrisoner(charId, method = 'behead') {
      if (!state) return;
      const lore = getDynastyLore();
      const c = getChar(charId);
      if (!c || !c.alive || !c.inPrison) return;
      const crime = c.prisonCrime || 'Trọng tội cung đình';
      if (method === 'behead') {
        let confiscate = 0;
        if (c.role === 'minister') {
          confiscate = Math.round(120 + (c.corruption || 25) * 2.6 + randInt(0, 60));
          state.treasury += confiscate;
        }
        addPrisonLedgerEntry(c, '⚔️ Xử Trảm', `Chém đầu tại ${lore.execGate} vì tội "${crime}"${confiscate > 0 ? ` (Tịch thu +${confiscate}💰)` : ''}.`);
        c.inPrison = false;
        c.prisonZone = '';
        state.prestige = clamp((state.prestige || 75) + 5);
        markDeceased(c, `Bị xử trảm tại ${lore.execGate} (${crime})`, `⚔️ ${lore.execGate} nổi trống! Xử trảm ${c.rank} ${c.name} vì tội "${crime}"${confiscate > 0 ? ` — tịch thu gia sản sung quốc khố +${confiscate}💰` : ''}!`);
        if (c.role === 'minister') {
          const rep = replaceMinister(c, 'thay thế đại thần bị xử trảm');
          if (rep) addLog(`🏛️ Triều đình bổ nhiệm ${rep.name} nhậm chức ${rep.rank}.`);
        }
        showToast(`⚔️ Đã xử trảm ${c.given || c.name} tại ${lore.execGate}${confiscate > 0 ? ` (+${confiscate}💰)` : ''}!`, true);
      } else {
        addPrisonLedgerEntry(c, '🍵 Ban Rượu Độc', `Ban rượu độc & lụa trắng tại ${lore.prisonHarem} vì tội "${crime}".`);
        c.inPrison = false;
        c.prisonZone = '';
        state.prestige = clamp((state.prestige || 75) + 3);
        markDeceased(c, `Ban rượu độc & lụa trắng tại ${lore.prisonHarem} (${crime})`, `🍵 Hoàng thượng ban rượu độc & ba thước lụa trắng tại ${lore.prisonHarem} cho ${c.rank} ${c.name} vì tội "${crime}".`);
        if (c.role === 'minister') {
          const rep = replaceMinister(c, 'thay thế đại thần chịu tội chết');
          if (rep) addLog(`🏛️ Triều đình bổ nhiệm ${rep.name} nhậm chức ${rep.rank}.`);
        }
        showToast(`🍵 Đã ban rượu độc & lụa trắng cho ${c.given || c.name}!`, true);
      }
      saveGame();
      renderAll();
    }

    function tickYearlyPrisonState() {
      if (!state) return;
      const lore = getDynastyLore();
      const list = getPrisoners('all');
      list.forEach(c => {
        c.prisonHealth = Math.max(0, (c.prisonHealth ?? 100) - randInt(6, 12));
        if (!Array.isArray(c.prisonNotes)) c.prisonNotes = [];
        if (c.prisonHealth <= 0) {
          const zoneName = c.prisonZone === 'minister' ? lore.prisonShort : lore.prisonHarem;
          addPrisonLedgerEntry(c, '🪦 Chết Trong Ngục', `Kiệt sức qua đời trong ${zoneName} khi đang chờ xét xử.`);
          c.inPrison = false;
          c.prisonZone = '';
          markDeceased(c, `Chết bệnh trong ${zoneName} khi chờ xét xử`, `🪦 ${c.rank} ${c.name} kiệt sức qua đời trong ${zoneName} khi đang chờ xét xử.`);
          if (c.role === 'minister') replaceMinister(c, `thay thế đại thần chết trong ${zoneName}`);
        } else {
          c.prisonNotes.unshift(`Năm ${state.year}: Giam giữ chờ xét xử (Sức khỏe còn ${c.prisonHealth}%).`);
          if (c.prisonNotes.length > 8) c.prisonNotes.length = 8;
        }
      });
    }

    function buildPrisonMapSvg() {
      const lore = getDynastyLore();
      const torch = (x, y) => `<g transform="translate(${x},${y})">
        <circle cx="0" cy="-6" r="24" fill="#F97316" opacity="0.22"/>
        <circle cx="0" cy="-6" r="12" fill="#FEF08A" opacity="0.24"/>
        <rect x="-2.4" y="0" width="4.8" height="14" rx="1" fill="#57534E"/>
        <path class="bh-flame" d="M0,-14 Q6,-6 0,1 Q-6,-6 0,-14 Z" fill="#F97316"/>
        <ellipse cx="0" cy="-4" rx="2.4" ry="4.2" fill="#FEF08A"/>
      </g>`;
      const lantern = (x, y, col = '#DC2626') => `<g transform="translate(${x},${y})">
        <line x1="0" y1="-12" x2="0" y2="-4" stroke="#A8A29E" stroke-width="1.6"/>
        <circle cx="0" cy="5" r="20" fill="${col}" opacity="0.2"/>
        <ellipse cx="0" cy="5" rx="8" ry="10.5" fill="${col}" stroke="#FEF08A" stroke-width="1.4"/>
        <line x1="0" y1="15" x2="0" y2="23" stroke="#FACC15" stroke-width="1.6"/>
      </g>`;
      const guard = (x, y) => `<g transform="translate(${x},${y})">
        <ellipse cx="0" cy="19" rx="10" ry="3.8" fill="#000" opacity="0.4"/>
        <rect x="-7" y="1" width="14" height="17" rx="3" fill="#7F1D1D" stroke="#FACC15" stroke-width="1.2"/>
        <path d="M-7,7 H7" stroke="#FACC15" stroke-width="1.2"/>
        <circle cx="0" cy="-5" r="5.2" fill="#FDE68A"/>
        <path d="M-7.5,-8 Q0,-16 7.5,-8 Z" fill="#1C1917" stroke="#FACC15" stroke-width="1.1"/>
        <line x1="9" y1="-18" x2="9" y2="19" stroke="#D6D3D1" stroke-width="2.1"/>
        <polygon points="9,-25 5.5,-15 12.5,-15" fill="#F1F5F9" stroke="#94A3B8" stroke-width="0.7"/>
      </g>`;
      const cellBox = (x, y, code, accent) => `<g transform="translate(${x},${y})">
        <rect x="-74" y="-58" width="148" height="116" rx="8" fill="#181513" stroke="${accent}" stroke-width="2.6"/>
        <rect x="-66" y="-50" width="132" height="100" rx="5" fill="#26211F" stroke="#57534E" stroke-width="1.2"/>
        <ellipse cx="32" cy="28" rx="24" ry="11" fill="#A16207" opacity="0.35"/>
        <path d="M-58,-44 Q-44,-30 -32,-44 M32,-44 Q44,-30 58,-44" fill="none" stroke="#78716C" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.75"/>
        <g stroke="#94A3B8" stroke-width="2.2" opacity="0.48">
          <line x1="-54" y1="-50" x2="-54" y2="50"/><line x1="-36" y1="-50" x2="-36" y2="50"/>
          <line x1="-18" y1="-50" x2="-18" y2="50"/><line x1="0" y1="-50" x2="0" y2="50"/>
          <line x1="18" y1="-50" x2="18" y2="50"/><line x1="36" y1="-50" x2="36" y2="50"/>
          <line x1="54" y1="-50" x2="54" y2="50"/>
        </g>
        <rect x="-44" y="-66" width="88" height="17" rx="4" fill="#27272A" stroke="#C9A24B" stroke-width="1.3"/>
        <text x="0" y="-54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#FEF08A">${code}</text>
      </g>`;

      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1260 760" width="1260" height="760" style="position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;">
        <defs>
          <linearGradient id="prFloor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#3F3834"/>
            <stop offset="50%" stop-color="#2E2926"/>
            <stop offset="100%" stop-color="#201C1A"/>
          </linearGradient>
          <linearGradient id="prRoofRed" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#991B1B"/>
            <stop offset="100%" stop-color="#450A0A"/>
          </linearGradient>
          <linearGradient id="prRoofDark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#44403C"/>
            <stop offset="100%" stop-color="#1C1917"/>
          </linearGradient>
          <radialGradient id="prCourtGlow" cx="50%" cy="46%" r="38%">
            <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
          </radialGradient>
        </defs>

        <rect width="1260" height="760" fill="url(#prFloor)"/>
        <g stroke="#44403C" stroke-width="1" opacity="0.45">
          <path d="M0,120 H1260 M0,200 H1260 M0,280 H1260 M0,360 H1260 M0,440 H1260 M0,520 H1260 M0,600 H1260 M0,680 H1260"/>
          <path d="M120,0 V760 M240,0 V760 M360,0 V760 M480,0 V760 M600,0 V760 M720,0 V760 M840,0 V760 M960,0 V760 M1080,0 V760 M1200,0 V760"/>
        </g>
        <rect width="1260" height="760" fill="url(#prCourtGlow)"/>

        <!-- Tường thành đá kiên cố & 4 chòi canh góc -->
        <rect x="20" y="20" width="1220" height="720" rx="16" fill="none" stroke="#78716C" stroke-width="14"/>
        <rect x="20" y="20" width="1220" height="720" rx="16" fill="none" stroke="#C9A24B" stroke-width="2" opacity="0.68"/>
        <rect x="10" y="10" width="44" height="44" rx="6" fill="#44403C" stroke="#C9A24B" stroke-width="2"/>
        <rect x="1206" y="10" width="44" height="44" rx="6" fill="#44403C" stroke="#C9A24B" stroke-width="2"/>
        <rect x="10" y="706" width="44" height="44" rx="6" fill="#44403C" stroke="#C9A24B" stroke-width="2"/>
        <rect x="1206" y="706" width="44" height="44" rx="6" fill="#44403C" stroke="#C9A24B" stroke-width="2"/>

        <!-- Hành lang đá kết nối hai khu ngục & Công đường -->
        <rect x="572" y="128" width="116" height="585" fill="#44403C" opacity="0.72" stroke="#78716C" stroke-width="2"/>
        <rect x="396" y="328" width="468" height="48" fill="#44403C" opacity="0.65" stroke="#78716C" stroke-width="1.5"/>

        <!-- Khu A: Đại Lao Đại Thần -->
        <g>
          <rect x="48" y="148" width="368" height="372" rx="12" fill="#231E1C" stroke="#D97706" stroke-width="2.6"/>
          <path d="M40,152 Q232,104 424,152 Z" fill="url(#prRoofDark)" stroke="#C9A24B" stroke-width="2"/>
          <rect x="84" y="124" width="296" height="26" rx="6" fill="#1C1917" stroke="#FACC15" stroke-width="1.6"/>
          <text x="232" y="141" text-anchor="middle" font-family="Georgia,serif" font-size="12.5" font-weight="800" fill="#FEF08A">🏛️ KHU A • ${escapeCloudHtml(lore.prisonShort.toUpperCase())}</text>
          ${cellBox(148, 270, 'Lao Giáp', '#B45309')}
          ${cellBox(318, 270, 'Lao Ất', '#B45309')}
          ${cellBox(148, 425, 'Lao Bính', '#B45309')}
          ${cellBox(318, 425, 'Lao Đinh', '#B45309')}
        </g>

        <!-- Khu B: Ngục Hậu Cung -->
        <g>
          <rect x="844" y="148" width="368" height="372" rx="12" fill="#2A1818" stroke="#DC2626" stroke-width="2.6"/>
          <path d="M836,152 Q1028,104 1220,152 Z" fill="url(#prRoofRed)" stroke="#F2D16B" stroke-width="2"/>
          <rect x="880" y="124" width="296" height="26" rx="6" fill="#450A0A" stroke="#FACC15" stroke-width="1.6"/>
          <text x="1028" y="141" text-anchor="middle" font-family="Georgia,serif" font-size="12.5" font-weight="800" fill="#FFEBA8">👑 KHU B • ${escapeCloudHtml(lore.prisonHarem.toUpperCase())}</text>
          ${cellBox(942, 270, 'Ngục Tý', '#DC2626')}
          ${cellBox(1112, 270, 'Ngục Sửu', '#DC2626')}
          ${cellBox(942, 425, 'Ngục Dần', '#DC2626')}
          ${cellBox(1112, 425, 'Ngục Mão', '#DC2626')}
        </g>

        <!-- Trung tâm: Công Đường Xét Xử (Bình phong rồng • Bàn án • Lệnh tiễn • Bục quỳ) -->
        <g transform="translate(630,350)">
          <rect x="-152" y="-122" width="304" height="240" rx="14" fill="#3B1414" stroke="#D4A93F" stroke-width="3"/>
          <path d="M-166,-116 Q0,-172 166,-116 Z" fill="url(#prRoofRed)" stroke="#FACC15" stroke-width="2.5"/>
          <rect x="-94" y="-104" width="188" height="26" rx="5" fill="#1C1917" stroke="#FACC15" stroke-width="1.8"/>
          <text x="0" y="-87" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="800" fill="#FEF08A">⚖️ MINH KÍNH CAO HUYỀN</text>
          <!-- Bình phong mặt trời & sóng nước sau bàn công đường -->
          <rect x="-78" y="-72" width="156" height="26" rx="4" fill="#7F1D1D" stroke="#FACC15" stroke-width="1.3"/>
          <circle cx="0" cy="-60" r="9" fill="#EF4444" stroke="#FEF08A" stroke-width="1.2"/>
          <!-- Bàn công đường, ống lệnh tiễn, kinh đường mộc & án quyển -->
          <rect x="-92" y="-44" width="184" height="38" rx="6" fill="#7C2D12" stroke="#F5D67F" stroke-width="2"/>
          <rect x="-68" y="-36" width="20" height="22" rx="3" fill="#991B1B" stroke="#FEF08A" stroke-width="1.2"/>
          <line x1="-61" y1="-34" x2="-61" y2="-48" stroke="#EF4444" stroke-width="2.6"/>
          <line x1="-55" y1="-34" x2="-55" y2="-50" stroke="#FACC15" stroke-width="2.6"/>
          <rect x="44" y="-30" width="26" height="10" rx="2" fill="#451A03" stroke="#FACC15" stroke-width="1.1"/>
          <rect x="-29" y="-38" width="58" height="24" rx="2" fill="#FFFDF5" stroke="#B45309" stroke-width="1.3"/>
          <text x="0" y="-23" text-anchor="middle" font-size="7.5" font-weight="800" fill="#7F1D1D">ÁN QUYỂN</text>
          <!-- Bục quỳ thẩm vấn -->
          <rect x="-50" y="24" width="100" height="46" rx="6" fill="#292524" stroke="#A8A29E" stroke-width="1.6" stroke-dasharray="5 4"/>
          <text x="0" y="98" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="800" fill="#FFEBA8">CÔNG ĐƯỜNG ${escapeCloudHtml(lore.prisonHarem.toUpperCase())}</text>
        </g>

        <!-- Khu C: Kho Hình Cụ & Sổ Khẩu Cung -->
        <g transform="translate(232,618)">
          <rect x="-184" y="-66" width="368" height="106" rx="10" fill="#292220" stroke="#A8A29E" stroke-width="2.2"/>
          <text x="0" y="-44" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="800" fill="#FDE68A">⛓️ KHU C • KHO HÌNH CỤ &amp; KHẨU CUNG</text>
          <!-- Ghế trượng & gông gỗ & tủ án quyển -->
          <rect x="-156" y="-22" width="72" height="18" rx="3" fill="#78350F" stroke="#D97706" stroke-width="1.5"/>
          <rect x="-46" y="-26" width="58" height="28" rx="4" fill="#92400E" stroke="#F5D67F" stroke-width="1.5"/>
          <circle cx="-17" cy="-12" r="7.5" fill="#1C1917" stroke="#FACC15" stroke-width="1.2"/>
          <rect x="64" y="-28" width="90" height="30" rx="4" fill="#451A03" stroke="#C9A24B" stroke-width="1.5"/>
          <line x1="74" y1="-18" x2="144" y2="-18" stroke="#FDE68A" stroke-width="1.3" opacity="0.65"/>
          <line x1="74" y1="-9" x2="144" y2="-9" stroke="#FDE68A" stroke-width="1.3" opacity="0.65"/>
        </g>

        <!-- Khu D: Pháp Trường Xử Trảm -->
        <g transform="translate(1028,618)">
          <rect x="-184" y="-66" width="368" height="106" rx="10" fill="#3B0D0D" stroke="#EF4444" stroke-width="2.6"/>
          <text x="0" y="-44" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="800" fill="#FCA5A5">⚔️ KHU D • ${escapeCloudHtml(lore.execGate.toUpperCase())}</text>
          <rect x="-152" y="-26" width="136" height="44" rx="6" fill="#7F1D1D" stroke="#FACC15" stroke-width="1.8"/>
          <circle cx="34" cy="-6" r="20" fill="#991B1B" stroke="#FACC15" stroke-width="2.2"/>
          <circle cx="34" cy="-6" r="13" fill="#FEF3C7" stroke="#92400E" stroke-width="1.2"/>
          <rect x="86" y="-26" width="76" height="44" rx="6" fill="#1C1917" stroke="#EF4444" stroke-width="1.8"/>
          <path d="M108,-18 L142,-18 L138,4 L112,4 Z" fill="#CBD5E1" stroke="#64748B" stroke-width="1"/>
        </g>

        <!-- Cổng chính Đại Ngục -->
        <g transform="translate(630,686)">
          <rect x="-140" y="-30" width="280" height="52" rx="6" fill="#5C1010" stroke="#C9A24B" stroke-width="2.4"/>
          <path d="M-156,-28 Q0,-66 156,-28 Z" fill="url(#prRoofDark)" stroke="#FACC15" stroke-width="2"/>
          <rect x="-98" y="-44" width="196" height="22" rx="4" fill="#1C1917" stroke="#FACC15" stroke-width="1.6"/>
          <text x="0" y="-29" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="800" fill="#FEF08A">${escapeCloudHtml(lore.prisonGate)}</text>
          <rect x="-32" y="-12" width="64" height="34" rx="4" fill="#1C1917" stroke="#D97706" stroke-width="1.8"/>
          <line x1="0" y1="-12" x2="0" y2="22" stroke="#D97706" stroke-width="1.6"/>
        </g>

        ${torch(440, 200)}${torch(440, 440)}${torch(820, 200)}${torch(820, 440)}
        ${lantern(496, 250, '#DC2626')}${lantern(764, 250, '#DC2626')}
        ${lantern(515, 668, '#F8FAFC')}${lantern(745, 668, '#F8FAFC')}
        ${guard(548, 690)}${guard(712, 690)}
        ${guard(460, 355)}${guard(800, 355)}
      </svg>`;
    }

    function openShenXingSiModal(initialTab = 'judge', preselectArrestId = '', preselectPrisonerId = '') {
      if (!state) return;
      ensurePrisonLedger();
      let curMode = preselectArrestId ? 'arrest' : (initialTab === 'arrest' || initialTab === 'ledger' ? initialTab : 'judge');
      let arrestFilter = (initialTab === 'minister' || initialTab === 'harem') ? initialTab : 'minister';
      let pickedArrestId = preselectArrestId || '';
      let pickedCrime = arrestFilter === 'minister' ? PRISON_CRIMES_MINISTER[0] : PRISON_CRIMES_HAREM[0];
      let selectedPrisonerId = preselectPrisonerId || '';

      function doInterrogate(curP) {
        if (!curP) return;
        const lore = getDynastyLore();
        const gain = randInt(18, 32);
        curP.prisonConfession = Math.min(100, (curP.prisonConfession || 0) + gain);
        curP.prisonHealth = Math.max(5, (curP.prisonHealth ?? 100) - randInt(5, 10));
        if (!Array.isArray(curP.prisonNotes)) curP.prisonNotes = [];
        let extra = '';
        if (curP.role === 'minister' && !curP._prisonSilverRecovered && curP.prisonConfession >= 60) {
          curP._prisonSilverRecovered = true;
          const silver = randInt(80, 220);
          state.treasury += silver;
          extra = ` — Khai ra kho bạc ẩn, truy thu +${silver}💰 vào Quốc khố!`;
          addLog(`💰 Thẩm vấn ${curP.rank} ${curP.name} tại ${lore.prisonShort} thu hồi +${silver}💰 tang vật sung công!`);
        }
        curP.prisonNotes.unshift(`Năm ${state.year}: Thẩm vấn công đường (+${gain}% khẩu cung)${extra}`);
        addPrisonLedgerEntry(curP, '📜 Thẩm Vấn', `Khẩu cung đạt ${curP.prisonConfession}%${extra}`);
        saveGame(); renderAll();
        showToast(`📜 Thẩm vấn xong: Khẩu cung ${curP.prisonConfession}%${extra ? ' (Truy thu tang vật!)' : ''}`, true);
        renderPrison(true);
      }

      function doTorture(curP) {
        if (!curP) return;
        const lore = getDynastyLore();
        const gain = randInt(35, 50);
        const hpLoss = randInt(22, 34);
        curP.prisonConfession = Math.min(100, (curP.prisonConfession || 0) + gain);
        curP.prisonHealth = Math.max(0, (curP.prisonHealth ?? 100) - hpLoss);
        if (!Array.isArray(curP.prisonNotes)) curP.prisonNotes = [];
        if (curP.prisonHealth <= 0) {
          const zoneName = curP.prisonZone === 'minister' ? lore.prisonShort : lore.prisonHarem;
          addPrisonLedgerEntry(curP, '🪦 Tử Vong Khi Gia Hình', `Trọng thương bỏ mạng tại ${zoneName}.`);
          curP.inPrison = false;
          curP.prisonZone = '';
          markDeceased(curP, `Tử vong vì trọng thương khi gia hình tại ${zoneName}`, `⛓️ ${curP.rank} ${curP.name} không chịu nổi gia hình tại ${zoneName} đã bỏ mạng trong ngục.`);
          if (curP.role === 'minister') replaceMinister(curP, `thay thế đại thần chết trong ${zoneName}`);
          saveGame(); renderAll();
          showToast(`🪦 ${curP.given || curP.name} đã tử vong trong ngục khi gia hình!`, true);
          selectedPrisonerId = '';
          renderPrison(true);
          return;
        }
        curP.prisonNotes.unshift(`Năm ${state.year}: Dùng trượng hình & gông cùm (+${gain}% khẩu cung, -${hpLoss}% sức khỏe).`);
        addPrisonLedgerEntry(curP, '⛓️ Gia Hình', `Dùng trượng hình răn đe — Khẩu cung ${curP.prisonConfession}%, sức khỏe ${curP.prisonHealth}%.`);
        saveGame(); renderAll();
        showToast(`⛓️ Gia hình răn đe: Khẩu cung ${curP.prisonConfession}% • Sức khỏe ${curP.prisonHealth}%`, true);
        renderPrison(true);
      }

      async function doBeheadPrompt(curP) {
        if (!curP) return;
        const lore = getDynastyLore();
        const ok = await showRoyalConfirmModal({
          icon: '⚔️',
          title: `Hạ Chỉ Xử Trảm ${lore.execGate}`,
          message: `Đưa <strong>${escapeCloudHtml(curP.rank)} ${escapeCloudHtml(curP.name)}</strong> ra ${escapeCloudHtml(lore.execGate)} <strong>CHÉM ĐẦU</strong> thị chúng?`,
          subtext: curP.role === 'minister'
            ? 'Xử trảm sẽ tịch thu gia sản xung công quỹ (+120~350💰) và bổ nhiệm đại thần mới thay thế.'
            : 'Thi hành án trảm ngay lập tức và lưu án tích vào Sổ Khẩu Cung & Cố Cung Tưởng Niệm.',
          confirmText: '⚔️ Lập tức xử trảm',
          cancelText: 'Hủy bỏ',
          danger: true
        });
        if (!ok) return;
        executePrisoner(curP.id, 'behead');
        selectedPrisonerId = '';
        renderPrison(true);
      }

      function renderPrison(keepPos = false) {
        const lore = getDynastyLore();
        const emp = getEmperor();
        const minPrisoners = getPrisoners('minister');
        const harPrisoners = getPrisoners('harem');
        const allPrisoners = [...minPrisoners, ...harPrisoners];
        const ledger = ensurePrisonLedger();
        if (!allPrisoners.some(x => x.id === selectedPrisonerId)) {
          selectedPrisonerId = (allPrisoners[0] && allPrisoners[0].id) || '';
        }
        const curP = allPrisoners.find(x => x.id === selectedPrisonerId) || null;

        const renderCellSlots = (zone, list) => PRISON_CELL_COORDS[zone].map((slot, idx) => {
          const p = list[idx] || null;
          if (!p) {
            return `
              <button type="button" class="prison-cell-slot" style="left:${slot.x}px; top:${slot.y}px;" data-pr-empty="${zone}">
                <span class="text-lg opacity-60">⛓️</span>
                <span class="text-[9.5px] font-bold text-[#E7E5E4]">${slot.code} • Trống</span>
                <span class="text-[8.5px] text-[#FDE68A]">+ Tống giam</span>
              </button>
            `;
          }
          const isSel = p.id === selectedPrisonerId;
          return `
            <button type="button" class="prison-cell-slot occupied ${isSel ? 'selected' : ''}" style="left:${slot.x}px; top:${slot.y}px;" data-pr-pick="${p.id}">
              <div class="prison-bars-wrap w-14 h-14 bg-[#F1E6D2]">${generatePortraitSVG(p)}</div>
              <div class="text-[10px] font-extrabold text-[#FEF08A] truncate max-w-[116px]">${escapeCloudHtml(p.given || p.name)}</div>
              <div class="text-[8.5px] text-[#FCA5A5] truncate max-w-[116px]">${escapeCloudHtml(p.rank)} • Khai ${p.prisonConfession || 0}%</div>
            </button>
          `;
        }).join('');

        let mainContentHtml = '';
        if (curMode === 'arrest') {
          const arrestPool = arrestFilter === 'minister'
            ? getMinisters().filter(m => !m.inPrison)
            : state.characters.filter(c => c.alive && !c.inPrison && (c.role === 'consort' || c.role === 'cold_palace' || c.role === 'retired'));
          if (!arrestPool.some(x => x.id === pickedArrestId)) {
            pickedArrestId = (arrestPool[0] && arrestPool[0].id) || '';
          }
          const crimeList = arrestFilter === 'minister' ? PRISON_CRIMES_MINISTER : PRISON_CRIMES_HAREM;
          if (!crimeList.includes(pickedCrime)) pickedCrime = crimeList[0];
          const pickedObj = arrestPool.find(x => x.id === pickedArrestId) || null;
          const destZone = arrestFilter === 'minister' ? lore.prisonShort : lore.prisonHarem;

          mainContentHtml = `
            <div class="flex-1 min-h-0 flex flex-col gap-2 overflow-hidden">
              <div class="rounded-xl border-2 border-[#C9A24B] bg-[#FFFDF8] p-2.5 flex-1 min-h-0 flex flex-col gap-2 overflow-hidden">
                <div class="flex flex-wrap items-center justify-between gap-1.5 shrink-0">
                  <div class="font-royal font-bold text-xs text-[#8B1E1E]">🔒 Tống Giam • ${escapeCloudHtml(destZone)}</div>
                  <div class="flex items-center gap-1.5">
                    <button type="button" data-pr-af="minister" class="px-2.5 py-1 rounded-lg text-[10.5px] font-bold border ${arrestFilter === 'minister' ? 'bg-[#8B1E1E] text-[#FFEBA8] border-[#C9A24B]' : 'bg-[#EFE3CE] text-[#5C4634] border-[#D5BF94]'}">🏛️ Đại Thần (${minPrisoners.length}/4)</button>
                    <button type="button" data-pr-af="harem" class="px-2.5 py-1 rounded-lg text-[10.5px] font-bold border ${arrestFilter === 'harem' ? 'bg-[#8B1E1E] text-[#FFEBA8] border-[#C9A24B]' : 'bg-[#EFE3CE] text-[#5C4634] border-[#D5BF94]'}">👑 Hậu Cung (${harPrisoners.length}/4)</button>
                  </div>
                </div>

                ${arrestPool.length === 0 ? `
                  <div class="flex-1 flex flex-col items-center justify-center text-center py-6 text-xs text-[#765840] gap-2">
                    ${emp ? `<div class="portrait-box emperor-box w-14 h-14">${generatePortraitSVG(emp)}</div>` : ''}
                    <div>Không còn đối tượng nào ngoài ngục trong nhóm này.</div>
                    <button type="button" id="btn-pr-back-judge" class="btn-soft px-4 py-2 rounded-xl text-xs">🗺️ Về Bản Đồ Xét Xử</button>
                  </div>
                ` : `
                  <div class="space-y-1 shrink-0">
                    <div class="text-[10.5px] font-bold text-[#5C4634]">1️⃣ Chọn tội danh:</div>
                    <div class="flex flex-wrap gap-1">
                      ${crimeList.map(cr => `<button type="button" data-pr-crime="${escapeCloudHtml(cr)}" class="prison-crime-pill ${cr === pickedCrime ? 'active' : ''}">${escapeCloudHtml(cr)}</button>`).join('')}
                    </div>
                  </div>

                  <div class="text-[10.5px] font-bold text-[#5C4634] shrink-0">2️⃣ Chọn đối tượng (${arrestPool.length}):</div>
                  <div data-keep-scroll="pr-arrest-grid" class="flex-1 min-h-0 max-h-[270px] overflow-y-auto grid grid-cols-2 sm:grid-cols-3 gap-1.5 pr-0.5 content-start">
                    ${arrestPool.map(ch => `
                      <button type="button" data-pr-target="${ch.id}" class="flex items-center gap-2 p-1.5 rounded-xl border text-left transition ${ch.id === pickedArrestId ? 'border-2 border-[#8B1E1E] bg-[#FFF3DA]' : 'border-[#D9C9A8] bg-[#FAF4E8] hover:border-[#8B1E1E]'}">
                        <div class="relation-face shrink-0" style="width:36px;height:36px;flex-basis:36px;">${generatePortraitSVG(ch)}</div>
                        <div class="min-w-0">
                          <div class="text-[11px] font-extrabold text-[#3A2618] truncate">${escapeCloudHtml(ch.given || ch.name)}</div>
                          <div class="text-[9.5px] text-[#765840] truncate">${escapeCloudHtml(ch.rank)}</div>
                        </div>
                      </button>
                    `).join('')}
                  </div>

                  <div class="flex gap-2 pt-1.5 border-t border-[#DFCFAF] shrink-0">
                    <button type="button" id="btn-pr-do-arrest" class="flex-1 btn-primary py-2 rounded-xl text-xs font-extrabold">⛓️ Tống ${pickedObj ? escapeCloudHtml(pickedObj.given || pickedObj.name) : ''} Vào ${escapeCloudHtml(destZone)}</button>
                    <button type="button" id="btn-pr-back-judge" class="btn-soft px-3 py-2 rounded-xl text-xs">🗺️ Bản Đồ</button>
                  </div>
                `}
              </div>
            </div>
          `;
        } else if (curMode === 'ledger') {
          mainContentHtml = `
            <div class="flex-1 min-h-0 flex flex-col gap-2 overflow-hidden">
              <div class="rounded-xl border-2 border-[#C9A24B] bg-[#FFFDF8] p-2.5 flex-1 min-h-0 flex flex-col gap-2 overflow-hidden">
                <div class="flex items-center justify-between gap-2 border-b border-[#DFCFAF] pb-1.5 shrink-0">
                  <div class="flex items-center gap-2 min-w-0">
                    ${emp ? `<div class="portrait-box emperor-box w-10 h-10 shrink-0">${generatePortraitSVG(emp)}</div>` : ''}
                    <div class="min-w-0">
                      <div class="font-royal font-extrabold text-xs sm:text-sm text-[#8B1E1E] truncate">📜 Án Tích • ${escapeCloudHtml(lore.prisonHarem)}</div>
                      <div class="text-[10px] text-[#765840]">Lưu trữ ${ledger.length} biên bản xét xử</div>
                    </div>
                  </div>
                  <button type="button" id="btn-pr-back-judge" class="btn-gold px-2.5 py-1.5 rounded-lg text-[10.5px] shrink-0">🗺️ Bản Đồ</button>
                </div>

                ${allPrisoners.length ? `
                  <div class="shrink-0 rounded-lg bg-[#FEF2F2] border border-[#DC2626]/40 p-2 space-y-1">
                    <div class="text-[10.5px] font-extrabold text-[#991B1B]">⛓️ Đang Giam Chờ Xét Xử (${allPrisoners.length}/8):</div>
                    <div class="flex flex-wrap gap-1.5">
                      ${allPrisoners.map(p => `
                        <button type="button" data-pr-pick="${p.id}" class="flex items-center gap-1.5 pl-1 pr-2 py-0.5 rounded-lg bg-white border border-[#DC2626]/50 text-[10px] font-bold text-[#7F1D1D] hover:bg-[#FEE2E2]">
                          <div class="portrait-box w-6 h-6" style="border-width:1px;">${generatePortraitSVG(p)}</div>
                          <span>${escapeCloudHtml(p.given || p.name)} • Khai ${p.prisonConfession || 0}%</span>
                        </button>
                      `).join('')}
                    </div>
                  </div>
                ` : ''}

                <div data-keep-scroll="pr-ledger-list" class="flex-1 min-h-0 max-h-[310px] overflow-y-auto space-y-1.5 pr-0.5">
                  ${ledger.length === 0
                    ? '<div class="text-center py-8 text-xs text-[#765840]">📜 Chưa có án tích nào. Hãy tống giam &amp; thẩm vấn phạm nhân!</div>'
                    : ledger.map(e => {
                      const ch = e.charId ? getChar(e.charId) : null;
                      return `
                        <div class="rounded-xl border border-[#DFCFAF] bg-[#FAF4E8] p-2 flex items-start gap-2 text-[11px]">
                          ${ch ? `<div class="portrait-box w-10 h-10 shrink-0">${generatePortraitSVG(ch)}</div>` : '<div class="w-10 h-10 rounded-lg bg-[#EFE3CE] flex items-center justify-center text-base shrink-0">⚖️</div>'}
                          <div class="min-w-0 flex-1 space-y-0.5">
                            <div class="flex flex-wrap items-center justify-between gap-1">
                              <span class="font-extrabold text-[#8B1E1E]">${escapeCloudHtml(e.action)} • ${escapeCloudHtml(e.name)} <span class="font-semibold text-[#5C4634]">(${escapeCloudHtml(e.rank)})</span></span>
                              <span class="text-[9.5px] font-bold px-2 py-0.5 rounded-full bg-[#EFE3CE] text-[#5C4634]">Năm ${e.year} • ${escapeCloudHtml(e.zone)}</span>
                            </div>
                            <div class="text-[#3A2618]">${escapeCloudHtml(e.detail)}</div>
                          </div>
                        </div>
                      `;
                    }).join('')}
                </div>
              </div>
            </div>
          `;
        } else {
          // Chế độ Bản Đồ & Công Đường Xét Xử (mặc định)
          const bottomPanelHtml = !curP ? `
            <div class="rounded-xl border border-[#C9A24B] bg-[#FFFDF8] p-2.5 flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2.5 min-w-0">
                ${emp ? `<div class="portrait-box emperor-box w-11 h-11 shrink-0">${generatePortraitSVG(emp)}</div>` : ''}
                <div class="min-w-0">
                  <div class="text-xs font-extrabold text-[#8B1E1E]">⛓️ Buồng Giam Hiện Trống (0/8)</div>
                  <div class="text-[10.5px] text-[#765840]">Chạm buồng giam trên bản đồ hoặc tống giam ngay.</div>
                </div>
              </div>
              <div class="flex gap-1.5 shrink-0">
                <button type="button" id="btn-pr-open-arrest-min" class="btn-primary px-3 py-1.5 rounded-xl text-[11px]">🏛️ Tống Đại Thần</button>
                <button type="button" id="btn-pr-open-arrest-har" class="btn-danger px-3 py-1.5 rounded-xl text-[11px]">👑 Tống Hậu Cung</button>
              </div>
            </div>
          ` : (() => {
            const conf = Math.max(0, Math.min(100, curP.prisonConfession || 0));
            const hp = Math.max(0, Math.min(100, curP.prisonHealth ?? 100));
            const isMin = curP.role === 'minister';
            return `
              <div class="rounded-xl border-2 border-[#991B1B] bg-[#FFFDF8] p-2 space-y-2">
                <div class="flex items-start gap-2.5">
                  <div class="prison-bars-wrap w-13 h-13 shrink-0 bg-[#F1E6D2]" style="width:52px;height:52px;">${generatePortraitSVG(curP)}</div>
                  <div class="min-w-0 flex-1 space-y-1">
                    <div class="flex flex-wrap items-center justify-between gap-1">
                      <div class="font-royal font-extrabold text-xs sm:text-sm text-[#8B1E1E] truncate">${escapeCloudHtml(curP.name)} <span class="text-[10.5px] font-semibold text-[#5C4634]">(${escapeCloudHtml(curP.rank)})</span></div>
                      <span class="px-2 py-0.5 rounded-full text-[9.5px] font-bold bg-[#FEF2F2] text-[#991B1B] border border-[#DC2626]/40">${isMin ? `🏛️ ${escapeCloudHtml(lore.prisonShort)}` : `👑 ${escapeCloudHtml(lore.prisonHarem)}`}</span>
                    </div>
                    <div class="text-[10.5px] text-[#3A2618] truncate">⚖️ <strong>Tội:</strong> ${escapeCloudHtml(curP.prisonCrime || 'Chờ xét xử')}</div>
                    <div class="grid grid-cols-2 gap-2 text-[10px]">
                      <div>
                        <div class="flex justify-between font-bold text-[#7A1818]"><span>📜 Khẩu cung</span><span>${conf}%</span></div>
                        <div class="w-full h-1.5 rounded-full bg-[#E8DAC0] overflow-hidden"><div class="h-full bg-[#B91C1C]" style="width:${conf}%"></div></div>
                      </div>
                      <div>
                        <div class="flex justify-between font-bold text-[#166534]"><span>❤️ Sức khỏe</span><span>${hp}%</span></div>
                        <div class="w-full h-1.5 rounded-full bg-[#E8DAC0] overflow-hidden"><div class="h-full ${hp > 40 ? 'bg-[#16A34A]' : 'bg-[#DC2626]'}" style="width:${hp}%"></div></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                  <button type="button" id="btn-pr-interrogate" class="btn-gold py-1.5 px-1 rounded-xl text-[10.5px]">📜 Thẩm vấn</button>
                  <button type="button" id="btn-pr-torture" class="btn-soft py-1.5 px-1 rounded-xl text-[10.5px]">⛓️ Gia hình</button>
                  <button type="button" id="btn-pr-pardon" class="py-1.5 px-1 rounded-xl text-[10.5px] font-bold bg-[#DCFCE7] text-[#166534] border border-[#86EFAC]">🕊️ Tha bổng</button>
                  <button type="button" id="btn-pr-exile" class="btn-soft py-1.5 px-1 rounded-xl text-[10.5px]">${isMin ? '⚖️ Cách chức' : '🏚️ Lãnh Cung'}</button>
                  <button type="button" id="btn-pr-poison" class="btn-danger py-1.5 px-1 rounded-xl text-[10.5px]">🍵 Rượu độc</button>
                  <button type="button" id="btn-pr-behead" class="btn-primary py-1.5 px-1 rounded-xl text-[10.5px] font-extrabold">⚔️ Chém đầu</button>
                </div>

                ${Array.isArray(curP.prisonNotes) && curP.prisonNotes.length ? `
                  <div class="rounded-lg bg-[#FAF4E8] border border-[#DFCFAF] p-1.5 max-h-14 overflow-y-auto text-[10px] text-[#5C4634] space-y-0.5">
                    ${curP.prisonNotes.slice(0, 3).map(n => `<div>• ${escapeCloudHtml(n)}</div>`).join('')}
                  </div>
                ` : ''}
              </div>
            `;
          })();

          mainContentHtml = `
            <div id="pr-vp" class="tree-viewport manor-viewport">
              <div id="pr-cv" class="prison-map-canvas">
                ${buildPrisonMapSvg()}
                ${renderCellSlots('minister', minPrisoners)}
                ${renderCellSlots('harem', harPrisoners)}
                <button type="button" class="prison-landmark-btn" style="left:630px; top:398px;" data-pr-landmark="court">⚖️ ${curP ? `Thẩm Vấn ${escapeCloudHtml(curP.given || curP.name)}` : 'Công Đường Thẩm Vấn'}</button>
                <button type="button" class="prison-landmark-btn" style="left:165px; top:632px;" data-pr-landmark="torture">⛓️ Ghế Trượng Hình</button>
                <button type="button" class="prison-landmark-btn" style="left:340px; top:632px;" data-pr-landmark="ledger">📜 Sổ Khẩu Cung (${ledger.length})</button>
                <button type="button" class="prison-landmark-btn" style="left:1028px; top:632px;" data-pr-landmark="behead">⚔️ ${escapeCloudHtml(lore.execGate)}</button>
              </div>
            </div>
            <div class="shrink-0 max-h-[38dvh] overflow-y-auto">${bottomPanelHtml}</div>
          `;
        }

        openModal(
          `⛓️ ${lore.prisonTitle}`,
          `
            <div class="flex flex-wrap items-center justify-between gap-1.5 shrink-0">
              <div class="flex flex-wrap items-center gap-1">
                <button type="button" id="btn-pr-tab-judge" class="px-2 py-1 rounded-lg text-[10.5px] font-bold border ${curMode === 'judge' ? 'bg-[#8B1E1E] text-[#FFEBA8] border-[#C9A24B]' : 'bg-[#EFE3CE] text-[#5C4634] border-[#D5BF94]'}">⚖️ Bản Đồ (${allPrisoners.length}/8)</button>
                <button type="button" id="btn-pr-tab-arrest" class="px-2 py-1 rounded-lg text-[10.5px] font-bold border ${curMode === 'arrest' ? 'bg-[#8B1E1E] text-[#FFEBA8] border-[#C9A24B]' : 'bg-[#EFE3CE] text-[#5C4634] border-[#D5BF94]'}">🔒 Tống Giam</button>
                <button type="button" id="btn-pr-tab-ledger" class="px-2 py-1 rounded-lg text-[10.5px] font-bold border ${curMode === 'ledger' ? 'bg-[#8B1E1E] text-[#FFEBA8] border-[#C9A24B]' : 'bg-[#EFE3CE] text-[#5C4634] border-[#D5BF94]'}">📜 Sổ Khẩu Cung (${ledger.length})</button>
                ${typeof renderAutoPillHtml === 'function' ? renderAutoPillHtml('autoPrisonJudge', 'Tự xét xử') : ''}
              </div>
              ${curMode === 'judge' ? `
                <div class="flex items-center gap-1">
                  <button id="pr-zoom-out" type="button" class="btn-soft px-2 py-1 rounded-lg text-xs">−</button>
                  <span id="pr-zoom-lbl" class="text-[11px] font-bold text-[#8B1E1E] min-w-[36px] text-center">56%</span>
                  <button id="pr-zoom-in" type="button" class="btn-soft px-2 py-1 rounded-lg text-xs">+</button>
                  <button id="pr-zoom-rst" type="button" class="btn-gold px-2 py-1 rounded-lg text-[10.5px]">Đặt lại</button>
                </div>
              ` : ''}
            </div>
            ${mainContentHtml}
          `,
          'shen_xing_si'
        );

        const card = document.getElementById('modal-card');
        if (card) {
          card.classList.remove('manor-wide', 'kvk-hub-wide', 'edict-wide');
          card.classList.add(curMode === 'judge' ? 'manor-wide' : 'kvk-hub-wide');
        }

        if (typeof bindAutoPillButtons === 'function') bindAutoPillButtons(() => renderPrison(true));
        if (curMode === 'judge') {
          const pz = bindGenericPanZoom({
            vpId: 'pr-vp', cvId: 'pr-cv', lblId: 'pr-zoom-lbl',
            zinId: 'pr-zoom-in', zoutId: 'pr-zoom-out', zrstId: 'pr-zoom-rst',
            contentW: 1260, contentH: 760,
            getState: () => prisonMapState,
            setState: (s, x, y) => { prisonMapState = { s, x, y }; },
            getCtrl: () => prisonMapCtrl,
            setCtrl: c => { prisonMapCtrl = c; }
          });
          if (!keepPos) setTimeout(() => pz.center(), 25);
          else pz.apply();
        }

        document.getElementById('btn-pr-tab-judge')?.addEventListener('click', () => { curMode = 'judge'; renderPrison(false); });
        document.getElementById('btn-pr-tab-arrest')?.addEventListener('click', () => { curMode = 'arrest'; renderPrison(true); });
        document.getElementById('btn-pr-tab-ledger')?.addEventListener('click', () => { curMode = 'ledger'; renderPrison(true); });
        document.getElementById('btn-pr-open-arrest-min')?.addEventListener('click', () => { curMode = 'arrest'; arrestFilter = 'minister'; renderPrison(true); });
        document.getElementById('btn-pr-open-arrest-har')?.addEventListener('click', () => { curMode = 'arrest'; arrestFilter = 'harem'; renderPrison(true); });
        document.getElementById('btn-pr-back-judge')?.addEventListener('click', () => { curMode = 'judge'; renderPrison(false); });

        document.querySelectorAll('[data-pr-pick]').forEach(el => {
          el.addEventListener('click', (e) => {
            e.stopPropagation();
            selectedPrisonerId = el.dataset.prPick;
            curMode = 'judge';
            renderPrison(true);
          });
        });
        document.querySelectorAll('[data-pr-empty]').forEach(el => {
          el.addEventListener('click', (e) => {
            e.stopPropagation();
            arrestFilter = el.dataset.prEmpty;
            curMode = 'arrest';
            renderPrison(true);
          });
        });
        document.querySelectorAll('[data-pr-landmark]').forEach(el => {
          el.addEventListener('click', (e) => {
            e.stopPropagation();
            const lm = el.dataset.prLandmark;
            if (lm === 'ledger') {
              curMode = 'ledger';
              renderPrison(true);
            } else if (lm === 'court') {
              if (!curP) { curMode = 'arrest'; renderPrison(true); }
              else doInterrogate(curP);
            } else if (lm === 'torture') {
              if (!curP) { showToast('⛓️ Chưa có phạm nhân trong ngục để gia hình!', true); curMode = 'arrest'; renderPrison(true); }
              else doTorture(curP);
            } else if (lm === 'behead') {
              if (!curP) { showToast('⚔️ Chưa có phạm nhân trong ngục để xử trảm!', true); curMode = 'arrest'; renderPrison(true); }
              else doBeheadPrompt(curP);
            }
          });
        });

        document.querySelectorAll('[data-pr-af]').forEach(btn => {
          btn.addEventListener('click', () => {
            arrestFilter = btn.dataset.prAf;
            pickedArrestId = '';
            renderPrison(true);
          });
        });
        document.querySelectorAll('[data-pr-target]').forEach(btn => {
          btn.addEventListener('click', () => {
            pickedArrestId = btn.dataset.prTarget;
            renderPrison(true);
          });
        });
        document.querySelectorAll('[data-pr-crime]').forEach(btn => {
          btn.addEventListener('click', () => {
            pickedCrime = btn.dataset.prCrime;
            renderPrison(true);
          });
        });
        document.getElementById('btn-pr-do-arrest')?.addEventListener('click', () => {
          if (!pickedArrestId) return showToast('Vui lòng chọn một đối tượng để tống giam!', true);
          if (imprisonCharacter(pickedArrestId, pickedCrime)) {
            selectedPrisonerId = pickedArrestId;
            curMode = 'judge';
            renderPrison(false);
          }
        });

        document.getElementById('btn-pr-interrogate')?.addEventListener('click', () => doInterrogate(curP));
        document.getElementById('btn-pr-torture')?.addEventListener('click', () => doTorture(curP));
        document.getElementById('btn-pr-behead')?.addEventListener('click', () => doBeheadPrompt(curP));

        document.getElementById('btn-pr-pardon')?.addEventListener('click', async () => {
          if (!curP) return;
          const isMin = curP.role === 'minister';
          const ok = await showRoyalConfirmModal({
            icon: '🕊️',
            title: 'Thánh Ân Tha Bổng',
            message: `Phóng thích và khôi phục ${isMin ? 'quan chức' : 'vị phân'} cho <strong>${escapeCloudHtml(curP.rank)} ${escapeCloudHtml(curP.name)}</strong>?`,
            subtext: 'Nhấn xác nhận để trả tự do ngay (+4 Dân tâm).',
            confirmText: isMin ? '🕊️ Tha bổng phục chức' : '🕊️ Tha bổng phục vị',
            cancelText: 'Hủy bỏ'
          });
          if (!ok) return;
          releasePrisoner(curP.id, 'pardon');
          selectedPrisonerId = '';
          renderPrison(true);
        });

        document.getElementById('btn-pr-exile')?.addEventListener('click', async () => {
          if (!curP) return;
          const isMin = curP.role === 'minister';
          const ok = await showRoyalConfirmModal({
            icon: isMin ? '⚖️' : '🏚️',
            title: isMin ? 'Tha Chết & Cách Chức' : 'Tha Chết & Đày Lãnh Cung',
            message: isMin
              ? `Tha mạng cho <strong>${escapeCloudHtml(curP.rank)} ${escapeCloudHtml(curP.name)}</strong> nhưng cách chức biếm làm thứ dân?`
              : `Tha mạng cho <strong>${escapeCloudHtml(curP.rank)} ${escapeCloudHtml(curP.name)}</strong> nhưng tước vị phân đày vào Lãnh Cung?`,
            subtext: isMin ? 'Triều đình sẽ bổ nhiệm đại thần mới thay thế.' : 'Phế làm Thứ nhân và chuyển sang khu Lãnh Cung.',
            confirmText: isMin ? '⚖️ Cách chức tha mạng' : '🏚️ Đày Lãnh Cung',
            cancelText: 'Hủy bỏ',
            danger: true
          });
          if (!ok) return;
          releasePrisoner(curP.id, 'exile');
          selectedPrisonerId = '';
          renderPrison(true);
        });

        document.getElementById('btn-pr-poison')?.addEventListener('click', async () => {
          if (!curP) return;
          const ok = await showRoyalConfirmModal({
            icon: '🍵',
            title: 'Ban Rượu Độc & Lụa Trắng',
            message: `Hoàng thượng chắc chắn ban chết trong ngục cho <strong>${escapeCloudHtml(curP.rank)} ${escapeCloudHtml(curP.name)}</strong>?`,
            subtext: `Tội danh: ${escapeCloudHtml(curP.prisonCrime || 'Trọng tội')} • Ghi chép vào Sổ Khẩu Cung & Cố Cung Tưởng Niệm.`,
            confirmText: '🍵 Ban chết',
            cancelText: 'Hủy bỏ',
            danger: true
          });
          if (!ok) return;
          executePrisoner(curP.id, 'poison');
          selectedPrisonerId = '';
          renderPrison(true);
        });
      }

      renderPrison(false);
    }

    function buildCommerceMapSvg(vn = false) {
      const lore = getDynastyLore();
      const title = `THƯƠNG PHỐ ${lore.capitalShort || (vn ? 'KINH KỲ' : 'HOÀNG THÀNH')}`;
      const shopHouse = (x, y, w, h, roofCol, awningCol) => `<g transform="translate(${x},${y})">
        <ellipse cx="4" cy="${h + 4}" rx="${w * 0.62}" ry="7" fill="#292524" opacity="0.24"/>
        <rect x="${-w / 2}" y="0" width="${w}" height="${h}" rx="3" fill="#FFF8EB" stroke="#78350F" stroke-width="1.6"/>
        <rect x="${-w / 2 + 6}" y="7" width="${w - 12}" height="10" rx="2" fill="${awningCol}" stroke="#FEF08A" stroke-width="1"/>
        <rect x="${-w / 2 + 10}" y="${h - 16}" width="12" height="16" rx="1" fill="#FEF08A" stroke="#92400E" stroke-width="1"/>
        <rect x="${w / 2 - 22}" y="${h - 16}" width="12" height="16" rx="1" fill="#FEF08A" stroke="#92400E" stroke-width="1"/>
        <rect x="-7" y="${h - 17}" width="14" height="17" rx="1.5" fill="#7C2D12"/>
        <path d="M${-w / 2 - 12},4 Q0,-26 ${w / 2 + 12},4 L${w / 2 + 7},8 L${-w / 2 - 7},8 Z" fill="${roofCol}" stroke="#FACC15" stroke-width="1.8"/>
        <circle cx="${-w / 2 - 4}" cy="13" r="4" fill="#EF4444" stroke="#FEF08A" stroke-width="0.9"/>
        <circle cx="${w / 2 + 4}" cy="13" r="4" fill="#EF4444" stroke="#FEF08A" stroke-width="0.9"/>
      </g>`;
      const stall = (x, y, col) => `<g transform="translate(${x},${y})">
        <rect x="-18" y="0" width="36" height="14" rx="2" fill="#FEF3C7" stroke="#92400E" stroke-width="1.2"/>
        <polygon points="-22,2 22,2 18,-9 -18,-9" fill="${col}" stroke="#FEF08A" stroke-width="1.1"/>
      </g>`;
      const tree = (x, y, c1 = '#2E7D32', c2 = '#F472B6') => `<g transform="translate(${x},${y})">
        <ellipse cx="2" cy="14" rx="16" ry="5" fill="#14532D" opacity="0.22"/>
        <rect x="-2.5" y="0" width="5" height="14" fill="#6B3E26"/>
        <circle cx="-10" cy="-6" r="13" fill="${c1}"/><circle cx="10" cy="-5" r="12" fill="${c1}"/>
        <circle cx="0" cy="-14" r="14" fill="#3F8F3D"/>
        <circle cx="7" cy="-12" r="7" fill="${c2}" opacity="0.88"/><circle cx="-7" cy="-10" r="5" fill="${c2}" opacity="0.82"/>
      </g>`;
      return `
        <svg viewBox="0 0 1120 560" width="1120" height="560" class="block pointer-events-none select-none">
          <defs>
            <linearGradient id="com-ground" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#EADCB9"/>
              <stop offset="50%" stop-color="#DCC798"/>
              <stop offset="100%" stop-color="#C9AE7B"/>
            </linearGradient>
            <linearGradient id="com-canal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#0EA5E9"/>
              <stop offset="50%" stop-color="#0284C7"/>
              <stop offset="100%" stop-color="#0C4A6E"/>
            </linearGradient>
          </defs>
          <rect width="1120" height="560" fill="url(#com-ground)"/>
          <!-- Viền tường thành thương phố phía Bắc -->
          <rect x="0" y="0" width="1120" height="36" fill="#7F1D1D"/>
          <rect x="0" y="33" width="1120" height="5" fill="#FACC15"/>

          <!-- Đại lộ thương mại lát đá phiến + ngã tư sầm uất -->
          <path d="M 35 268 L 1085 268" stroke="#A68C62" stroke-width="64" stroke-linecap="round"/>
          <path d="M 35 268 L 1085 268" stroke="#F3E8D0" stroke-width="46" stroke-linecap="round"/>
          <path d="M 35 268 L 1085 268" stroke="#D5C097" stroke-width="2" stroke-dasharray="16 12"/>
          <path d="M 555 44 L 555 526" stroke="#A68C62" stroke-width="52" stroke-linecap="round"/>
          <path d="M 555 44 L 555 526" stroke="#F3E8D0" stroke-width="36" stroke-linecap="round"/>

          <!-- Đại Vận Hà uốn lượn + bến cảng đá -->
          <path d="M -20 462 C 230 442, 355 360, 580 340 C 795 320, 920 388, 1140 366 L 1140 482 C 910 502, 780 434, 575 452 C 365 470, 250 538, -20 550 Z" fill="#8C7148" opacity="0.52"/>
          <path d="M -20 468 C 235 448, 358 366, 580 346 C 792 326, 920 394, 1140 372 L 1140 474 C 910 494, 780 426, 575 444 C 365 462, 250 530, -20 542 Z" fill="url(#com-canal)" opacity="0.95"/>
          <g stroke="#BAE6FD" stroke-width="2" fill="none" opacity="0.52">
            <path d="M 95 492 q 18 -5 36 0 t 36 0"/>
            <path d="M 438 398 q 18 -5 36 0 t 36 0"/>
            <path d="M 665 392 q 18 -5 36 0 t 36 0"/>
            <path d="M 935 426 q 18 -5 36 0 t 36 0"/>
          </g>

          <!-- Cầu đá vòm đỏ vàng bắc qua Vận Hà -->
          <g transform="translate(555, 395)">
            <rect x="-30" y="-68" width="60" height="136" rx="7" fill="#E6D9BE" stroke="#5C4634" stroke-width="2.5"/>
            <rect x="-34" y="-68" width="8" height="136" rx="2" fill="#991B1B" stroke="#FACC15" stroke-width="1"/>
            <rect x="26" y="-68" width="8" height="136" rx="2" fill="#991B1B" stroke="#FACC15" stroke-width="1"/>
            <circle cx="-30" cy="-54" r="4.5" fill="#FACC15"/><circle cx="30" cy="-54" r="4.5" fill="#FACC15"/>
            <circle cx="-30" cy="0" r="4.5" fill="#FACC15"/><circle cx="30" cy="0" r="4.5" fill="#FACC15"/>
            <circle cx="-30" cy="54" r="4.5" fill="#FACC15"/><circle cx="30" cy="54" r="4.5" fill="#FACC15"/>
          </g>

          <!-- Thuyền buôn chở gấm vóc & ngọc trên Vận Hà -->
          <g transform="translate(332, 438)"><g class="tour-boat-bob">
            <path d="M -34 2 Q 0 18 34 2 L 26 -5 L -26 -5 Z" fill="#7C2D12" stroke="#FACC15" stroke-width="1.4"/>
            <rect x="-15" y="-15" width="30" height="11" rx="3" fill="#B91C1C" stroke="#FEF08A" stroke-width="1.1"/>
            <line x1="0" y1="-40" x2="0" y2="-14" stroke="#5C3A21" stroke-width="2"/>
            <path d="M1,-38 Q22,-26 17,-14 L1,-14 Z" fill="#FFFDF5" stroke="#C9A24B" stroke-width="1.1"/>
          </g></g>
          <g transform="translate(962, 418)"><g class="tour-boat-bob">
            <path d="M -32 2 Q 0 17 32 2 L 24 -5 L -24 -5 Z" fill="#7C2D12" stroke="#FACC15" stroke-width="1.4"/>
            <rect x="-14" y="-14" width="28" height="10" rx="3" fill="#D97706" stroke="#FEF08A" stroke-width="1.1"/>
            <circle cx="-18" cy="-4" r="3.5" fill="#EF4444" stroke="#FEF08A" stroke-width="0.9"/>
            <circle cx="18" cy="-4" r="3.5" fill="#EF4444" stroke="#FEF08A" stroke-width="0.9"/>
          </g></g>

          <!-- Các cửa hiệu Thương Hội Hoàng Gia mái cong tinh xảo -->
          ${shopHouse(148, 86, 98, 42, '#991B1B', '#DC2626')}
          ${shopHouse(370, 82, 86, 38, '#7C2D12', '#B45309')}
          ${shopHouse(738, 82, 86, 38, '#7C2D12', '#B45309')}
          ${shopHouse(964, 86, 98, 42, '#991B1B', '#DC2626')}
          ${shopHouse(182, 336, 92, 38, '#047857', '#059669')}
          ${shopHouse(758, 456, 96, 38, '#1D4ED8', '#2563EB')}

          <!-- Quầy hàng sạp vải dọc phố -->
          ${stall(286, 212, '#DC2626')}${stall(422, 212, '#D97706')}
          ${stall(692, 212, '#DC2626')}${stall(828, 212, '#059669')}
          ${stall(336, 314, '#B45309')}${stall(702, 314, '#DC2626')}

          <!-- Cây hoa đào/mai & cây xanh phố cổ -->
          ${tree(66, 178, '#2E7D32', '#F472B6')}${tree(1054, 178, '#2E7D32', '#FACC15')}
          ${tree(94, 382, '#3F7A32', '#FB7185')}${tree(1048, 326, '#3F7A32', '#FACC15')}
          ${tree(462, 146, '#2E6B28', '#F9A8D4')}${tree(648, 146, '#2E6B28', '#FDE047')}

          <!-- Đèn lồng đỏ phát sáng dọc đại lộ -->
          <g>
            ${[240, 360, 468, 642, 750, 870].map(lx => `
              <circle cx="${lx}" cy="240" r="11" fill="#F97316" opacity="0.22"/><circle cx="${lx}" cy="240" r="5.5" fill="#EF4444" stroke="#FEF08A" stroke-width="1"/>
              <circle cx="${lx}" cy="296" r="11" fill="#F97316" opacity="0.22"/><circle cx="${lx}" cy="296" r="5.5" fill="#EF4444" stroke="#FEF08A" stroke-width="1"/>
            `).join('')}
          </g>

          <!-- Cổng Chào Thương Phố Hoàng Gia -->
          <g transform="translate(555, 268)">
            <rect x="-126" y="-17" width="252" height="34" rx="17" fill="rgba(76,12,12,0.95)" stroke="#FACC15" stroke-width="2.2"/>
            <text y="5" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="800" fill="#FEF08A" letter-spacing="1.2">🏮 ${escapeCloudHtml(title)}</text>
          </g>
        </svg>
      `;
    }

    function openInnerAffairsHubModal(initialTab = 'stipend') {
      if (!state) return;
      let curTab = initialTab || 'stipend';
      let comMapState = { s: 0.65, x: 0, y: 0 };
      let comMapCtrl = null;
      let selectedComId = 'com_silk';

      function buildObservatorySvg(ast, lore) {
        const isPhx = ast.id === 'phoenix';
        const isFlw = ast.id === 'flower';
        const isCom = ast.id === 'comet';
        const isEcl = ast.id === 'eclipse';
        const skyTop = isPhx ? '#1E1B4B' : (isFlw ? '#500724' : (isCom ? '#0F172A' : '#020617'));
        const skyMid = isPhx ? '#312E81' : (isFlw ? '#831843' : (isCom ? '#1E1B4B' : '#1E293B'));
        const omenArt = isPhx
          ? `<g transform="translate(300,66)">
              <circle cx="0" cy="0" r="52" fill="#F59E0B" opacity="0.24"/>
              <circle cx="0" cy="0" r="34" fill="#FEF08A" opacity="0.34"/>
              <path d="M-82,-12 Q-42,-36 -10,-6 Q-40,10 -72,22 Q-38,14 -8,8 Z" fill="#F59E0B" stroke="#FEF08A" stroke-width="1.3"/>
              <path d="M82,-12 Q42,-36 10,-6 Q40,10 72,22 Q38,14 8,8 Z" fill="#F59E0B" stroke="#FEF08A" stroke-width="1.3"/>
              <path d="M-12,4 Q0,-22 12,4 L0,26 Z" fill="#DC2626" stroke="#FEF08A" stroke-width="1.4"/>
              <circle cx="0" cy="-14" r="7" fill="#FDE047"/>
              <path d="M-4,-20 L0,-30 L4,-20" fill="none" stroke="#FEF08A" stroke-width="1.6"/>
              <path d="M-12,24 Q-26,46 -38,54 M0,26 Q0,48 0,58 M12,24 Q26,46 38,54" fill="none" stroke="#FACC15" stroke-width="2" stroke-linecap="round"/>
            </g>`
          : (isFlw
            ? `<g>
                <circle cx="300" cy="64" r="32" fill="#FEF9C3" opacity="0.92" stroke="#FBCFE8" stroke-width="3"/>
                ${[[165,42],[215,74],[248,36],[352,40],[392,76],[445,48],[195,98],[410,100],[280,96],[328,94]].map(([fx, fy], i) => `
                  <g transform="translate(${fx},${fy}) rotate(${i * 32})">
                    <ellipse cx="-4" cy="0" rx="5.5" ry="3.2" fill="#F472B6"/><ellipse cx="4" cy="0" rx="5.5" ry="3.2" fill="#FBCFE8"/>
                    <ellipse cx="0" cy="-4" rx="3.2" ry="5.5" fill="#FB7185"/><circle cx="0" cy="0" r="2" fill="#FEF08A"/>
                  </g>`).join('')}
              </g>`
            : (isCom
              ? `<g>
                  <path d="M120,24 L320,70" stroke="url(#astComet)" stroke-width="16" stroke-linecap="round" opacity="0.72"/>
                  <path d="M150,31 L322,70" stroke="#FEF9C3" stroke-width="5" stroke-linecap="round"/>
                  <circle cx="322" cy="70" r="14" fill="#FEF08A" stroke="#F59E0B" stroke-width="3"/>
                  <circle cx="322" cy="70" r="28" fill="#F59E0B" opacity="0.24"/>
                </g>`
              : `<g transform="translate(300,66)">
                  <circle cx="0" cy="0" r="46" fill="#F97316" opacity="0.22"/>
                  <circle cx="0" cy="0" r="34" fill="#FDE047" opacity="0.88"/>
                  <circle cx="3" cy="-2" r="30" fill="#090D1A" stroke="#F97316" stroke-width="2"/>
                </g>`));
        return `<svg viewBox="0 0 600 185" class="w-full rounded-xl border-2 border-[#C9A24B] shadow-sm" style="display:block;">
          <defs>
            <linearGradient id="astSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="${skyTop}"/><stop offset="100%" stop-color="${skyMid}"/>
            </linearGradient>
            <linearGradient id="astComet" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#38BDF8" stop-opacity="0"/><stop offset="100%" stop-color="#FEF08A" stop-opacity="0.95"/>
            </linearGradient>
          </defs>
          <rect width="600" height="185" fill="url(#astSky)"/>
          <!-- Dải Ngân Hà & Chòm Sao Bắc Đẩu -->
          <path d="M-20,120 Q180,30 350,62 T620,18" fill="none" stroke="#BAE6FD" stroke-width="28" opacity="0.08"/>
          <polyline points="62,48 96,38 128,46 154,60 182,56 196,74 168,82 154,60" fill="none" stroke="#FACC15" stroke-width="0.9" opacity="0.45"/>
          <polyline points="424,36 456,48 492,38 526,56 554,44" fill="none" stroke="#FACC15" stroke-width="0.9" opacity="0.45"/>
          ${[[62,48,2],[96,38,1.8],[128,46,2],[154,60,2.2],[182,56,1.6],[196,74,2],[168,82,1.6],[424,36,2],[456,48,1.8],[492,38,2.2],[526,56,1.8],[554,44,2],[250,24,1.4],[358,22,1.6],[48,88,1.5],[562,86,1.5]].map(([sx, sy, sr]) => `<circle cx="${sx}" cy="${sy}" r="${sr}" fill="#FEF9C3"/>`).join('')}
          ${omenArt}
          <!-- Hỗn Thiên Nghi (Armillary Sphere) bên trái Đài Quan Thiên -->
          <g transform="translate(106,122)" stroke="#FACC15" fill="none">
            <circle cx="0" cy="-16" r="20" stroke-width="1.6" opacity="0.88"/>
            <ellipse cx="0" cy="-16" rx="20" ry="7" stroke-width="1.3" opacity="0.85"/>
            <ellipse cx="0" cy="-16" rx="7" ry="20" stroke-width="1.3" opacity="0.85"/>
            <circle cx="0" cy="-16" r="3" fill="#FEF08A"/>
            <path d="M-12,8 L0,4 L12,8 M0,4 L0,16 M-18,16 H18" stroke-width="2"/>
          </g>
          <!-- Mái lầu Đài Quan Thiên chạm rồng -->
          <path d="M0,185 L0,144 L145,144 L196,118 L404,118 L455,144 L600,144 L600,185 Z" fill="#3B0B0B" stroke="#D4A93F" stroke-width="2.2"/>
          <path d="M180,122 Q300,98 420,122" fill="none" stroke="#FACC15" stroke-width="2.2"/>
          <rect x="122" y="138" width="356" height="32" rx="8" fill="#5C0E0E" stroke="#FACC15" stroke-width="1.8"/>
          <text x="300" y="159" text-anchor="middle" font-family="Georgia,serif" font-size="12.5" font-weight="800" fill="#FFEBA8" letter-spacing="1.2">🔭 ĐÀI QUAN THIÊN • ${escapeCloudHtml(lore.capitalShort)}</text>
        </svg>`;
      }

      function renderInner(keepMapPos = false) {
        const lore = getDynastyLore();
        const emp = getEmperor();
        const empress = getEmpress();
        const consorts = getConsorts(true);
        const tabs = [
          { k: 'stipend',   l: '💰 Bổng Lộc' },
          { k: 'secrets',   l: '🕵️ Bí Mật' },
          { k: 'birthday',  l: '🎂 Sinh Thần' },
          { k: 'astrology', l: '🔭 Thiên Tượng' },
          { k: 'pets',      l: '🐾 Thú Cưng' },
          { k: 'commerce',  l: '🏪 Thương Hội' },
          { k: 'letters',   l: '✉️ Thư Hòa Thân' }
        ];

        let html = '';
        if (curTab === 'stipend') {
          const paid = state.lastStipendYear === state.year;
          const headPerson = empress || emp;
          html = `
            <div class="rounded-xl border-2 border-[#C9A24B] overflow-hidden" style="background:linear-gradient(135deg,#5C1010 0%,#8B1E1E 60%,#4B0D0D 100%);">
              <div class="p-2.5 flex flex-wrap items-center justify-between gap-2 text-[#FFFDF5]">
                <div class="flex items-center gap-2.5 min-w-0">
                  ${headPerson ? `<div class="portrait-box ${empress ? 'empress-box' : 'emperor-box'} w-12 h-12 shrink-0">${generatePortraitSVG(headPerson)}</div>` : ''}
                  <div class="min-w-0">
                    <div class="font-royal font-extrabold text-xs sm:text-sm text-[#FFEBA8] truncate">💰 Ngân Khố Nội Vụ • Phát Bổng Lục Cung</div>
                    <div class="text-[10.5px] text-[#FDE68A]/90">Ngân khố: <strong>${state.treasury}💰</strong> • Phi tần: <strong>${consorts.length}</strong> vị</div>
                  </div>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                  ${typeof renderAutoPillHtml === 'function' ? renderAutoPillHtml('autoStipend', 'Tự phát bổng') : ''}
                  <button id="ia-pay-all" type="button" class="btn-gold px-3 py-1.5 rounded-lg text-[11px]" ${paid ? 'disabled style="opacity:0.55"' : ''}>${paid ? '✓ Đã phát' : '💰 Phát Chung (-25)'}</button>
                </div>
              </div>
            </div>
            <div data-keep-scroll="ia-stipend" class="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[340px] overflow-y-auto pr-0.5">
              ${consorts.length ? consorts.map(c => `
                <div class="rounded-xl border border-[#D5BF94] bg-[#FFFDF8] p-2 flex items-center gap-2">
                  <div class="portrait-box ${c.rank === 'Hoàng hậu' ? 'empress-box' : ''} w-12 h-12 shrink-0">${generatePortraitSVG(c)}</div>
                  <div class="min-w-0 flex-1 text-[10.5px]">
                    <div class="font-bold text-[#8B1E1E] truncate">${escapeCloudHtml(c.name)}</div>
                    <div class="flex flex-wrap gap-1 mt-0.5 text-[9.5px] font-bold">
                      <span class="px-1.5 py-0.5 rounded bg-[#EFE3CE] text-[#5C4634]">${escapeCloudHtml(c.rank)}</span>
                      <span class="px-1.5 py-0.5 rounded bg-rose-50 text-rose-700">❤️ ${c.favor}</span>
                      ${c.ill ? '<span class="px-1.5 py-0.5 rounded bg-red-100 text-red-700">🤒 Bệnh</span>' : ''}
                    </div>
                  </div>
                  <div class="flex flex-col gap-1 shrink-0">
                    <button type="button" class="btn-gold px-2 py-0.5 rounded-lg text-[9.5px]" data-stip-boost="${c.id}">🎁 +Bổng (-15)</button>
                    <button type="button" class="btn-danger px-2 py-0.5 rounded-lg text-[9.5px]" data-stip-cut="${c.id}">✂️ Cắt (+15)</button>
                  </div>
                </div>
              `).join('') : '<div class="col-span-full text-center py-6 text-xs text-[#765840] italic">Hậu cung chưa có phi tần để cấp bổng lộc.</div>'}
            </div>
          `;
        } else if (curTab === 'secrets') {
          const targets = [...consorts, ...getMinisters().slice(0, 6)];
          targets.forEach(ensureHiddenSecret);
          const hasParrot = ensureRoyalPets().some(p => p.type === 'parrot' && p.owned);
          const invCost = hasParrot ? 10 : 20;
          html = `
            <div class="flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-[#991B1B]/55 bg-[#FDF4F4] p-2 text-xs">
              <div class="flex items-center gap-2 min-w-0 flex-1">
                ${emp ? `<div class="portrait-box emperor-box w-10 h-10 shrink-0">${generatePortraitSVG(emp)}</div>` : ''}
                <div class="min-w-0">
                  <div class="font-royal font-extrabold text-[#8B1E1E] truncate">🕵️ ${escapeCloudHtml(lore.spyAgency)} — Dò Bí Mật Ẩn</div>
                  <div class="text-[10px] text-[#5C4634]">Phí điều tra: <strong>${invCost}💰</strong> ${hasParrot ? '(🦜 Giảm 50%)' : ''} • Vạch trần (+6👑) hoặc Uy hiếp (+65💰)</div>
                </div>
              </div>
              ${typeof renderAutoPillHtml === 'function' ? renderAutoPillHtml('autoInvestigateSecrets', 'Tự điều tra') : ''}
            </div>
            <div data-keep-scroll="ia-secrets" class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-[340px] overflow-y-auto pr-0.5">
              ${targets.map(t => {
                const sec = t.hiddenSecret;
                return `
                  <div class="rounded-xl border border-[#D5BF94] bg-[#FFFDF8] p-2 flex items-center gap-2">
                    <div class="portrait-box w-11 h-11 shrink-0">${generatePortraitSVG(t)}</div>
                    <div class="min-w-0 flex-1 text-[10.5px]">
                      <div class="font-bold text-[#3A2618] truncate">${escapeCloudHtml(t.given || t.name)} <span class="text-[9.5px] text-[#8B1E1E]">(${escapeCloudHtml(t.rank)})</span></div>
                      <div class="text-[10px] leading-snug ${sec.revealed ? 'text-red-800 font-semibold' : 'text-[#765840] italic'}">
                        ${sec.revealed ? `👁️ ${escapeCloudHtml(sec.text)}` : '🔒 Chưa lộ bí mật'}
                      </div>
                    </div>
                    <div class="flex flex-col gap-1 shrink-0">
                      ${!sec.revealed ? `
                        <button type="button" class="btn-primary px-2 py-1 rounded-lg text-[10px]" data-spy-inv="${t.id}">🕵️ -${invCost}💰</button>
                      ` : (!sec.handled ? `
                        <button type="button" class="btn-danger px-2 py-0.5 rounded-lg text-[9.5px]" data-spy-expose="${t.id}">📢 Vạch trần</button>
                        <button type="button" class="btn-gold px-2 py-0.5 rounded-lg text-[9.5px]" data-spy-blackmail="${t.id}">🖤 +65💰</button>
                      ` : '<span class="text-[10px] font-bold text-emerald-700">✓ Xong</span>')}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `;
        } else if (curTab === 'birthday') {
          const honoreePool = [emp, empress, ...getDowagers()].filter(Boolean);
          if (state.birthdayHonoreeYear !== state.year || !honoreePool.some(h => h.id === state.birthdayHonoreeId)) {
            state.birthdayHonoreeYear = state.year;
            state.birthdayHonoreeId = (honoreePool[0] && honoreePool[0].id) || (emp && emp.id) || '';
          }
          const honoree = honoreePool.find(h => h.id === state.birthdayHonoreeId) || emp;
          const bDone = state.lastBirthdayYear === state.year;
          const giftPool = [
            { icon: '🖼️', name: 'Tranh Thêu Bách Điểu' },
            { icon: '🍲', name: 'Canh Yến Sào Nhân Sâm' },
            { icon: '💎', name: 'Trâm Ngọc Phỉ Thúy' },
            { icon: '💃', name: 'Khúc Múa Nghê Thường' },
            { icon: '📜', name: 'Thư Pháp Vạn Thọ' }
          ];
          const givers = consorts.slice(0, 6);
          html = `
            <div class="relative rounded-xl border-2 border-[#C9A24B] overflow-hidden" style="background:radial-gradient(circle at 50% 18%, #991B1B 0%, #5C0E0E 65%, #2D0606 100%);">
              <svg viewBox="0 0 600 96" class="absolute inset-0 w-full h-full opacity-35 pointer-events-none" preserveAspectRatio="none">
                <circle cx="70" cy="24" r="18" fill="#FACC15" opacity="0.45"/><circle cx="530" cy="24" r="18" fill="#FACC15" opacity="0.45"/>
                <path d="M0,14 Q150,40 300,14 T600,14" fill="none" stroke="#FACC15" stroke-width="2.5"/>
                <circle cx="150" cy="28" r="7" fill="#EF4444" stroke="#FEF08A" stroke-width="1.2"/>
                <circle cx="450" cy="28" r="7" fill="#EF4444" stroke="#FEF08A" stroke-width="1.2"/>
              </svg>
              <div class="relative p-2.5 space-y-2">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-2.5 min-w-0">
                    ${honoree ? `<div class="portrait-box ${honoree.role === 'emperor' ? 'emperor-box' : (honoree.rank === 'Hoàng hậu' ? 'empress-box' : 'dowager-box')} w-14 h-14 shrink-0">${generatePortraitSVG(honoree)}</div>` : ''}
                    <div class="min-w-0">
                      <div class="text-[9.5px] uppercase tracking-widest text-[#FDE68A] font-bold">🎂 Đại Tiệc Năm ${state.year}</div>
                      <div class="font-royal text-sm sm:text-base font-extrabold text-[#FFFDF5] truncate">${honoree ? escapeCloudHtml(honoree.name) : 'Hoàng Thượng'}</div>
                      <div class="text-[10px] text-[#FFEBA8]">${honoree && honoree.role === 'emperor' ? 'Vạn Thọ Tiết' : 'Thiên Thu Tiết'} • Chọn lễ vật trọng thưởng</div>
                    </div>
                  </div>
                  ${typeof renderAutoPillHtml === 'function' ? renderAutoPillHtml('autoBirthdayBanquet', 'Tự đại tiệc') : ''}
                </div>
                ${honoreePool.length > 1 ? `
                  <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-0.5">
                    ${honoreePool.map(h => `
                      <button type="button" data-bday-honoree="${h.id}" class="flex items-center gap-1.5 pl-1 pr-2 py-0.5 rounded-full border text-[10px] font-bold shrink-0 transition ${h.id === honoree?.id ? 'bg-[#FACC15] text-[#450A0A] border-[#FEF9C3]' : 'bg-black/35 text-[#FFEBA8] border-[#C9A24B]/60 hover:bg-black/50'}">
                        <div class="portrait-box w-5 h-5" style="border-width:1px;">${generatePortraitSVG(h)}</div>
                        <span>${escapeCloudHtml(h.given || h.name)}</span>
                      </button>
                    `).join('')}
                  </div>
                ` : ''}
              </div>
            </div>
            <div data-keep-scroll="ia-birthday" class="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[260px] overflow-y-auto pr-0.5">
              ${givers.length ? givers.map((c, idx) => {
                const g = giftPool[idx % giftPool.length];
                return `
                  <div class="rounded-xl border border-[#C9A24B] bg-[#FFFDF8] p-2 flex items-center gap-2">
                    <div class="portrait-box w-11 h-11 shrink-0">${generatePortraitSVG(c)}</div>
                    <div class="min-w-0 flex-1 text-[10.5px]">
                      <div class="font-bold text-[#8B1E1E] truncate">${escapeCloudHtml(c.name)}</div>
                      <div class="text-[#5C4634] truncate">${g.icon} <strong>${g.name}</strong></div>
                    </div>
                    <button type="button" class="btn-gold px-2.5 py-1 rounded-lg text-[10px] shrink-0" data-bday-award="${c.id}" ${bDone ? 'disabled style="opacity:0.5"' : ''}>${bDone ? '✓' : '🏆 Thưởng'}</button>
                  </div>
                `;
              }).join('') : '<div class="col-span-full text-center py-6 text-xs text-[#765840] italic">Chưa có phi tần dâng lễ chúc thọ.</div>'}
            </div>
          `;
        } else if (curTab === 'astrology') {
          const ast = ensureAstrologyForYear();
          html = `
            ${buildObservatorySvg(ast, lore)}
            <div class="rounded-xl border-2 ${ast.good ? 'border-emerald-400 bg-emerald-50/75' : 'border-red-400 bg-red-50/75'} p-2.5 space-y-2 text-xs">
              <div class="flex items-center gap-2.5">
                ${emp ? `<div class="portrait-box emperor-box w-12 h-12 shrink-0">${generatePortraitSVG(emp)}</div>` : ''}
                <div class="min-w-0 flex-1">
                  <div class="flex flex-wrap items-center justify-between gap-1">
                    <div class="font-royal text-sm font-extrabold ${ast.good ? 'text-emerald-900' : 'text-red-900'}">${ast.icon} ${ast.title}</div>
                    ${typeof renderAutoPillHtml === 'function' ? renderAutoPillHtml('autoAstronomer', 'Tự tế trời') : ''}
                  </div>
                  <div class="text-[10.5px] font-bold text-[#8B1E1E] mt-0.5">✨ ${ast.fxText}</div>
                </div>
              </div>
              <p class="text-[11px] text-[#3A2618] leading-snug">${ast.desc}</p>
              <button id="ia-astro-resolve" type="button" class="${ast.good ? 'btn-gold' : 'btn-primary'} w-full py-2 rounded-xl text-xs font-extrabold" ${ast.resolved ? 'disabled style="opacity:0.55"' : ''}>
                ${ast.resolved ? '✓ Đã hành lễ thiên tượng năm nay' : (ast.good ? '🎊 Nghênh Đón Điềm Lành' : '🕯️ Lập Đàn Tế Trời Giải Hạn (-30💰)')}
              </button>
            </div>
          `;
        } else if (curTab === 'pets') {
          const pets = ensureRoyalPets();
          const ownedCnt = pets.filter(p => p.owned).length;
          html = `
            <div class="flex flex-wrap items-center justify-between gap-2 bg-[#FFF8EB] border border-[#C9A24B] rounded-xl p-2 text-xs">
              <div class="flex items-center gap-2 min-w-0">
                ${emp ? `<div class="portrait-box emperor-box w-10 h-10 shrink-0">${generatePortraitSVG(emp)}</div>` : ''}
                <div class="min-w-0">
                  <div class="font-royal font-extrabold text-[#8B1E1E] truncate">🐾 Thú Cưng Hoàng Gia (${ownedCnt}/${pets.length})</div>
                  <div class="text-[10px] text-[#5C4634] truncate">Đón nuôi, đổi tên &amp; ban tặng cho phi tần</div>
                </div>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                ${typeof renderAutoPillHtml === 'function' ? renderAutoPillHtml('autoPetCare', 'Tự chăm') : ''}
                <button id="ia-open-pet-garden" type="button" class="btn-gold px-2.5 py-1.5 rounded-lg text-[10.5px]">🏡 Ngự Uyển</button>
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[340px] overflow-y-auto pr-0.5">
              ${pets.map(pt => {
                const owner = pt.ownerId ? getChar(pt.ownerId) : null;
                const badgeChar = owner || emp;
                return `
                  <div class="pet-card-box ${pt.owned ? 'owned' : ''}">
                    <div class="flex items-center gap-2.5">
                      <div class="relative shrink-0">
                        <div class="rounded-xl overflow-hidden border border-[#C9A24B]">${svgRoyalPet(pt.type)}</div>
                        ${badgeChar ? `<div class="portrait-box w-6 h-6 absolute -right-1.5 -bottom-1.5" style="border-width:1.5px;">${generatePortraitSVG(badgeChar)}</div>` : ''}
                      </div>
                      <div class="min-w-0 flex-1 text-xs">
                        <div class="font-royal font-bold text-[#8B1E1E] truncate">${escapeCloudHtml(pt.name)}</div>
                        <div class="text-[10px] text-[#5C4634] leading-snug">${escapeCloudHtml(pt.perk)}</div>
                        ${pt.owned ? `<div class="text-[10px] font-bold text-emerald-800 mt-0.5 truncate">👑 ${owner ? escapeCloudHtml(owner.given || owner.name) : 'Ngự Uyển'} • ❤️ ${pt.affection || 20}</div>` : `<div class="text-[10px] font-bold text-[#B45309] mt-0.5">💰 ${pt.cost} Ngân khố</div>`}
                      </div>
                    </div>
                    ${!pt.owned ? `
                      <button type="button" class="btn-gold w-full py-1.5 rounded-lg text-[11px]" data-pet-buy="${pt.id}">🐾 Đón Về Nuôi (-${pt.cost}💰)</button>
                    ` : `
                      <div class="grid grid-cols-3 gap-1">
                        <button type="button" class="btn-soft py-1 rounded-lg text-[10px]" data-pet-owner-btn="${pt.id}">👑 Chủ</button>
                        <button type="button" class="btn-soft py-1 rounded-lg text-[10px]" data-pet-rename-btn="${pt.id}">🏷️ Tên</button>
                        <button type="button" class="btn-gold py-1 rounded-lg text-[10px]" data-pet-play="${pt.id}">💕 Vuốt</button>
                      </div>
                    `}
                  </div>
                `;
              }).join('')}
            </div>
          `;
        } else if (curTab === 'commerce') {
          const guilds = ensureCommerceGuilds();
          const totalInc = guilds.reduce((a, g) => a + (g.level > 0 ? g.level * g.baseIncome : 0), 0);
          const collected = state.lastCommerceCollectYear === state.year;
          const comChief = getMinisters().find(m => m.ministerSide === 'civil') || emp;
          const comCoords = {
            com_silk:  { x: 225, y: 175 },
            com_wine:  { x: 555, y: 145 },
            com_carav: { x: 875, y: 185 },
            com_jade:  { x: 760, y: 425 }
          };
          if (!guilds.some(g => g.id === selectedComId) && guilds[0]) selectedComId = guilds[0].id;
          const curGuild = guilds.find(g => g.id === selectedComId) || guilds[0];
          const curUpCost = curGuild ? Math.round(curGuild.upgradeCost * (1 + curGuild.level * 0.45)) : 0;
          const comNodesHtml = guilds.map(g => {
            const pt = comCoords[g.id] || { x: 300, y: 200 };
            const isSel = curGuild && curGuild.id === g.id;
            return `
              <button type="button" class="tour-spot-btn ${isSel ? 'selected' : ''}" style="left:${pt.x}px; top:${pt.y}px;" data-com-node="${g.id}">
                <div class="text-base leading-none">${g.icon}</div>
                <div class="font-royal text-[11px] font-extrabold text-[#5C1010] whitespace-nowrap">${escapeCloudHtml(g.name)}</div>
                <div class="text-[9px] font-bold ${g.level > 0 ? 'text-emerald-700' : 'text-[#765840]'} whitespace-nowrap">C${g.level}/5 • +${g.level * g.baseIncome}💰</div>
              </button>
            `;
          }).join('');
          html = `
            <div class="flex flex-wrap items-center justify-between gap-1.5 bg-[#FFF8EB] border border-[#C9A24B] rounded-xl p-1.5 text-xs shrink-0">
              <div class="flex items-center gap-1">
                <button id="com-zoom-out" type="button" class="btn-soft px-2 py-1 rounded-lg text-xs">−</button>
                <span id="com-zoom-label" class="text-[11px] font-bold text-[#8B1E1E] min-w-[36px] text-center">65%</span>
                <button id="com-zoom-in" type="button" class="btn-soft px-2 py-1 rounded-lg text-xs">+</button>
                <button id="com-zoom-reset" type="button" class="btn-soft px-2 py-1 rounded-lg text-[10.5px]">Đặt lại</button>
              </div>
              <div class="flex flex-wrap items-center gap-1.5">
                ${typeof renderAutoPillHtml === 'function' ? renderAutoPillHtml('autoCommerce', 'Tự thu lợi') : ''}
                <button id="ia-com-collect" type="button" class="btn-gold px-2.5 py-1 rounded-lg text-[10.5px] shrink-0" ${collected || totalInc <= 0 ? 'disabled style="opacity:0.55"' : ''}>${collected ? '✓ Đã thu' : `💰 Thu (+${totalInc})`}</button>
              </div>
            </div>
            <div id="com-map-viewport" class="tree-viewport manor-viewport">
              <div id="com-map-canvas" class="tour-map-canvas" style="width:1120px;height:560px;">
                ${buildCommerceMapSvg(isVN())}
                ${comNodesHtml}
              </div>
            </div>
            <div class="rounded-xl border-2 border-[#C9A24B] bg-[#FFF8EB] p-2 shrink-0 space-y-2 text-xs">
              ${curGuild ? `
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-2 min-w-0 flex-1">
                    ${comChief ? `<div class="portrait-box w-11 h-11 shrink-0">${generatePortraitSVG(comChief)}</div>` : ''}
                    <div class="min-w-0 flex-1">
                      <div class="font-royal font-extrabold text-[#8B1E1E] truncate">${curGuild.icon} ${escapeCloudHtml(curGuild.name)} <span class="px-1.5 py-0.5 rounded-full bg-[#EFE3CE] text-[9.5px]">C${curGuild.level}/5</span></div>
                      <div class="text-[10.5px] font-bold text-emerald-800">+${curGuild.level * curGuild.baseIncome}💰/năm • Tổng thu: +${totalInc}💰/năm</div>
                    </div>
                  </div>
                  <button type="button" class="btn-primary px-3 py-1.5 rounded-xl text-[11px] shrink-0" data-com-up="${curGuild.id}" ${curGuild.level >= 5 ? 'disabled style="opacity:0.5"' : ''}>
                    ${curGuild.level >= 5 ? '✨ Tối Đa' : `⬆️ ${curGuild.level === 0 ? 'Khai Trương' : 'Nâng Cấp'} (-${curUpCost}💰)`}
                  </button>
                </div>
              ` : ''}
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                ${guilds.map(g => {
                  const isSel = curGuild && curGuild.id === g.id;
                  return `
                    <button type="button" data-com-node="${g.id}" class="rounded-xl border p-1.5 text-left transition ${isSel ? 'border-2 border-[#8B1E1E] bg-[#FFF2D2] shadow-sm' : 'border-[#D5BF94] bg-white hover:border-[#8B1E1E]'}">
                      <div class="flex items-center justify-between gap-1">
                        <span class="text-xs font-extrabold text-[#8B1E1E] truncate">${g.icon} ${escapeCloudHtml(g.name)}</span>
                        <span class="text-[9px] font-bold text-[#765840] shrink-0">C${g.level}</span>
                      </div>
                      <div class="w-full h-1.5 rounded-full bg-[#E8DAC0] overflow-hidden mt-1"><div class="h-full bg-[#B45309]" style="width:${(g.level / 5) * 100}%"></div></div>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        } else if (curTab === 'letters') {
          if (!Array.isArray(state.princessLetters)) state.princessLetters = [];
          const marriedPcs = state.characters.filter(c => c.alive && c.role === 'princess' && c.married);
          html = `
            <div class="flex flex-wrap items-center justify-between gap-2 bg-[#FFF8EB] border-2 border-[#C9A24B] rounded-xl p-2 text-xs">
              <div class="flex items-center gap-2 min-w-0">
                ${(empress || emp) ? `<div class="portrait-box ${empress ? 'empress-box' : 'emperor-box'} w-10 h-10 shrink-0">${generatePortraitSVG(empress || emp)}</div>` : ''}
                <div>
                  <div class="font-royal font-extrabold text-[#8B1E1E]">✉️ Hồng Nhạn Truyền Thư</div>
                  <div class="text-[10px] text-[#5C4634]">Công chúa xuất giá: <strong>${marriedPcs.length}</strong> • Hộp thư: <strong>${state.princessLetters.length}</strong></div>
                </div>
              </div>
              <div class="flex items-center gap-1.5">
                ${typeof renderAutoPillHtml === 'function' ? renderAutoPillHtml('autoPrincessLetters', 'Tự nhận lễ') : ''}
                ${marriedPcs.length ? '<button id="ia-let-check" type="button" class="btn-gold px-2.5 py-1 rounded-lg text-[10.5px]">🕊️ Nhận thư mới</button>' : ''}
              </div>
            </div>
            <div data-keep-scroll="ia-letters" class="space-y-2 max-h-[340px] overflow-y-auto pr-0.5">
              ${state.princessLetters.length ? state.princessLetters.map(l => {
                const pc = getChar(l.princessId);
                const rLbl = l.reward === 'silver' ? `+${l.val}💰` : (l.reward === 'morale' ? `+${l.val}🙏 Dân tâm` : `+${l.val}⚔️ Quân sự`);
                return `
                  <div class="rounded-xl border border-[#C9A24B] bg-[#FFFDF8] p-2.5 flex items-start gap-2.5 text-xs">
                    ${pc ? `<div class="portrait-box married-box w-12 h-12 shrink-0">${generatePortraitSVG(pc)}</div>` : '<div class="text-2xl">✉️</div>'}
                    <div class="min-w-0 flex-1 space-y-1">
                      <div class="font-royal font-bold text-[#8B1E1E]">✉️ ${escapeCloudHtml(l.title)} <span class="text-[10px] font-normal text-[#765840]">(Năm ${l.year})</span></div>
                      <p class="text-[11px] text-[#3A2618] italic leading-snug">“${escapeCloudHtml(l.text)}”</p>
                      <div class="flex items-center justify-between gap-2 pt-0.5">
                        <span class="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-bold text-emerald-800">🎁 ${rLbl}</span>
                        <button type="button" class="${l.claimed ? 'btn-soft' : 'btn-gold'} px-2.5 py-1 rounded-lg text-[10.5px]" data-let-claim="${l.id}" ${l.claimed ? 'disabled' : ''}>${l.claimed ? '✓ Đã nhận' : '📬 Nhận lễ'}</button>
                      </div>
                    </div>
                  </div>
                `;
              }).join('') : '<div class="text-xs text-[#765840] italic text-center py-6">Chưa có thư từ Công chúa gả xa. Gả Công chúa trưởng thành để nhận thư &amp; lễ vật phương xa!</div>'}
            </div>
          `;
        }

        const isMapMode = curTab === 'commerce';
        openModal(
          `🏛️ Nội Vụ Phủ • ${lore.capitalName}`,
          `
            <div class="royal-tabbar shrink-0" role="tablist">
              ${tabs.map(t => `<button type="button" class="royal-tab ${curTab === t.k ? 'active' : ''}" data-ia-tab="${t.k}">${t.l}</button>`).join('')}
            </div>
            ${isMapMode ? `<div class="flex-1 min-h-0 flex flex-col gap-2 overflow-hidden">${html}</div>` : `<div class="space-y-2.5">${html}</div>`}
          `,
          'inner_affairs_hub'
        );

        const card = document.getElementById('modal-card');
        if (card) {
          card.classList.remove('manor-wide', 'kvk-hub-wide', 'edict-wide');
          card.classList.add(isMapMode ? 'manor-wide' : 'kvk-hub-wide');
        }

        if (typeof bindAutoPillButtons === 'function') bindAutoPillButtons(() => renderInner(true));
        if (curTab === 'commerce' && typeof bindGenericPanZoom === 'function') {
          const cCtl = bindGenericPanZoom({
            vpId: 'com-map-viewport', cvId: 'com-map-canvas', lblId: 'com-zoom-label',
            zinId: 'com-zoom-in', zoutId: 'com-zoom-out', zrstId: 'com-zoom-reset',
            contentW: 1120, contentH: 560,
            getState: () => comMapState,
            setState: (s, x, y) => { comMapState = { s, x, y }; },
            getCtrl: () => comMapCtrl, setCtrl: (c) => { comMapCtrl = c; }
          });
          if (keepMapPos) cCtl.apply();
          else setTimeout(cCtl.center, 25);
        }
        document.querySelectorAll('[data-com-node]').forEach(b => b.addEventListener('click', (e) => {
          e.stopPropagation();
          selectedComId = b.dataset.comNode;
          renderInner(true);
        }));

        document.querySelectorAll('[data-ia-tab]').forEach(b => b.addEventListener('click', () => { curTab = b.dataset.iaTab; renderInner(false); }));

        document.getElementById('ia-pay-all')?.addEventListener('click', () => {
          if (state.treasury < 25) { showToast('Không đủ 25 Ngân khố!', true); return; }
          state.treasury -= 25; state.lastStipendYear = state.year;
          getConsorts(true).forEach(c => { c.favor = clamp((c.favor || 50) + 4); });
          state.haremTension = clamp((state.haremTension || 30) - 6);
          addLog('💰 Nội Vụ Phủ phát đầy đủ bổng lộc & gấm vóc cho toàn hậu cung (+4 Thánh sủng).');
          saveGame(); renderAll(); renderInner(true);
          showToast('💰 Đã phát bổng lộc cho toàn lục cung!', true);
        });
        document.querySelectorAll('[data-stip-boost]').forEach(b => b.addEventListener('click', () => {
          const c = getChar(b.dataset.stipBoost); if (!c) return;
          if (state.treasury < 15) { showToast('Không đủ 15 Ngân khố!', true); return; }
          state.treasury -= 15; c.favor = clamp((c.favor || 50) + 8); c.healthBonus = Math.min(25, (c.healthBonus || 0) + 3);
          addLog(`🎁 Nội Vụ Phủ ưu ái cấp thêm than sưởi & gấm vóc cho ${c.name} (+8 Thánh sủng).`);
          saveGame(); renderAll(); renderInner(true);
          showToast(`🎁 Đã cấp thêm bổng lộc cho ${c.given}!`, true);
        }));
        document.querySelectorAll('[data-stip-cut]').forEach(b => b.addEventListener('click', () => {
          const c = getChar(b.dataset.stipCut); if (!c) return;
          state.treasury += 15; c.favor = clamp((c.favor || 50) - 8); state.haremTension = clamp((state.haremTension || 30) + 6);
          if (Math.random() < 0.35) c.ill = true;
          addLog(`✂️ Bổng lộc & than sưởi của ${c.name} bị âm thầm cắt xén (+15 Ngân khố${c.ill ? ', khiến nàng nhiễm lạnh đổ bệnh' : ''}).`);
          saveGame(); renderAll(); renderInner(true);
          showToast(`✂️ Đã cắt xén bổng lộc của ${c.given}!`, true);
        }));

        document.querySelectorAll('[data-spy-inv]').forEach(b => b.addEventListener('click', () => {
          const t = getChar(b.dataset.spyInv); if (!t) return;
          const cost = ensureRoyalPets().some(p => p.type === 'parrot' && p.owned) ? 10 : 20;
          if (state.treasury < cost) { showToast(`Không đủ ${cost} Ngân khố!`, true); return; }
          state.treasury -= cost;
          ensureHiddenSecret(t).revealed = true;
          addLog(`🕵️ ${lore.spyAgency} phanh phui bí mật ẩn của ${t.name}: "${t.hiddenSecret.text}"!`);
          saveGame(); renderInner(true);
          showToast(`👁️ Đã phanh phui bí mật của ${t.given || t.name}!`, true);
        }));
        document.querySelectorAll('[data-spy-expose]').forEach(b => b.addEventListener('click', () => {
          const t = getChar(b.dataset.spyExpose); if (!t || !t.hiddenSecret) return;
          t.hiddenSecret.handled = true;
          t.prestige = clamp((t.prestige || 50) - 18); t.favor = clamp((t.favor || 50) - 15);
          state.prestige = clamp((state.prestige || 75) + 6);
          addLog(`📢 Vạch trần bí mật của ${t.name} giữa cung, uy tín đối phương sụt giảm nghiêm trọng (+6 Uy vọng triều đình)!`);
          saveGame(); renderAll(); renderInner(true);
          showToast(`📢 Đã vạch trần ${t.given || t.name}!`, true);
        }));
        document.querySelectorAll('[data-spy-blackmail]').forEach(b => b.addEventListener('click', () => {
          const t = getChar(b.dataset.spyBlackmail); if (!t || !t.hiddenSecret) return;
          t.hiddenSecret.handled = true;
          state.treasury += 65;
          addLog(`🖤 Giữ bí mật của ${t.name} làm con bài uy hiếp, thu về 65 Ngân khố!`);
          saveGame(); renderAll(); renderInner(true);
          showToast('🖤 Đã uy hiếp thành công (+65 Ngân khố)!', true);
        }));

        document.querySelectorAll('[data-bday-honoree]').forEach(b => b.addEventListener('click', () => {
          state.birthdayHonoreeYear = state.year;
          state.birthdayHonoreeId = b.dataset.bdayHonoree;
          saveGame(); renderInner(true);
        }));
        document.querySelectorAll('[data-bday-award]').forEach(b => b.addEventListener('click', () => {
          const c = getChar(b.dataset.bdayAward); if (!c) return;
          state.lastBirthdayYear = state.year;
          c.favor = clamp((c.favor || 50) + 14); c.prestige = clamp((c.prestige || 45) + 10);
          state.prestige = clamp((state.prestige || 75) + 5);
          addLog(`🎂 Đại Tiệc Sinh Thần năm ${state.year}: Trọng thưởng ${c.name} vì lễ vật hợp thánh ý nhất (+14 Thánh sủng, +10 Uy vọng)!`);
          saveGame(); renderAll(); renderInner(true);
          showToast(`🏆 Đã trọng thưởng ${c.given} trong Đại Tiệc Sinh Thần!`, true);
        }));

        document.getElementById('ia-astro-resolve')?.addEventListener('click', () => {
          const ast = ensureAstrologyForYear(); if (!ast || ast.resolved) return;
          if (!ast.good && state.treasury < 30) { showToast('Không đủ 30 Ngân khố để lập đàn tế trời!', true); return; }
          ast.resolved = true;
          if (ast.good) {
            state.prestige = clamp((state.prestige || 75) + 8);
            state.morale = clamp((state.morale || 70) + 6);
            getConsorts(true).forEach(c => { c.favor = clamp((c.favor || 50) + 4); });
            addLog(`🔭 Nghênh đón điềm lành "${ast.title}": +8 Uy vọng, +6 Dân tâm!`);
            showToast('✨ Đã nghênh đón điềm lành!', true);
          } else {
            state.treasury -= 30;
            state.morale = clamp((state.morale || 70) + 6);
            state.prestige = clamp((state.prestige || 75) + 4);
            addLog(`🕯️ Lập đàn tế trời hóa giải dị tượng "${ast.title}" (+6 Dân tâm, +4 Uy vọng).`);
            showToast('🕯️ Đã tế trời hóa giải dị tượng!', true);
          }
          saveGame(); renderAll(); renderInner(true);
        });

        document.getElementById('ia-open-pet-garden')?.addEventListener('click', openPetSanctuaryModal);
        document.querySelectorAll('[data-pet-buy]').forEach(b => b.addEventListener('click', () => {
          const pt = ensureRoyalPets().find(x => x.id === b.dataset.petBuy); if (!pt || pt.owned) return;
          if (state.treasury < pt.cost) { showToast(`Không đủ ${pt.cost} Ngân khố!`, true); return; }
          state.treasury -= pt.cost; pt.owned = true; pt.affection = 25;
          addLog(`🐾 Đón thú cưng cung đình "${pt.name}" về nuôi trong Ngự Uyển Thú Cưng!`);
          saveGame(); renderAll(); renderInner(true);
          showToast(`🐾 Đã đón ${pt.name} vào Ngự Uyển!`, true);
        }));
        document.querySelectorAll('[data-pet-owner-btn]').forEach(b => b.addEventListener('click', () => {
          openRoyalPetOwnerPicker(b.dataset.petOwnerBtn, () => renderInner(true));
        }));
        document.querySelectorAll('[data-pet-rename-btn]').forEach(b => b.addEventListener('click', () => {
          openRoyalPetRenameModal(b.dataset.petRenameBtn, () => renderInner(true));
        }));
        document.querySelectorAll('[data-pet-play]').forEach(b => b.addEventListener('click', () => {
          const pt = ensureRoyalPets().find(x => x.id === b.dataset.petPlay); if (!pt) return;
          pt.affection = Math.min(100, (pt.affection || 20) + 6);
          const owner = pt.ownerId ? getChar(pt.ownerId) : null;
          if (owner) owner.favor = clamp((owner.favor || 50) + 3);
          state.haremTension = clamp((state.haremTension || 30) - 3);
          saveGame(); renderAll(); renderInner(true);
          showToast(`💕 ${pt.name} rất vui vẻ (-3 Sóng ngầm hậu cung)!`, true);
        }));

        document.getElementById('ia-com-collect')?.addEventListener('click', () => {
          const inc = ensureCommerceGuilds().reduce((a, g) => a + (g.level > 0 ? g.level * g.baseIncome : 0), 0);
          if (inc <= 0) return;
          state.treasury += inc; state.lastCommerceCollectYear = state.year;
          addLog(`🏪 Thu lợi nhuận Thương Hội Hoàng Gia năm ${state.year}: +${inc} Ngân khố!`);
          saveGame(); renderAll(); renderInner(true);
          showToast(`💰 Đã thu +${inc} Ngân khố từ Thương Hội!`, true);
        });
        document.querySelectorAll('[data-com-up]').forEach(b => b.addEventListener('click', () => {
          const g = ensureCommerceGuilds().find(x => x.id === b.dataset.comUp); if (!g || g.level >= 5) return;
          const cost = Math.round(g.upgradeCost * (1 + g.level * 0.45));
          if (state.treasury < cost) { showToast(`Không đủ ${cost} Ngân khố!`, true); return; }
          state.treasury -= cost; g.level += 1;
          addLog(`🏪 Nâng cấp ${g.name} lên Cấp ${g.level} (+${g.level * g.baseIncome} bạc/năm)!`);
          saveGame(); renderAll(); renderInner(true);
          showToast(`⬆️ ${g.name} đã lên Cấp ${g.level}!`, true);
        }));

        document.getElementById('ia-let-check')?.addEventListener('click', () => {
          generatePrincessLettersForYear();
          saveGame(); renderInner(true);
        });
        document.querySelectorAll('[data-let-claim]').forEach(b => b.addEventListener('click', () => {
          const l = (state.princessLetters || []).find(x => x.id === b.dataset.letClaim);
          if (!l || l.claimed) return;
          l.claimed = true;
          if (l.reward === 'silver') state.treasury += l.val;
          else if (l.reward === 'morale') state.morale = clamp((state.morale || 70) + l.val);
          else if (l.reward === 'military') state.military = clamp((state.military || 70) + l.val);
          addLog(`✉️ Nhận lễ vật từ thư của Công chúa ${l.princessName} (${l.title})!`);
          saveGame(); renderAll(); renderInner(true);
          showToast(`📬 Đã nhận lễ vật từ Công chúa ${l.princessName}!`, true);
        }));
      }

      renderInner();
    }

// =========================================================
    // 17. HỆ THỐNG KvK 1v1 (THỦ THÀNH CHIẾN THUẬT • CƯỚP 0.5/3 MAX 3 LẦN/NGÀY • ĐỒNG BỘ 2 NGƯỜI CHUẨN)
    // =========================================================
    const KVK_MAP_W = 4200;
    const KVK_MAP_H = 2240;
    const KVK_MAX_TOTAL_TROOPS = 200000;
    const KVK_MAX_PER_SQUAD_CAP = 50000;
    const KVK_MAX_SLOTS = 25;
    const KVK_MAX_DAILY_LOOTS = 3;
    const KVK_SIEGE_TIME_LIMIT = 180; // 3 phút công thành — hết giờ bên Thủ thắng!
    const KVK_PERSIST_KEY = 'htgp_kvk_persistent_v1';

    const KVK_UNIT_TYPES = [
      { key: 'infantry',   icon: '🛡️', name: 'Bộ Binh Thiết Giáp', atk: 12, def: 17, spd: 44, range: 86,  costPer500: 15, counters: 'spearmen',  color: '#FACC15' },
      { key: 'cavalry',    icon: '🐎', name: 'Thiết Kỵ Binh',      atk: 18, def: 11, spd: 62, range: 90,  costPer500: 25, counters: 'infantry',  color: '#EF4444' },
      { key: 'spearmen',   icon: '🔱', name: 'Trường Thương Binh', atk: 15, def: 14, spd: 48, range: 92,  costPer500: 18, counters: 'cavalry',   color: '#3B82F6' },
      { key: 'archers',    icon: '🏹', name: 'Cung Thủ Hoàng Gia', atk: 17, def: 10, spd: 46, range: 320, costPer500: 22, counters: 'infantry',  color: '#22C55E' },
      { key: 'royalGuard', icon: '🐉', name: 'Cấm Vệ Hoàng Gia',   atk: 24, def: 23, spd: 54, range: 95,  costPer500: 45, counters: 'all',       color: '#A855F7' }
    ];

    const KVK_UNIT_FLAG_COLORS = {
      infantry:   '#FACC15', // Bộ: Vàng
      cavalry:    '#EF4444', // Kỵ: Đỏ
      spearmen:   '#3B82F6', // Thương: Xanh dương
      archers:    '#22C55E', // Cung: Xanh lá
      royalGuard: '#A855F7'  // Cấm Vệ: Tím
    };

    const KVK_UNIT_SHORT_LABELS = {
      infantry:   'Bộ',
      cavalry:    'Kỵ',
      spearmen:   'Thương',
      archers:    'Cung',
      royalGuard: 'Cấm'
    };

    const KVK_BRIDGE_META = [
      { idx: 0, id: 'north', name: 'Cầu Bắc',  buffShort: '⚔️+10% Công', buffIcon: '⚔️', y: 550  },
      { idx: 1, id: 'mid',   name: 'Cầu Giữa', buffShort: '💚Hồi 1%/3s', buffIcon: '💚', y: 1120 },
      { idx: 2, id: 'south', name: 'Cầu Nam',  buffShort: '⚡+15% Tốc',  buffIcon: '⚡', y: 1690 }
    ];

    const KVK_GEAR_CATALOG = [
      { id: 'blade_iron',      slot: 'weapon', icon: '⚔️', name: 'Hàn Thiết Đao',       rarity: 'common', atk: 6,  def: 1,  hpPct: 0,  spd: 1,  cost: 40 },
      { id: 'blade_jade',      slot: 'weapon', icon: '🗡️', name: 'Thanh Ngọc Kích',     rarity: 'fine',   atk: 13, def: 3,  hpPct: 4,  spd: 2,  cost: 120 },
      { id: 'blade_dragon',    slot: 'weapon', icon: '🐉', name: 'Yển Nguyệt Long Đao', rarity: 'rare',   atk: 22, def: 6,  hpPct: 8,  spd: 4,  cost: 280 },
      { id: 'blade_sovereign', slot: 'weapon', icon: '🔥', name: 'Thiên Tử Thần Kích',  rarity: 'legend', atk: 34, def: 10, hpPct: 14, spd: 6,  cost: 560 },
      { id: 'armor_leather',   slot: 'armor',  icon: '🦺', name: 'Da Thú Khôi Giáp',    rarity: 'common', atk: 1,  def: 7,  hpPct: 4,  spd: 0,  cost: 45 },
      { id: 'armor_scale',     slot: 'armor',  icon: '🛡️', name: 'Vảy Cá Thiết Giáp',   rarity: 'fine',   atk: 3,  def: 15, hpPct: 10, spd: -1, cost: 135 },
      { id: 'armor_gold',      slot: 'armor',  icon: '⚜️', name: 'Minh Quang Kim Giáp', rarity: 'rare',   atk: 6,  def: 24, hpPct: 16, spd: 0,  cost: 310 },
      { id: 'armor_imperial',  slot: 'armor',  icon: '👑', name: 'Cửu Long Bảo Giáp',   rarity: 'legend', atk: 10, def: 36, hpPct: 24, spd: 2,  cost: 620 },
      { id: 'mount_steppe',    slot: 'mount',  icon: '🐴', name: 'Thảo Nguyên Mã',      rarity: 'common', atk: 2,  def: 2,  hpPct: 2,  spd: 4,  cost: 50 },
      { id: 'mount_shadow',    slot: 'mount',  icon: '🐎', name: 'Hắc Phong Chiến Mã',  rarity: 'fine',   atk: 5,  def: 4,  hpPct: 6,  spd: 8,  cost: 150 },
      { id: 'mount_cloud',     slot: 'mount',  icon: '⚡', name: 'Đạp Tuyết Ô Truy',    rarity: 'rare',   atk: 9,  def: 7,  hpPct: 10, spd: 12, cost: 340 },
      { id: 'mount_qilin',     slot: 'mount',  icon: '🐲', name: 'Hỏa Kỳ Lân Thần Thú', rarity: 'legend', atk: 14, def: 12, hpPct: 16, spd: 16, cost: 680 }
    ];

    const KVK_RARITY_LABELS = {
      common: { text: 'Phổ Thông', cls: 'bg-[#F1ECE2] text-[#6B5844]' },
      fine:   { text: 'Tinh Phẩm', cls: 'bg-[#DCFCE7] text-[#166534]' },
      rare:   { text: 'Cực Phẩm',  cls: 'bg-[#DBEAFE] text-[#1D4ED8]' },
      legend: { text: 'Thần Khí',  cls: 'bg-[#FEF3C7] text-[#B45309]' }
    };

    const KVK_NPC_KINGDOMS = [
      { userKey: 'npc_nam_chieu', displayName: 'Nam Chiếu Tiểu Quốc',   eraLabel: 'Nam Chiếu',  tierLabel: 'Tiểu Quốc',   emperorName: 'Mông Xá Long',     military: 64, treasury: 1300, rewardGold: 1300, castleLv: 2, wallLv: 2, towerLv: 2, vaultLv: 2, totalTroops: 18000 },
      { userKey: 'npc_cao_ly',    displayName: 'Cao Ly Vương Quốc',     eraLabel: 'Cao Ly',     tierLabel: 'Tiểu Quốc',   emperorName: 'Vương Kiến',       military: 68, treasury: 1400, rewardGold: 1400, castleLv: 2, wallLv: 2, towerLv: 3, vaultLv: 2, totalTroops: 24000 },
      { userKey: 'npc_bac_yen',   displayName: 'Bắc Yên Vương Triều',   eraLabel: 'Bắc Yên',    tierLabel: 'Chư Hầu',     emperorName: 'Mộ Dung Thùy',     military: 72, treasury: 1500, rewardGold: 1500, castleLv: 3, wallLv: 3, towerLv: 3, vaultLv: 3, totalTroops: 30000 },
      { userKey: 'npc_tho_phien', displayName: 'Thổ Phiên Vương Triều', eraLabel: 'Thổ Phiên',  tierLabel: 'Chư Hầu',     emperorName: 'Tùng Tán Cán Bố',  military: 75, treasury: 1550, rewardGold: 1550, castleLv: 3, wallLv: 3, towerLv: 4, vaultLv: 3, totalTroops: 36000 },
      { userKey: 'npc_dai_ly',    displayName: 'Đại Lý Vương Quốc',     eraLabel: 'Đại Lý',     tierLabel: 'Chư Hầu',     emperorName: 'Đoàn Tư Bình',     military: 78, treasury: 1600, rewardGold: 1600, castleLv: 3, wallLv: 4, towerLv: 4, vaultLv: 3, totalTroops: 42000 },
      { userKey: 'npc_tay_ha',    displayName: 'Tây Hạ Hoàng Triều',    eraLabel: 'Tây Hạ',     tierLabel: 'Trung Quốc',  emperorName: 'Lý Nguyên Hạo',    military: 81, treasury: 1650, rewardGold: 1650, castleLv: 4, wallLv: 4, towerLv: 4, vaultLv: 4, totalTroops: 50000 },
      { userKey: 'npc_chiem_thanh',displayName: 'Chiêm Thành Cổ Quốc',  eraLabel: 'Chiêm Thành',tierLabel: 'Trung Quốc',  emperorName: 'Chế Bồng Nga',     military: 83, treasury: 1700, rewardGold: 1700, castleLv: 4, wallLv: 5, towerLv: 5, vaultLv: 4, totalTroops: 58000 },
      { userKey: 'npc_phu_nam',   displayName: 'Phù Nam Hải Quốc',      eraLabel: 'Phù Nam',    tierLabel: 'Trung Quốc',  emperorName: 'Phạm Sư Mạn',      military: 85, treasury: 1750, rewardGold: 1750, castleLv: 4, wallLv: 5, towerLv: 5, vaultLv: 4, totalTroops: 66000 },
      { userKey: 'npc_dai_lieu',  displayName: 'Đại Liêu Đế Quốc',      eraLabel: 'Đại Liêu',   tierLabel: 'Cường Quốc',  emperorName: 'Gia Luật A Bảo',   military: 88, treasury: 1850, rewardGold: 1850, castleLv: 5, wallLv: 6, towerLv: 6, vaultLv: 5, totalTroops: 78000 },
      { userKey: 'npc_dot_quyet', displayName: 'Đột Quyết Hãn Quốc',    eraLabel: 'Đột Quyết',  tierLabel: 'Cường Quốc',  emperorName: 'A Sử Na',          military: 90, treasury: 1950, rewardGold: 1950, castleLv: 5, wallLv: 6, towerLv: 6, vaultLv: 5, totalTroops: 90000 },
      { userKey: 'npc_kim_quoc',  displayName: 'Đại Kim Thiết Kỵ',      eraLabel: 'Đại Kim',    tierLabel: 'Cường Quốc',  emperorName: 'Hoàn Nhan A Cốt',  military: 93, treasury: 2050, rewardGold: 2050, castleLv: 6, wallLv: 7, towerLv: 7, vaultLv: 6, totalTroops: 105000 },
      { userKey: 'npc_mong_co',   displayName: 'Mông Cổ Hãn Quốc',      eraLabel: 'Mông Cổ',    tierLabel: 'Đại Đế Quốc', emperorName: 'Thiết Mộc Chân',   military: 96, treasury: 2150, rewardGold: 2150, castleLv: 6, wallLv: 8, towerLv: 8, vaultLv: 6, totalTroops: 120000 },
      { userKey: 'npc_hau_kim',   displayName: 'Hậu Kim Bát Kỳ',        eraLabel: 'Hậu Kim',    tierLabel: 'Đại Đế Quốc', emperorName: 'Nỗ Nhĩ Cáp Xích',  military: 98, treasury: 2250, rewardGold: 2250, castleLv: 7, wallLv: 8, towerLv: 8, vaultLv: 7, totalTroops: 135000 },
      { userKey: 'npc_thien_truc',displayName: 'Thiên Trúc Đế Quốc',    eraLabel: 'Thiên Trúc', tierLabel: 'Bá Chủ',      emperorName: 'A Dục Vương',      military: 100,treasury: 2400, rewardGold: 2400, castleLv: 7, wallLv: 9, towerLv: 9, vaultLv: 7, totalTroops: 150000 }
    ];

    let kvkHubTab = 'war';
    let kvkSelectedGeneralIds = [];
    let kvkSquadUnitTypeMap = {};
    let kvkSelectedOppKey = '';
    let kvkBattle = null;
    let kvkRafId = null;
    let kvkLastFrameTs = 0;
    let kvkHospitalTimer = null;
    let kvkGearShopCollapsed = false;
    let kvkGearRowExpanded = {};

    let myKvkInvitesRef = null;
    let myKvkSosRef = null;
    let myKvkResultRef = null;
    let activeKvkBattleRef = null;
    let activeKvkReinfRef = null;
    let activeKvkStateRef = null;
    let kvkSeenSosIds = new Set();
    let kvkSeenInviteIds = new Set();
    let kvkSeenResultIds = new Set();

    function kvkMulberry32(seed) {
      let a = seed >>> 0;
      return function() {
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    function getKvkTodayKey() {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }

    function ensureKvkDailyLoot(k) {
      if (!k) return 0;
      const today = getKvkTodayKey();
      if (k.dailyLootDate !== today) {
        k.dailyLootDate = today;
        k.dailyLootCount = 0;
      }
      k.dailyLootCount = Math.max(0, Math.floor(Number(k.dailyLootCount) || 0));
      return k.dailyLootCount;
    }

    function getKvkRemainingDailyLoots(k = null) {
      const kv = k || ensureKvkState();
      if (!kv) return 0;
      return Math.max(0, KVK_MAX_DAILY_LOOTS - ensureKvkDailyLoot(kv));
    }

    function isKvkBattleOpen() {
      const ov = document.getElementById('kvk-battle-overlay');
      return Boolean(kvkBattle || (ov && ov.classList.contains('open')));
    }

    function stopKvkHospitalCountdown() {
      if (kvkHospitalTimer) { clearInterval(kvkHospitalTimer); kvkHospitalTimer = null; }
    }

    function getKvkSquadTroopCapByCastle(castleLv = 1) {
      const lv = Math.max(1, Math.min(10, Math.floor(Number(castleLv) || 1)));
      return Math.min(KVK_MAX_PER_SQUAD_CAP, lv * 5000);
    }

    function getKvkWallDamageReduction(wallLv = 1) {
      const lv = Math.max(1, Math.min(10, Math.floor(Number(wallLv) || 1)));
      return Math.min(0.60, 0.14 + (lv - 1) * 0.05);
    }

    function getKvkTowerStats(castleLv = 1, towerLv = 1) {
      const clv = Math.max(1, Math.min(10, Math.floor(Number(castleLv) || 1)));
      const tlv = Math.max(1, Math.min(10, Math.floor(Number(towerLv) || 1)));
      const multiShot = tlv >= 9 ? 4 : (tlv >= 6 ? 3 : (tlv >= 3 ? 2 : 1));
      const range = 380 + tlv * 22;
      const dmg = 62 + clv * 18 + tlv * 28;
      const cd = Math.max(0.75, 1.32 - tlv * 0.05);
      return { multiShot, range, dmg, cd };
    }

    function getKvkVaultProtection(vaultLv = 1) {
      const vlv = Math.max(1, Math.min(10, Math.floor(Number(vaultLv) || 1)));
      const floorGold = 220 + vlv * 65; // Mức ngân khố tối thiểu không bao giờ bị cướp mất
      const lootReduction = Math.min(0.45, (vlv - 1) * 0.05); // Giảm tới 45% lượng tiền mất
      const breakChance = Math.max(0.32, 0.85 - vlv * 0.055); // Xác suất bên công phá được Mật Khố
      const jackpotChance = vlv <= 2 ? 0.012 : Math.max(0.001, 0.010 - vlv * 0.001); // 2/3 cực cực thấp (0.1% - 1.2%)
      return { floorGold, lootReduction, breakChance, jackpotChance };
    }

    function getKvkPeaceShieldRemainingMs(tsUntil) {
      return Math.max(0, (Number(tsUntil) || 0) - Date.now());
    }

    function formatKvkShortDuration(ms) {
      const sec = Math.max(0, Math.ceil(ms / 1000));
      const m = Math.floor(sec / 60), s = sec % 60;
      if (m >= 60) return `${Math.floor(m / 60)}g ${m % 60}p`;
      return `${m}p ${String(s).padStart(2, '0')}s`;
    }

    function persistKvkBackup(k) {
      if (!k) return;
      try {
        localStorage.setItem(KVK_PERSIST_KEY, JSON.stringify({
          troops: k.troops, barracksLv: k.barracksLv, castleLv: k.castleLv,
          wallLv: k.wallLv || 1, towerLv: k.towerLv || 1, vaultLv: k.vaultLv || 1,
          garrisonMode: k.garrisonMode || 'hold',
          peaceShieldUntil: k.peaceShieldUntil || 0,
          dailyLootDate: k.dailyLootDate || getKvkTodayKey(),
          dailyLootCount: k.dailyLootCount || 0,
          defenseLogs: Array.isArray(k.defenseLogs) ? k.defenseLogs.slice(0, 20) : [],
          gearInventory: Array.isArray(k.gearInventory) ? k.gearInventory : [],
          squadGear: (k.squadGear && typeof k.squadGear === 'object') ? k.squadGear : {},
          deadTotals: (k.deadTotals && typeof k.deadTotals === 'object') ? k.deadTotals : {},
          deadRecords: Array.isArray(k.deadRecords) ? k.deadRecords.slice(0, 50) : [],
          vassalOf: k.vassalOf || null,
          vassals: Array.isArray(k.vassals) ? k.vassals.slice(0, 30) : [],
          lastIndependenceAt: k.lastIndependenceAt || 0,
          freedFromKey: k.freedFromKey || '',
          wins: k.wins || 0, losses: k.losses || 0,
          plunderedOpps: k.plunderedOpps || {},
          selectedGeneralIds: Array.isArray(k.selectedGeneralIds) ? k.selectedGeneralIds.slice(0, KVK_MAX_SLOTS) : [],
          squadUnitTypeMap: (k.squadUnitTypeMap && typeof k.squadUnitTypeMap === 'object') ? Object.assign({}, k.squadUnitTypeMap) : {}
        }));
      } catch (e) {
        try {
          Object.keys(localStorage).forEach(sk => {
            if (sk.startsWith('hoang_trieu_gia_pha_') && sk.endsWith('_bak')) localStorage.removeItem(sk);
          });
          localStorage.setItem(KVK_PERSIST_KEY, JSON.stringify({
            troops: k.troops, barracksLv: k.barracksLv, castleLv: k.castleLv,
            wallLv: k.wallLv || 1, towerLv: k.towerLv || 1, vaultLv: k.vaultLv || 1,
            garrisonMode: k.garrisonMode || 'hold',
            peaceShieldUntil: k.peaceShieldUntil || 0,
            dailyLootDate: k.dailyLootDate || getKvkTodayKey(),
            dailyLootCount: k.dailyLootCount || 0,
            defenseLogs: Array.isArray(k.defenseLogs) ? k.defenseLogs.slice(0, 10) : [],
            gearInventory: Array.isArray(k.gearInventory) ? k.gearInventory : [],
            squadGear: (k.squadGear && typeof k.squadGear === 'object') ? k.squadGear : {},
            deadTotals: (k.deadTotals && typeof k.deadTotals === 'object') ? k.deadTotals : {},
            deadRecords: Array.isArray(k.deadRecords) ? k.deadRecords.slice(0, 15) : [],
            vassalOf: k.vassalOf || null,
            vassals: Array.isArray(k.vassals) ? k.vassals.slice(0, 20) : [],
            lastIndependenceAt: k.lastIndependenceAt || 0,
            freedFromKey: k.freedFromKey || '',
            wins: k.wins || 0, losses: k.losses || 0,
            plunderedOpps: k.plunderedOpps || {},
            selectedGeneralIds: Array.isArray(k.selectedGeneralIds) ? k.selectedGeneralIds.slice(0, KVK_MAX_SLOTS) : [],
            squadUnitTypeMap: (k.squadUnitTypeMap && typeof k.squadUnitTypeMap === 'object') ? Object.assign({}, k.squadUnitTypeMap) : {}
          }));
        } catch (e2) {}
      }
    }

    function loadKvkBackup() {
      try {
        const raw = localStorage.getItem(KVK_PERSIST_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (e) { return null; }
    }

    function ensureKvkState() {
      if (!state) return null;
      if (!state.kvk || typeof state.kvk !== 'object') {
        const bak = loadKvkBackup();
        const mil = clamp(state.military || 70);
        state.kvk = {
          troops: (bak && bak.troops) ? Object.assign({}, bak.troops) : {
            infantry: 1200 + Math.round(mil * 8),
            cavalry: 650 + Math.round(mil * 4),
            spearmen: 800 + Math.round(mil * 5),
            archers: 700 + Math.round(mil * 5),
            royalGuard: 300 + Math.round(mil * 3)
          },
          barracksLv: (bak && bak.barracksLv) || 1,
          castleLv: (bak && bak.castleLv) || 1,
          wallLv: (bak && bak.wallLv) || 1,
          towerLv: (bak && bak.towerLv) || 1,
          vaultLv: (bak && bak.vaultLv) || 1,
          garrisonMode: (bak && bak.garrisonMode) || 'hold',
          peaceShieldUntil: (bak && bak.peaceShieldUntil) || 0,
          dailyLootDate: (bak && bak.dailyLootDate) || getKvkTodayKey(),
          dailyLootCount: (bak && bak.dailyLootCount) || 0,
          defenseLogs: (bak && Array.isArray(bak.defenseLogs)) ? bak.defenseLogs.slice() : [],
          vassalOf: (bak && bak.vassalOf) ? Object.assign({}, bak.vassalOf) : null, vassals: (bak && Array.isArray(bak.vassals)) ? bak.vassals.slice() : [],
          lastIndependenceAt: (bak && Number(bak.lastIndependenceAt)) || 0,
          freedFromKey: (bak && bak.freedFromKey) || '',
          wins: (bak && bak.wins) || 0,
          losses: (bak && bak.losses) || 0,
          history: [],
          gearInventory: (bak && Array.isArray(bak.gearInventory)) ? bak.gearInventory.slice() : ['blade_iron', 'armor_leather', 'mount_steppe'],
          squadGear: (bak && bak.squadGear) ? Object.assign({}, bak.squadGear) : {},
          woundedPool: [],
          deadTotals: (bak && bak.deadTotals) ? Object.assign({}, bak.deadTotals) : { infantry: 0, cavalry: 0, spearmen: 0, archers: 0, royalGuard: 0 },
          deadRecords: (bak && Array.isArray(bak.deadRecords)) ? bak.deadRecords.slice() : [],
          plunderedOpps: (bak && bak.plunderedOpps) ? Object.assign({}, bak.plunderedOpps) : {},
          selectedGeneralIds: (bak && Array.isArray(bak.selectedGeneralIds)) ? bak.selectedGeneralIds.slice(0, KVK_MAX_SLOTS) : [],
          squadUnitTypeMap: (bak && bak.squadUnitTypeMap && typeof bak.squadUnitTypeMap === 'object') ? Object.assign({}, bak.squadUnitTypeMap) : {}
        };
      }
      const k = state.kvk;
      if (!k.troops || typeof k.troops !== 'object') k.troops = { infantry: 1200, cavalry: 650, spearmen: 800, archers: 700, royalGuard: 300 };
      if (k.troops.archers == null) k.troops.archers = 700;
      KVK_UNIT_TYPES.forEach(u => { k.troops[u.key] = Math.max(0, Math.min(KVK_MAX_TOTAL_TROOPS, Math.floor(Number(k.troops[u.key]) || 0))); });
      if (!Array.isArray(k.vassals)) k.vassals = [];
      if (typeof k.lastIndependenceAt !== 'number') k.lastIndependenceAt = 0;
      if (typeof k.freedFromKey !== 'string') k.freedFromKey = '';
      if (!k.vassalOf && !k.lastIndependenceAt && Array.isArray(k.history) && k.history.some(h => /Độc Lập|giành lại độc lập|khởi nghĩa đại thắng/i.test(String(h || '')))) {
        k.lastIndependenceAt = Date.now();
      }
      if (!Array.isArray(k.history)) k.history = [];
      if (!Array.isArray(k.defenseLogs)) k.defenseLogs = [];
      if (!Array.isArray(k.gearInventory)) k.gearInventory = ['blade_iron', 'armor_leather', 'mount_steppe'];
      if (!k.squadGear || typeof k.squadGear !== 'object') k.squadGear = {};
      if (!Array.isArray(k.woundedPool)) k.woundedPool = [];
      if (!k.deadTotals || typeof k.deadTotals !== 'object') k.deadTotals = { infantry: 0, cavalry: 0, spearmen: 0, archers: 0, royalGuard: 0 };
      KVK_UNIT_TYPES.forEach(u => { k.deadTotals[u.key] = Math.max(0, Math.floor(Number(k.deadTotals[u.key]) || 0)); });
      if (!Array.isArray(k.deadRecords)) k.deadRecords = [];
      if (!k.plunderedOpps || typeof k.plunderedOpps !== 'object') k.plunderedOpps = {};
      k.barracksLv = Math.max(1, Math.min(10, Math.floor(Number(k.barracksLv) || 1)));
      k.castleLv = Math.max(1, Math.min(10, Math.floor(Number(k.castleLv) || 1)));
      k.wallLv = Math.max(1, Math.min(10, Math.floor(Number(k.wallLv) || 1)));
      k.towerLv = Math.max(1, Math.min(10, Math.floor(Number(k.towerLv) || 1)));
      k.vaultLv = Math.max(1, Math.min(10, Math.floor(Number(k.vaultLv) || 1)));
      if (k.garrisonMode !== 'hold' && k.garrisonMode !== 'counter') k.garrisonMode = 'hold';
      k.peaceShieldUntil = Math.max(0, Number(k.peaceShieldUntil) || 0);
      if (Array.isArray(k.selectedGeneralIds) && k.selectedGeneralIds.length && !kvkSelectedGeneralIds.length) {
        kvkSelectedGeneralIds = k.selectedGeneralIds.slice(0, KVK_MAX_SLOTS);
      }
      if (k.squadUnitTypeMap && typeof k.squadUnitTypeMap === 'object' && !Object.keys(kvkSquadUnitTypeMap).length) {
        kvkSquadUnitTypeMap = Object.assign({}, k.squadUnitTypeMap);
      }
      ensureKvkDailyLoot(k);
      persistKvkBackup(k);
      return k;
    }

    function getKvkTotalTroops(troopsObj = null) {
      const t = troopsObj || (ensureKvkState() ? state.kvk.troops : {});
      return KVK_UNIT_TYPES.reduce((s, u) => s + Math.max(0, Math.floor(Number(t[u.key]) || 0)), 0);
    }

    function getKvkTotalWounded(k = null) {
      const kv = k || ensureKvkState();
      if (!kv || !Array.isArray(kv.woundedPool)) return 0;
      return kv.woundedPool.reduce((s, batch) => s + (batch && batch.troops ? KVK_UNIT_TYPES.reduce((a, u) => a + Math.max(0, Math.floor(Number(batch.troops[u.key]) || 0)), 0) : 0), 0);
    }

    function getKvkTotalDead(k = null) {
      const kv = k || ensureKvkState();
      if (!kv || !kv.deadTotals) return 0;
      return KVK_UNIT_TYPES.reduce((s, u) => s + Math.max(0, Math.floor(Number(kv.deadTotals[u.key]) || 0)), 0);
    }

    function getKvkMilitaryMultiplier(milValue = null) {
      const m = clamp(milValue != null ? milValue : ((state && state.military) || 70));
      return 0.72 + (m / 100) * 0.68;
    }

    function getKvkMaxTroopCap() {
      const k = ensureKvkState();
      const castleLv = k ? k.castleLv : 1;
      const barracksLv = k ? k.barracksLv : 1;
      const mil = clamp((state && state.military) || 70);
      return Math.min(KVK_MAX_TOTAL_TROOPS, Math.round(12000 + (castleLv - 1) * 18500 + (barracksLv - 1) * 5500 + mil * 80));
    }

    function getKvkCastleMaxHp(castleLv = 1, military = 70, wallLv = 1) {
      const clv = Math.max(1, Math.min(10, Number(castleLv) || 1));
      const wlv = Math.max(1, Math.min(10, Number(wallLv) || 1));
      return Math.round((6800 + (clv - 1) * 2400 + (wlv - 1) * 2600) * (0.85 + (clamp(military) / 100) * 0.45));
    }

    function getGearById(id) { return KVK_GEAR_CATALOG.find(g => g.id === id) || null; }

    function getSquadGearBonus(genId) {
      const k = ensureKvkState();
      const eq = (k && k.squadGear && k.squadGear[genId]) || {};
      let atk = 0, def = 0, hpPct = 0, spd = 0;
      const items = [];
      ['weapon', 'armor', 'mount'].forEach(slot => {
        const it = getGearById(eq[slot]);
        if (it) { atk += it.atk || 0; def += it.def || 0; hpPct += it.hpPct || 0; spd += it.spd || 0; items.push(it); }
      });
      return { atk, def, hpPct, spd, items, eq };
    }

    function getEligibleKvkGenerals() {
      if (!state || !Array.isArray(state.characters)) return [];
      const livingConsorts = getConsorts(true);
      const consortFatherMap = {};
      livingConsorts.forEach(c => { ensureConsortFamily(c); if (c.fatherId) consortFatherMap[c.fatherId] = c; });
      const list = [];
      const seen = new Set();
      const pushGen = (c, categoryLabel, atkBase, defBase, skillName, skillDesc) => {
        if (!c || !c.alive || seen.has(c.id)) return;
        seen.add(c.id);
        const pwr = clamp(c.power ?? 65), pre = clamp(c.prestige ?? 60);
        list.push({
          id: c.id, char: c, name: c.name, given: c.given || c.name,
          rank: c.isCrownPrince ? 'Hoàng Thái Tử' : (c.peerageTitle || c.rank || categoryLabel),
          category: categoryLabel, atk: Math.round(atkBase + pwr * 0.45 + pre * 0.25), def: Math.round(defBase + pre * 0.42 + pwr * 0.22),
          skillName, skillDesc
        });
      };
      state.characters.filter(c => c.alive && c.role === 'prince' && (c.age || 0) >= 14).forEach(p => pushGen(p, p.isCrownPrince ? '👑 Hoàng Thái Tử' : '🤴 Hoàng Tử', p.isCrownPrince ? 58 : 48, p.isCrownPrince ? 54 : 44, p.isCrownPrince ? 'Long Uy Đông Cung' : 'Hoàng Tộc Xung Phong', 'Đột kích mạnh.'));
      state.characters.filter(c => c.alive && c.role === 'prince_regent').forEach(b => pushGen(b, '👑 Vương Gia', 56, 52, 'Thiết Kỵ Vương Phủ', 'Càn quét.'));
      state.characters.filter(c => c.alive && c.role === 'minister').forEach(m => pushGen(m, m.ministerSide === 'military' ? '⚔️ Võ Tướng' : '📜 Văn Thần', m.ministerSide === 'military' ? 60 : 38, m.ministerSide === 'military' ? 50 : 48, m.ministerSide === 'military' ? 'Phá Trận Thiên Quân' : 'Kỳ Mưu Khích Tướng', 'Xung phong.'));
      Object.keys(consortFatherMap).forEach(fid => { const f = getChar(fid); const d = consortFatherMap[fid]; if (f && f.alive) pushGen(f, `🏛️ Cha ${d.rank} ${d.given}`, 46, 48, 'Ngoại Thích Hộ Giá', 'Cố thủ.'); });
      state.characters.filter(c => c.alive && c.role === 'princess_husband').forEach(ph => pushGen(ph, '🎖️ Phò Mã', 48, 45, 'Phò Mã Trấn Ải', 'Hộ giá.'));
      for (let i = list.length; i < KVK_MAX_SLOTS; i++) {
        list.push({ id: `kvk_cmd_slot_${i}`, char: getEmperor(), name: `Thống Lĩnh Đạo ${i + 1}`, given: `Đạo ${i + 1}`, rank: 'Tướng Quân', category: '⚔️ Cấm Quân', atk: 46 + i * 2, def: 44 + i * 2, skillName: 'Cấm Quân Xung Kích', skillDesc: 'Đột phá.' });
      }
      return list.sort((a, b) => (b.atk + b.def) - (a.atk + a.def));
    }

    function getMyKvkCloudSnapshot() {
      if (!state) return null;
      const k = ensureKvkState();
      return {
        military: clamp(state.military || 70), treasury: Math.max(0, Math.floor(Number(state.treasury) || 0)),
        troops: Object.assign({}, k.troops), totalTroops: getKvkTotalTroops(k.troops), totalDead: getKvkTotalDead(k),
        castleLv: k.castleLv, barracksLv: k.barracksLv,
        wallLv: k.wallLv || 1, towerLv: k.towerLv || 1, vaultLv: k.vaultLv || 1,
        garrisonMode: k.garrisonMode || 'hold',
        peaceShieldUntil: k.peaceShieldUntil || 0,
        wins: k.wins || 0, losses: k.losses || 0,
        meritPoints: Math.max(0, Math.floor(Number(k.meritPoints) || 0)),
        totalKills: Math.max(0, Math.floor(Number(k.totalKills) || 0)),
        vassalOfName: k.vassalOf ? k.vassalOf.name : '',
        vassalOfKey: k.vassalOf ? (k.vassalOf.key || '') : '',
        lastIndependenceAt: k.lastIndependenceAt || 0,
        freedFromKey: k.freedFromKey || '',
        generals: (() => {
          const allG = getEligibleKvkGenerals();
          let picked = (Array.isArray(kvkSelectedGeneralIds) && kvkSelectedGeneralIds.length)
            ? allG.filter(g => kvkSelectedGeneralIds.includes(g.id))
            : allG.slice(0, KVK_MAX_SLOTS);
          if (!picked.length) picked = allG.slice(0, KVK_MAX_SLOTS);
          return picked.slice(0, KVK_MAX_SLOTS).map((g, gi) => {
            const gb = getSquadGearBonus(g.id);
            return {
              id: g.id, name: g.given, rank: g.rank, category: g.category,
              atk: g.atk, def: g.def, skillName: g.skillName,
              unitKey: (kvkSquadUnitTypeMap && kvkSquadUnitTypeMap[g.id]) || KVK_UNIT_TYPES[gi % KVK_UNIT_TYPES.length].key,
              gearBonus: { atk: gb.atk || 0, def: gb.def || 0, hpPct: gb.hpPct || 0, spd: gb.spd || 0 }
            };
          });
        })(),
        updatedAt: Date.now()
      };
    }

    function buildOpponentKvkProfile(oppKey) {
      const npc = KVK_NPC_KINGDOMS.find(x => x.userKey === oppKey);
      if (npc) {
        const tt = npc.totalTroops;
        const lv = npc.castleLv || 2;
        return {
          userKey: npc.userKey, isNpc: true, online: false, displayName: npc.displayName, eraLabel: npc.eraLabel, tierLabel: npc.tierLabel || 'Lân Bang', emperorName: npc.emperorName,
          military: npc.military, treasury: npc.treasury, rewardGold: npc.rewardGold || npc.treasury, castleLv: lv,
          wallLv: npc.wallLv || 2, towerLv: npc.towerLv || 2, vaultLv: npc.vaultLv || 2,
          garrisonMode: 'sally', peaceShieldUntil: 0, totalTroops: tt,
          troops: { infantry: Math.round(tt * 0.28), cavalry: Math.round(tt * 0.22), spearmen: Math.round(tt * 0.20), archers: Math.round(tt * 0.18), royalGuard: Math.round(tt * 0.12) },
          generals: [
            { name: npc.emperorName,        rank: 'Thống Soái',  unitKey: 'royalGuard', atk: 66 + lv * 6, def: 62 + lv * 5, skillName: 'Bá Vương Trảm' },
            { name: 'Đại Tướng Tiên Phong', rank: 'Võ Tướng',    unitKey: 'cavalry',    atk: 60 + lv * 5, def: 54 + lv * 4, skillName: 'Thiết Kỵ Phá Trận' },
            { name: 'Thần Tiễn Tướng Quân', rank: 'Cung Tướng',  unitKey: 'archers',    atk: 58 + lv * 5, def: 50 + lv * 4, skillName: 'Vạn Tiễn Tề Phát' },
            { name: 'Trấn Quốc Đại Tướng',  rank: 'Trấn Tướng',  unitKey: 'infantry',   atk: 57 + lv * 4, def: 58 + lv * 5, skillName: 'Kim Cang Hộ Trận' },
            { name: 'Tả Dực Thương Tướng',  rank: 'Thương Tướng',unitKey: 'spearmen',   atk: 56 + lv * 4, def: 54 + lv * 4, skillName: 'Long Thương Đột Kích' },
            { name: 'Hữu Dực Kỵ Đô Úy',     rank: 'Kỵ Tướng',    unitKey: 'cavalry',    atk: 58 + lv * 4, def: 52 + lv * 4, skillName: 'Hỏa Phượng Cuồng Phong' }
          ]
        };
      }
      const p = (allProfilesMap && allProfilesMap[oppKey]) || (cloudProfilesCache && cloudProfilesCache[oppKey]) || null;
      if (!p) return null;
      const snap = (p.kvkSnapshot && typeof p.kvkSnapshot === 'object') ? p.kvkSnapshot : null;
      const mil = clamp(snap ? snap.military : (55 + Math.min(40, (p.level || 1) * 2)));
      const castleLv = Math.max(1, Math.min(10, Number(snap && snap.castleLv) || Math.min(5, Math.max(1, Math.floor((p.dynastyGen || 1))))));
      const wallLv = Math.max(1, Math.min(10, Number(snap && snap.wallLv) || 1));
      const towerLv = Math.max(1, Math.min(10, Number(snap && snap.towerLv) || 1));
      const vaultLv = Math.max(1, Math.min(10, Number(snap && snap.vaultLv) || 1));
      const garrisonMode = (snap && snap.garrisonMode === 'counter') ? 'counter' : 'hold';
      const peaceShieldUntil = Math.max(0, Number(snap && snap.peaceShieldUntil) || 0);
      const troops = (snap && snap.troops && getKvkTotalTroops(snap.troops) > 0) ? Object.assign({}, snap.troops) : { infantry: 1200 + castleLv * 500, cavalry: 800 + castleLv * 350, spearmen: 850 + castleLv * 400, archers: 750 + castleLv * 350, royalGuard: 400 + castleLv * 250 };
      const gens = (snap && Array.isArray(snap.generals) && snap.generals.length) ? snap.generals : [
        { name: p.emperorName || p.displayName || 'Địch Tướng', rank: 'Thống Soái', atk: 64 + castleLv * 4, def: 60 + castleLv * 4, skillName: 'Thiên Tử Xuất Chinh' },
        { name: 'Trấn Quốc Đại Tướng', rank: 'Đại Tướng Quân', atk: 58 + castleLv * 3, def: 54 + castleLv * 3, skillName: 'Phá Trận Trảm' },
        { name: 'Thần Tiễn Tướng', rank: 'Cung Tướng', atk: 54 + castleLv * 3, def: 50 + castleLv * 3, skillName: 'Vạn Tiễn Tề Phát' }
      ];
      return { userKey: oppKey, isNpc: false, online: Boolean(onlineUserKeys && onlineUserKeys.has(oppKey)), displayName: p.displayName || 'Hoàng Triều', eraLabel: p.eraLabel || 'Đại Thanh', emperorName: p.emperorName || p.displayName || 'Hoàng Đế', avatar: p.avatar || null, military: mil, treasury: Math.max(240, Math.floor(Number(snap && snap.treasury) || (480 + castleLv * 220))), castleLv, wallLv, towerLv, vaultLv, garrisonMode, peaceShieldUntil, vassalOfName: (snap && snap.vassalOfName) || '', vassalOfKey: (snap && snap.vassalOfKey) || '', totalTroops: getKvkTotalTroops(troops), troops, generals: gens };
    }

    function syncFreedVassalsFromCloud(k = null) {
      const kv = k || ensureKvkState();
      if (!kv || !Array.isArray(kv.vassals) || !kv.vassals.length) return 0;
      const myKey = (cloudAccount && cloudAccount.userKey) || '';
      const beforeLen = kv.vassals.length;
      const freedNames = [];
      kv.vassals = kv.vassals.filter(v => {
        if (!v || !v.key) return false;
        if (String(v.key).startsWith('npc_')) return true;
        const p = (allProfilesMap && allProfilesMap[v.key]) || (cloudProfilesCache && cloudProfilesCache[v.key]) || null;
        const snap = (p && p.kvkSnapshot && typeof p.kvkSnapshot === 'object') ? p.kvkSnapshot : null;
        if (!snap) return true;
        const snapUpd = Number(snap.updatedAt) || 0;
        const sinceTs = Number(v.sinceTs) || 0;
        const snapIndep = Number(snap.lastIndependenceAt) || 0;
        const snapVassalKey = String(snap.vassalOfKey || '');
        const snapVassalName = String(snap.vassalOfName || '');
        // 1) Đã chuyển sang làm Chư Hầu của nước khác
        if (snapVassalKey && myKey && snapVassalKey !== myKey) {
          freedNames.push(v.name || p.displayName || 'Chư hầu');
          return false;
        }
        // 2) Đã giành lại độc lập (ghi nhận rõ ràng hoặc đã online cập nhật snapshot độc lập sau khi bị thu phục)
        const explicitlyFreed = !snapVassalName && (
          (myKey && snap.freedFromKey === myKey) ||
          (snapIndep > 0 && (!sinceTs || snapIndep >= sinceTs)) ||
          (sinceTs > 0 && snapUpd > sinceTs + 45000) ||
          (!sinceTs && snapUpd > 0)
        );
        if (explicitlyFreed) {
          freedNames.push(v.name || p.displayName || 'Chư hầu');
          return false;
        }
        return true;
      });
      const removed = beforeLen - kv.vassals.length;
      if (removed > 0) {
        freedNames.forEach(nm => {
          kv.defenseLogs.unshift(`Năm ${(state && state.year) || 1}: 🗽 ${nm} đã giành lại độc lập tự chủ — xóa khỏi danh sách Chư Hầu.`);
        });
        persistKvkBackup(kv);
        saveGame();
      }
      return removed;
    }

    function recordKvkDeadSoldiers(troopsLostObj, oppName = 'Chiến trường', reason = 'Không cứu chữa kịp thời') {
      const k = ensureKvkState();
      let sum = 0;
      const snap = {};
      KVK_UNIT_TYPES.forEach(u => { const n = Math.max(0, Math.floor(Number(troopsLostObj && troopsLostObj[u.key]) || 0)); k.deadTotals[u.key] = (k.deadTotals[u.key] || 0) + n; snap[u.key] = n; sum += n; });
      if (sum > 0) {
        k.deadRecords.unshift({ id: uid('dead'), year: (state && state.year) || 1, oppName, reason, total: sum, troops: snap, ts: Date.now() });
        if (k.deadRecords.length > 40) k.deadRecords.length = 40;
        persistKvkBackup(k);
      }
      return sum;
    }

    function processKvkWoundedExpiry(silent = false) {
      if (!state || !state.kvk || !Array.isArray(state.kvk.woundedPool) || !state.kvk.woundedPool.length) return 0;
      const myOwnerKey = (cloudAccount && cloudAccount.userKey) || 'local_player';
      state.kvk.woundedPool = state.kvk.woundedPool.filter(b => b && (!b.ownerKey || b.ownerKey === myOwnerKey));
      if (!state.kvk.woundedPool.length) return 0;
      const now = Date.now(), kept = [];
      let expiredTotal = 0;
      const expiredByUnit = { infantry: 0, cavalry: 0, spearmen: 0, archers: 0, royalGuard: 0 };
      state.kvk.woundedPool.forEach(batch => {
        if (!batch || !batch.troops) return;
        if (now >= (Number(batch.expiresAt) || 0)) {
          KVK_UNIT_TYPES.forEach(u => { const n = Math.max(0, Math.floor(Number(batch.troops[u.key]) || 0)); expiredByUnit[u.key] += n; expiredTotal += n; });
        } else kept.push(batch);
      });
      state.kvk.woundedPool = kept;
      if (expiredTotal > 0) {
        recordKvkDeadSoldiers(expiredByUnit, 'Quân Y Hết Hạn', 'Quá hạn 24 giờ không cứu chữa — lính tử trận mất hẳn');
        addLog(`💀 ${expiredTotal.toLocaleString('vi-VN')} thương binh quá hạn không được cứu chữa đã tử trận vĩnh viễn!`);
        if (!silent) showToast(`💀 ${expiredTotal.toLocaleString('vi-VN')} thương binh quá hạn đã chết hẳn!`, true);
        saveGame();
      }
      return expiredTotal;
    }

    function getBatchTroopCount(batch) {
      if (!batch || !batch.troops) return 0;
      return KVK_UNIT_TYPES.reduce((s, u) => s + Math.max(0, Math.floor(Number(batch.troops[u.key]) || 0)), 0);
    }

    function getHealCostForBatch(batch) {
      if (!batch || !batch.troops) return 15;
      let cost = 0;
      KVK_UNIT_TYPES.forEach(u => { cost += Math.round((Math.max(0, Math.floor(Number(batch.troops[u.key]) || 0)) / 500) * Math.max(6, Math.round(u.costPer500 * 0.45))); });
      return Math.max(15, cost);
    }

    function healAllWoundedBatches(source = 'auto') {
      const k = ensureKvkState();
      processKvkWoundedExpiry(true);
      const totalW = getKvkTotalWounded(k);
      if (totalW <= 0) return { ok: false, msg: 'Không có thương binh nào cần cứu chữa!' };
      let totalCost = 0;
      k.woundedPool.forEach(b => { totalCost += getHealCostForBatch(b); });
      totalCost = Math.max(15, totalCost);
      const sp = spendSharedTreasury(totalCost, source);
      if (!sp.ok) return { ok: false, msg: 'Chưa đủ ngân khố để cứu chữa!' };
      const cap = getKvkMaxTroopCap();
      let curTot = getKvkTotalTroops(k.troops), healed = 0;
      const ov = { infantry: 0, cavalry: 0, spearmen: 0, archers: 0, royalGuard: 0 };
      k.woundedPool.forEach(batch => {
        KVK_UNIT_TYPES.forEach(u => {
          const n = Math.max(0, Math.floor(Number(batch.troops[u.key]) || 0));
          const put = Math.min(n, Math.max(0, cap - curTot));
          k.troops[u.key] = (k.troops[u.key] || 0) + put;
          curTot += put; healed += put;
          if (n - put > 0) ov[u.key] += (n - put);
        });
      });
      k.woundedPool = [];
      recordKvkDeadSoldiers(ov, 'Quân Y Quá Tải', 'Vượt sức chứa Cung Thành');
      persistKvkBackup(k);
      return { ok: true, healed, totalCost };
    }

    function dismissAllWoundedToDead() {
      const k = ensureKvkState();
      const agg = { infantry: 0, cavalry: 0, spearmen: 0, archers: 0, royalGuard: 0 };
      k.woundedPool.forEach(batch => KVK_UNIT_TYPES.forEach(u => { agg[u.key] += Math.max(0, Math.floor(Number(batch.troops[u.key]) || 0)); }));
      k.woundedPool = [];
      return recordKvkDeadSoldiers(agg, 'Bỏ Mặc Thương Binh', 'Không cứu chữa — lính chết và mất hẳn');
    }

    // ---------- ĐỊA HÌNH BẢN ĐỒ LỚN 4200x2240 + TÌM ĐƯỜNG MƯỢT QUA 3 ĐẠI CẦU ----------
    function getKvkRiverCenterX(y) {
      const sign = (kvkBattle && !kvkBattle.isHost) ? -1 : 1;
      const dy = y - KVK_MAP_H * 0.5;
      return KVK_MAP_W * 0.5 + sign * Math.sin((dy * Math.PI) / 570) * 54;
    }

    function getKvkObstacles(forceHostOrientation = false) {
      const flip = !forceHostOrientation && Boolean(kvkBattle && !kvkBattle.isHost);
      // 10 dãy núi bố trí lệch chéo tự nhiên (đối xứng tâm 180° — tuyệt đối công bằng 2 bên và khớp 100% Host/Guest)
      const rawMountains = [
        { x: 1020, y: 245,  rx: 195, ry: 118 },
        { x: 3180, y: 1995, rx: 195, ry: 118 },
        { x: 1420, y: 1985, rx: 180, ry: 114 },
        { x: 2780, y: 255,  rx: 180, ry: 114 },
        { x: 1985, y: 168,  rx: 155, ry: 90  },
        { x: 2215, y: 2072, rx: 155, ry: 90  },
        { x: 635,  y: 215,  rx: 145, ry: 88  },
        { x: 3565, y: 2025, rx: 145, ry: 88  },
        { x: 790,  y: 2045, rx: 150, ry: 92  },
        { x: 3410, y: 195,  rx: 150, ry: 92  }
      ];
      const mountains = rawMountains.map(m => ({
        x: flip ? (KVK_MAP_W - m.x) : m.x,
        y: m.y, rx: m.rx, ry: m.ry
      }));
      const bridges = [
        { idx: 0, id: 'north', x: getKvkRiverCenterX(550),  y: 550,  w: 276, h: 148 },
        { idx: 1, id: 'mid',   x: getKvkRiverCenterX(1120), y: 1120, w: 292, h: 168 },
        { idx: 2, id: 'south', x: getKvkRiverCenterX(1690), y: 1690, w: 276, h: 148 }
      ];
      return { mountains, bridges };
    }

    function getKvkBridgeBuffsForSide(b, side) {
      const brs = (b && Array.isArray(b.bridgesState)) ? b.bridgesState : [];
      return {
        atkMult: (brs[0] && brs[0].owner === side) ? 1.10 : 1.0,
        hasRegen: Boolean(brs[1] && brs[1].owner === side),
        spdMult: (brs[2] && brs[2].owner === side) ? 1.15 : 1.0
      };
    }

    function renderKvkKillFeedPill(text, tone = 'neutral') {
      const pill = document.getElementById('kvk-phase-pill');
      if (!pill || !text) return;
      pill.textContent = text;
      pill.classList.remove('ally', 'siege');
      if (tone === 'ally') pill.classList.add('ally');
      else if (tone === 'siege') pill.classList.add('siege');
    }

    function pushKvkKillFeed(hostText, guestText = '', tone = 'neutral', priority = false) {
      const b = kvkBattle;
      if (!b) return;
      const now = Date.now();
      if (!b.killFeed) b.killFeed = { hostText: '', guestText: '', tone: 'neutral', seq: 0, lastAt: 0 };
      if (!priority && (now - (b.killFeed.lastAt || 0) < 1600)) return;
      b.killFeed.hostText = String(hostText || '');
      b.killFeed.guestText = String(guestText || hostText || '');
      b.killFeed.tone = tone || 'neutral';
      b.killFeed.seq = (b.killFeed.seq || 0) + 1;
      b.killFeed.lastAt = now;
      const displayTxt = b.isHost ? b.killFeed.hostText : b.killFeed.guestText;
      const displayTone = b.isHost ? tone : (tone === 'ally' ? 'siege' : (tone === 'siege' ? 'ally' : 'neutral'));
      renderKvkKillFeedPill(displayTxt, displayTone);
    }

    function updateKvkBridges(b, dt) {
      if (!b || !Array.isArray(b.bridgesState) || !b.bridgesState.length) return;
      const { bridges } = getKvkObstacles();
      const allies = b.squads.filter(s => s.side === 'ally' && s.alive);
      const enemies = b.squads.filter(s => s.side === 'enemy' && s.alive);
      const capRadius = 195;
      const capSec = 5.0; // Đứng giữ cầu 5 giây đổi màu cờ & kích hoạt bùa lợi toàn quân

      b.bridgesState.forEach((bs, idx) => {
        const br = bridges[idx];
        if (!br) return;
        const aCnt = allies.filter(s => Math.hypot(s.x - br.x, s.y - br.y) <= capRadius).length;
        const eCnt = enemies.filter(s => Math.hypot(s.x - br.x, s.y - br.y) <= capRadius).length;
        bs.contested = (aCnt > 0 && eCnt > 0);
        if (bs.contested) return;

        if (aCnt > 0 && eCnt === 0) {
          const prevOwner = bs.owner;
          const rate = bs.prog < 0 ? (2 / capSec) : (1 / capSec);
          bs.prog = Math.min(1, bs.prog + dt * rate);
          if (prevOwner === 'enemy' && bs.prog >= 0) bs.owner = 'neutral';
          if (bs.prog >= 1 && bs.owner !== 'ally') {
            bs.owner = 'ally';
            b.effects.push({ type: 'shockwave', x: br.x, y: br.y, r: 22, maxR: 210, color: '#4ADE80', life: 0.65, maxLife: 0.65, fill: true });
            spawnKvkSparks(br.x, br.y, 18, '#FEF08A', '#4ADE80', true);
            b.floatTexts.push({ x: br.x, y: br.y - 68, text: `🚩 ${bs.name}: ${bs.buffShort}!`, color: '#86EFAC', life: 1.8 });
            pushKvkKillFeed(
              `🚩 Quân ta chiếm ${bs.name} (${bs.buffShort})!`,
              `🚩 Địch chiếm ${bs.name} (${bs.buffShort})!`,
              'ally',
              true
            );
          }
        } else if (eCnt > 0 && aCnt === 0) {
          const prevOwner = bs.owner;
          const rate = bs.prog > 0 ? (2 / capSec) : (1 / capSec);
          bs.prog = Math.max(-1, bs.prog - dt * rate);
          if (prevOwner === 'ally' && bs.prog <= 0) bs.owner = 'neutral';
          if (bs.prog <= -1 && bs.owner !== 'enemy') {
            bs.owner = 'enemy';
            b.effects.push({ type: 'shockwave', x: br.x, y: br.y, r: 22, maxR: 210, color: '#C084FC', life: 0.65, maxLife: 0.65, fill: true });
            spawnKvkSparks(br.x, br.y, 18, '#E9D5FF', '#A855F7', true);
            b.floatTexts.push({ x: br.x, y: br.y - 68, text: `🚩 Địch chiếm ${bs.name}!`, color: '#F0ABFC', life: 1.8 });
            pushKvkKillFeed(
              `🚩 Địch chiếm ${bs.name} (${bs.buffShort})!`,
              `🚩 Quân ta chiếm ${bs.name} (${bs.buffShort})!`,
              'siege',
              true
            );
          }
        }
      });

      // Bùa lợi Cầu Giữa: hồi 1% máu mỗi 3 giây cho toàn quân phe đang chiếm giữ
      b.bridgeHealTimer = (b.bridgeHealTimer || 0) + dt;
      if (b.bridgeHealTimer >= 3.0) {
        b.bridgeHealTimer -= 3.0;
        const midOwner = b.bridgesState[1] ? b.bridgesState[1].owner : 'neutral';
        if (midOwner === 'ally' || midOwner === 'enemy') {
          let shownFloat = 0;
          b.squads.forEach(sq => {
            if (!sq.alive || sq.side !== midOwner || sq.hp >= sq.maxHp) return;
            const healAmt = Math.max(1, Math.round(sq.maxHp * 0.01));
            sq.hp = Math.min(sq.maxHp, sq.hp + healAmt);
            sq.soldiers = Math.max(1, Math.min(sq.maxSoldiers, Math.round((sq.hp / Math.max(1, sq.maxHp)) * sq.maxSoldiers)));
            if (shownFloat < 2 && b.floatTexts.length < 38) {
              b.floatTexts.push({ x: sq.x, y: sq.y - 46, text: `💚 +${healAmt}`, color: '#86EFAC', life: 0.9 });
              shownFloat++;
            }
          });
        }
      }
    }

    function isPointInMountain(x, y, pad = 24) {
      const { mountains } = getKvkObstacles();
      for (let i = 0; i < mountains.length; i++) {
        const m = mountains[i];
        const dx = (x - m.x) / (m.rx + pad), dy = (y - m.y) / (m.ry + pad);
        if (dx * dx + dy * dy <= 1) return m;
      }
      return null;
    }

    function isPointInRiverOffBridge(x, y, pad = 18) {
      const rx = getKvkRiverCenterX(y);
      if (Math.abs(x - rx) < 92 + pad * 0.5) {
        const { bridges } = getKvkObstacles();
        const onBridge = bridges.some(br => Math.abs(x - br.x) <= br.w * 0.56 && Math.abs(y - br.y) <= br.h * 0.46);
        if (!onBridge) return true;
      }
      return false;
    }

    function isPointBlockedByTerrain(x, y, pad = 24) {
      if (x < 140 || x > KVK_MAP_W - 140 || y < 90 || y > KVK_MAP_H - 90) return true;
      if (isPointInMountain(x, y, pad)) return true;
      if (isPointInRiverOffBridge(x, y, pad)) return true;
      return false;
    }

    function computeSmartNextTarget(sq, finalX, finalY) {
      const { bridges } = getKvkObstacles();
      const myRivX = getKvkRiverCenterX(sq.y);
      const destRivX = getKvkRiverCenterX(finalY);
      const onLeft = sq.x < myRivX;
      const destLeft = finalX < destRivX;
      const inRiverBand = Math.abs(sq.x - myRivX) <= 132;

      if (onLeft !== destLeft || (inRiverBand && isPointInRiverOffBridge(sq.x, sq.y, 10))) {
        let bestBr = (typeof sq._bridgeIdx === 'number' && bridges[sq._bridgeIdx]) ? bridges[sq._bridgeIdx] : null;
        if (!bestBr || !inRiverBand) {
          let bestIdx = 1, bestScore = Infinity;
          for (let i = 0; i < bridges.length; i++) {
            const br = bridges[i];
            const sc = Math.hypot(br.x - sq.x, br.y - sq.y) + Math.hypot(finalX - br.x, finalY - br.y) * 0.72;
            if (sc < bestScore) { bestScore = sc; bestIdx = i; }
          }
          sq._bridgeIdx = bestIdx;
          bestBr = bridges[bestIdx];
        }
        const entryX = bestBr.x + (destLeft ? bestBr.w * 0.56 : -bestBr.w * 0.56);
        const exitX = bestBr.x + (destLeft ? -bestBr.w * 0.60 : bestBr.w * 0.60);
        if (Math.abs(sq.y - bestBr.y) > bestBr.h * 0.30 && ((destLeft && sq.x > bestBr.x + 28) || (!destLeft && sq.x < bestBr.x - 28))) {
          return { x: entryX, y: bestBr.y };
        }
        return { x: exitX, y: bestBr.y };
      } else {
        sq._bridgeIdx = null;
      }

      const dx = finalX - sq.x, dy = finalY - sq.y;
      if (Math.hypot(dx, dy) > 34) {
        const probeSteps = [0.22, 0.45, 0.7];
        for (let p = 0; p < probeSteps.length; p++) {
          const hitM = isPointInMountain(sq.x + dx * probeSteps[p], sq.y + dy * probeSteps[p], 28);
          if (hitM) {
            const topY = hitM.y - hitM.ry - 58, botY = hitM.y + hitM.ry + 58;
            const goTop = (topY > 105) && (Math.abs(sq.y - topY) + Math.abs(finalY - topY) <= Math.abs(sq.y - botY) + Math.abs(finalY - botY) || botY >= KVK_MAP_H - 105);
            return { x: hitM.x, y: goTop ? topY : botY };
          }
        }
      }
      return { x: finalX, y: finalY };
    }

    function moveKvkSquadSmart(sq, finalX, finalY, dt) {
      const wp = computeSmartNextTarget(sq, finalX, finalY);
      const dx = wp.x - sq.x, dy = wp.y - sq.y, dist = Math.hypot(dx, dy);
      if (dist <= 8) return false;
      // Tốc độ cân bằng theo tỉ lệ bản đồ rộng 4200x2240 + Bùa lợi Cầu Nam (+15% tốc chạy)
      const brBuff = getKvkBridgeBuffsForSide(kvkBattle, sq.side);
      const step = Math.min(dist, sq.spd * 1.12 * brBuff.spdMult * dt);
      let ux = dx / dist, uy = dy / dist;
      let nx = sq.x + ux * step, ny = sq.y + uy * step;

      // Giãn nhẹ đội hình đồng minh tránh dồn cục 1 vệt khi tung 20-25 đại quân đoàn hùng hồn
      if (kvkBattle && Array.isArray(kvkBattle.squads)) {
        const onRiverBridge = Math.abs(sq.x - getKvkRiverCenterX(sq.y)) <= 165;
        const sepDist = onRiverBridge ? 48 : 88;
        let sxRep = 0, syRep = 0;
        for (let i = 0; i < kvkBattle.squads.length; i++) {
          const o = kvkBattle.squads[i];
          if (!o.alive || o.id === sq.id || o.side !== sq.side) continue;
          const ox = sq.x - o.x, oy = sq.y - o.y;
          const d = Math.hypot(ox, oy);
          if (d > 0.5 && d < sepDist) {
            const w = (sepDist - d) / sepDist;
            sxRep += (ox / d) * w;
            syRep += (oy / d) * w;
          }
        }
        const repLen = Math.hypot(sxRep, syRep);
        if (repLen > 0.01) {
          const push = Math.min(step * (onRiverBridge ? 0.28 : 0.52), repLen * 18 * dt);
          const candX = nx + (sxRep / repLen) * push;
          const candY = ny + (syRep / repLen) * push;
          if (!isPointBlockedByTerrain(candX, candY, 16)) { nx = candX; ny = candY; }
        }
      }

      if (isPointBlockedByTerrain(nx, ny, 16)) {
        const angles = [0.45, -0.45, 0.9, -0.9, 1.35, -1.35];
        let moved = false;
        for (let i = 0; i < angles.length; i++) {
          const ca = Math.cos(angles[i]), sa = Math.sin(angles[i]);
          const tx = sq.x + (ux * ca - uy * sa) * step, ty = sq.y + (ux * sa + uy * ca) * step;
          if (!isPointBlockedByTerrain(tx, ty, 14)) { nx = tx; ny = ty; moved = true; break; }
        }
        if (!moved) {
          const hm = isPointInMountain(sq.x, sq.y, 26);
          if (hm) { const outA = Math.atan2(sq.y - hm.y, sq.x - hm.x); nx = sq.x + Math.cos(outA) * step; ny = sq.y + Math.sin(outA) * step; }
          else return false;
        }
      }
      sq.x = Math.max(145, Math.min(KVK_MAP_W - 145, nx));
      sq.y = Math.max(95, Math.min(KVK_MAP_H - 95, ny));
      if (Math.abs(dx) > 3) sq.facing = dx >= 0 ? 1 : -1;
      return true;
    }

    // ---------- BẢNG CHỌN TRANG BỊ PHONG CÁCH CUNG ĐÌNH ----------
    function openRoyalGearPickerModal(gen, slotKey, slotLabel, k, onPicked) {
      const old = document.getElementById('kvk-royal-picker');
      if (old) old.remove();
      const pool = KVK_GEAR_CATALOG.filter(x => x.slot === slotKey && k.gearInventory.includes(x.id));
      const curId = (k.squadGear[gen.id] && k.squadGear[gen.id][slotKey]) || '';

      const wrap = document.createElement('div');
      wrap.id = 'kvk-royal-picker';
      wrap.className = 'kvk-royal-picker-backdrop';
      wrap.innerHTML = `
        <div class="kvk-royal-picker-card">
          <div class="royal-confirm-head">
            <div class="flex items-center gap-2 min-w-0">
              <span>👑</span>
              <h4 class="font-royal text-sm font-bold truncate">Chọn ${slotLabel} • ${escapeCloudHtml(gen.given)}</h4>
            </div>
            <button type="button" id="kvk-pk-close" class="text-[#FFEBA8] font-bold text-lg leading-none px-1">×</button>
          </div>
          <div class="p-3 space-y-2 overflow-y-auto flex-1">
            <button type="button" data-pk-id="" class="kvk-picker-opt ${!curId ? 'active' : ''}">
              <div class="text-xs font-bold text-[#765840]">✖️ Tháo trang bị (Để trống)</div>
              <span class="text-xs">${!curId ? '✅' : ''}</span>
            </button>
            ${pool.length ? pool.map(it => {
              const isCur = curId === it.id;
              const rar = KVK_RARITY_LABELS[it.rarity] || KVK_RARITY_LABELS.common;
              return `
                <button type="button" data-pk-id="${it.id}" class="kvk-picker-opt ${isCur ? 'active' : ''}">
                  <div class="min-w-0">
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <span class="text-xs font-extrabold text-[#3A2618]">${it.icon} ${escapeCloudHtml(it.name)}</span>
                      <span class="px-1.5 py-0.5 rounded-full text-[8.5px] font-extrabold ${rar.cls}">${rar.text}</span>
                    </div>
                    <div class="text-[10.5px] font-bold text-[#5C4634] mt-0.5">
                      +${it.atk}⚔️ • +${it.def}🛡️${it.hpPct ? ` • +${it.hpPct}% HP` : ''}${it.spd ? ` • ${it.spd > 0 ? '+' : ''}${it.spd}⚡` : ''}
                    </div>
                  </div>
                  <span class="text-sm shrink-0">${isCur ? '👑' : '○'}</span>
                </button>
              `;
            }).join('') : `<div class="text-xs text-[#765840] text-center py-3">Chưa mua món ${slotLabel} nào trong Kho!</div>`}
          </div>
        </div>
      `;
      document.body.appendChild(wrap);
      const closePk = () => { if (wrap.parentNode) wrap.remove(); };
      wrap.addEventListener('click', (e) => { if (e.target === wrap) closePk(); });
      wrap.querySelector('#kvk-pk-close')?.addEventListener('click', closePk);
      wrap.querySelectorAll('[data-pk-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const val = btn.dataset.pkId;
          if (!k.squadGear[gen.id]) k.squadGear[gen.id] = {};
          if (val) k.squadGear[gen.id][slotKey] = val; else delete k.squadGear[gen.id][slotKey];
          persistKvkBackup(k); saveGame(); if (typeof syncMyProfileToCloud === 'function') syncMyProfileToCloud(true);
          closePk();
          if (typeof onPicked === 'function') onPicked();
        });
      });
    }

    function buildSingleGearRowInnerHtml(g, idx, k) {
      const gb = getSquadGearBonus(g.id);
      const uKey = kvkSquadUnitTypeMap[g.id] || KVK_UNIT_TYPES[idx % KVK_UNIT_TYPES.length].key;
      const uMeta = KVK_UNIT_TYPES.find(u => u.key === uKey) || KVK_UNIT_TYPES[0];
      const expanded = Boolean(kvkGearRowExpanded[g.id]);

      const renderSlotBtn = (slotKey, slotIcon, slotLabel) => {
        const curItem = getGearById(gb.eq[slotKey]);
        const rar = curItem ? (KVK_RARITY_LABELS[curItem.rarity] || KVK_RARITY_LABELS.common) : null;
        return `
          <button type="button" data-kvk-open-picker="${g.id}" data-kvk-slot="${slotKey}" data-kvk-slot-label="${slotLabel}" class="kvk-slot-btn ${curItem ? 'equipped' : ''}">
            <div class="flex items-center justify-between gap-1 text-[9.5px]">
              <span class="font-extrabold text-[#7A1212]">${slotIcon} ${slotLabel}</span>
              ${rar ? `<span class="px-1.5 py-0.5 rounded-full text-[8px] font-bold ${rar.cls}">${rar.text}</span>` : '<span class="text-[8.5px] text-[#9A846A]">Trống</span>'}
            </div>
            <div class="text-[11px] font-extrabold text-[#3A2618] truncate">${curItem ? `${curItem.icon} ${escapeCloudHtml(curItem.name)}` : '— Ấn để chọn —'}</div>
            ${curItem ? `<div class="text-[9.5px] font-semibold text-[#166534]">+${curItem.atk}⚔️ +${curItem.def}🛡️${curItem.hpPct ? ` +${curItem.hpPct}%HP` : ''}</div>` : ''}
          </button>
        `;
      };

      return `
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <div class="relation-face shrink-0" style="width:36px;height:36px;flex-basis:36px;">${g.char ? generatePortraitSVG(g.char) : '⚔️'}</div>
            <div class="min-w-0">
              <div class="text-xs font-extrabold text-[#8B1E1E] truncate">#${idx + 1} ${escapeCloudHtml(g.given)} <span class="text-[10px] font-semibold text-[#5C4634]">(${uMeta.icon} ${escapeCloudHtml(g.rank)})</span></div>
              <div class="flex flex-wrap items-center gap-1.5 text-[10px] font-bold text-[#3A2618]">
                <span>⚔️ ${g.atk + gb.atk}${gb.atk ? `<span class="text-[#166534]"> (+${gb.atk})</span>` : ''}</span>
                <span>🛡️ ${g.def + gb.def}${gb.def ? `<span class="text-[#166534]"> (+${gb.def})</span>` : ''}</span>
                ${gb.hpPct ? `<span class="text-[#B45309]">❤️+${gb.hpPct}%</span>` : ''}
                ${gb.spd ? `<span class="text-[#1D4ED8]">⚡+${gb.spd}</span>` : ''}
              </div>
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <span class="px-1.5 py-0.5 rounded-full text-[9px] font-extrabold ${gb.items.length === 3 ? 'bg-[#DCFCE7] text-[#166534]' : 'bg-[#EFE3CE] text-[#6B4C30]'}">${gb.items.length}/3</span>
            <button type="button" data-kvk-toggle-gen="${g.id}" class="btn-soft px-2 py-1 rounded-lg text-[10px]">${expanded ? '▲ Thu gọn' : '▼ Trang bị'}</button>
          </div>
        </div>
        ${expanded ? `
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-1.5 pt-1 border-t border-[#E5D5B5]">
            ${renderSlotBtn('weapon', '⚔️', 'Vũ Khí')}
            ${renderSlotBtn('armor', '🛡️', 'Chiến Giáp')}
            ${renderSlotBtn('mount', '🐎', 'Chiến Mã')}
          </div>
        ` : ''}
      `;
    }

    function bindKvkGearRowEvents(rootEl, activeGens, k) {
      rootEl.querySelectorAll('[data-kvk-toggle-gen]').forEach(btn => {
        btn.addEventListener('click', () => {
          const gid = btn.dataset.kvkToggleGen;
          kvkGearRowExpanded[gid] = !kvkGearRowExpanded[gid];
          const rowEl = document.querySelector(`[data-kvk-gear-row="${gid}"]`);
          const gIdx = activeGens.findIndex(x => x.id === gid);
          if (rowEl && gIdx >= 0) {
            rowEl.innerHTML = buildSingleGearRowInnerHtml(activeGens[gIdx], gIdx, k);
            bindKvkGearRowEvents(rowEl, activeGens, k);
          }
        });
      });
      rootEl.querySelectorAll('[data-kvk-open-picker]').forEach(btn => {
        btn.addEventListener('click', () => {
          const gid = btn.dataset.kvkOpenPicker, slot = btn.dataset.kvkSlot, slotLabel = btn.dataset.kvkSlotLabel;
          const gIdx = activeGens.findIndex(x => x.id === gid);
          if (gIdx < 0) return;
          openRoyalGearPickerModal(activeGens[gIdx], slot, slotLabel, k, () => {
            const rowEl = document.querySelector(`[data-kvk-gear-row="${gid}"]`);
            if (rowEl) {
              rowEl.innerHTML = buildSingleGearRowInnerHtml(activeGens[gIdx], gIdx, k);
              bindKvkGearRowEvents(rowEl, activeGens, k);
            }
            showToast('👑 Đã cập nhật trang bị hoàng gia!', true);
          });
        });
      });
    }

    function openKvkHubModal(tabName = null, preselectOppKey = '', preserveScroll = false) {
      if (!state) return;
      const modalCardEl = document.getElementById('modal-card');
      const prevModalScroll = preserveScroll && modalCardEl ? modalCardEl.scrollTop : 0;

      processKvkWoundedExpiry(true);
      if (tabName) kvkHubTab = tabName;
      if (preselectOppKey) kvkSelectedOppKey = preselectOppKey;
      const k = ensureKvkState();
      syncFreedVassalsFromCloud(k);
      const gens = getEligibleKvkGenerals();
      kvkSelectedGeneralIds = kvkSelectedGeneralIds.filter(id => gens.some(g => g.id === id));
      if (!kvkSelectedGeneralIds.length) kvkSelectedGeneralIds = gens.slice(0, Math.min(8, KVK_MAX_SLOTS)).map(g => g.id);
      k.selectedGeneralIds = kvkSelectedGeneralIds.slice(0, KVK_MAX_SLOTS);
      k.squadUnitTypeMap = Object.assign({}, kvkSquadUnitTypeMap);

      const totalTroops = getKvkTotalTroops(k.troops);
      const maxCap = getKvkMaxTroopCap();
      const squadCap = getKvkSquadTroopCapByCastle(k.castleLv);
      const totalWounded = getKvkTotalWounded(k);
      const totalDead = getKvkTotalDead(k);
      const milVal = clamp(state.military || 70);
      const milMultPct = Math.round(getKvkMilitaryMultiplier(milVal) * 100);
      const castleHpMax = getKvkCastleMaxHp(k.castleLv, milVal, k.wallLv);
      const remLoots = getKvkRemainingDailyLoots(k);
      const myShieldMs = getKvkPeaceShieldRemainingMs(k.peaceShieldUntil);

      const myKey = cloudAccount ? cloudAccount.userKey : '';
      const realOpps = Object.keys(allProfilesMap || {})
        .filter(uk => uk && uk !== myKey)
        .map(uk => buildOpponentKvkProfile(uk))
        .filter(Boolean)
        .sort((a, b) => (b.online ? 1 : 0) - (a.online ? 1 : 0) || (b.totalTroops - a.totalTroops));
      const npcOpps = KVK_NPC_KINGDOMS.map(n => buildOpponentKvkProfile(n.userKey));
      const allOpps = [...realOpps, ...npcOpps];
      if (!kvkSelectedOppKey || !allOpps.some(o => o.userKey === kvkSelectedOppKey)) {
        kvkSelectedOppKey = allOpps[0] ? allOpps[0].userKey : '';
      }

      let bodyHtml = '';
      if (kvkHubTab === 'war') {
        const selOpp = allOpps.find(o => o.userKey === kvkSelectedOppKey) || allOpps[0];
        const selShieldMs = selOpp && !selOpp.isNpc ? getKvkPeaceShieldRemainingMs(selOpp.peaceShieldUntil) : 0;
        bodyHtml = `
          ${k.vassalOf ? `
            <div class="rounded-xl border-2 border-[#DC2626] bg-[#FEF2F2] p-2.5 flex items-center justify-between gap-2">
              <div class="text-[11px] text-[#7F1D1D]"><strong>⛓️ Đang là Chư Hầu của ${escapeCloudHtml(k.vassalOf.name)}</strong></div>
              <button type="button" id="kvk-btn-revolt-top" class="btn-danger px-2.5 py-1 rounded-lg text-[10.5px] shrink-0">⚔️ Khởi nghĩa</button>
            </div>
          ` : ''}

          <div class="rounded-xl border border-[#C9A24B] bg-[#FFF8EB] px-2.5 py-2 flex flex-wrap items-center justify-between gap-1.5 text-[10.5px]">
            <span class="font-extrabold text-[#8B1E1E]">💰 Lượt cướp hôm nay: <strong>${KVK_MAX_DAILY_LOOTS - remLoots}/${KVK_MAX_DAILY_LOOTS}</strong> <span class="text-[#5C4634] font-semibold">(Cướp chuẩn 0.5/3 • Hết lượt vẫn đánh lấy EXP)</span></span>
            ${myShieldMs > 0 ? `<span class="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] font-extrabold text-[9.5px]">🔰 Đang Miễn Chiến (${formatKvkShortDuration(myShieldMs)})</span>` : ''}
          </div>

          <div class="rounded-xl border border-[#C9A24B] bg-[#FFF8EB] p-2.5 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-1.5">
              <div class="font-royal text-xs font-extrabold text-[#8B1E1E]">🎖️ Chọn Tướng Xuất Chinh (${kvkSelectedGeneralIds.length}/${KVK_MAX_SLOTS})</div>
              <div class="flex items-center gap-1.5">
                <span class="text-[10px] font-bold text-[#5C4634]">🪖 <strong>${totalTroops.toLocaleString('vi-VN')}</strong> • Max/đạo ${squadCap.toLocaleString('vi-VN')}</span>
                <button type="button" id="kvk-btn-pick-all-25" class="px-2 py-0.5 rounded-lg text-[9.5px] font-extrabold bg-[#8B1E1E] text-[#FFEBA8] border border-[#C9A24B]">${kvkSelectedGeneralIds.length >= Math.min(KVK_MAX_SLOTS, gens.length) ? `✓ Đủ ${kvkSelectedGeneralIds.length}/${KVK_MAX_SLOTS}` : `✓ Chọn đủ ${Math.min(KVK_MAX_SLOTS, gens.length)}`}</button>
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-[220px] overflow-y-auto pr-0.5">
              ${gens.map((g, gi) => {
                const isSel = kvkSelectedGeneralIds.includes(g.id);
                const uKey = kvkSquadUnitTypeMap[g.id] || KVK_UNIT_TYPES[gi % KVK_UNIT_TYPES.length].key;
                const uMeta = KVK_UNIT_TYPES.find(u => u.key === uKey) || KVK_UNIT_TYPES[0];
                const uCol = KVK_UNIT_FLAG_COLORS[uKey] || uMeta.color || '#C9A24B';
                const gb = getSquadGearBonus(g.id);
                return `
                  <div class="kvk-gen-card ${isSel ? 'selected' : ''}" data-kvk-gen="${g.id}" style="border-left:4px solid ${uCol};">
                    <div class="relation-face shrink-0" style="width:36px;height:36px;flex-basis:36px;">${g.char ? generatePortraitSVG(g.char) : '⚔️'}</div>
                    <div class="min-w-0 flex-1">
                      <div class="flex items-center justify-between gap-1">
                        <span class="text-[11px] font-extrabold text-[#3A2618] truncate">${escapeCloudHtml(g.given)}</span>
                        <span class="text-[9px] font-bold text-[#8B1E1E] shrink-0">${isSel ? '✓ Xuất trận' : '+ Chọn'}</span>
                      </div>
                      <div class="text-[9.5px] text-[#765840] truncate">${escapeCloudHtml(g.category)} • ${escapeCloudHtml(g.rank)}</div>
                      <div class="flex items-center gap-1.5 text-[9.5px] font-bold text-[#5C4634] mt-0.5">
                        <span>⚔️${g.atk + gb.atk}</span><span>🛡️${g.def + gb.def}</span>
                        ${gb.items.length ? `<span class="text-[#166534]">🎒${gb.items.length}/3</span>` : ''}
                        ${isSel ? `<button type="button" data-kvk-cycle-unit="${g.id}" style="border-left:3px solid ${uCol};" class="ml-auto px-1.5 py-0.5 rounded bg-[#EFE3CE] border border-[#C9A24B] text-[9px] text-[#7A1212]">${uMeta.icon} ${KVK_UNIT_SHORT_LABELS[uKey] || uMeta.name.split(' ')[0]}</button>` : ''}
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <div class="rounded-xl border border-[#C9A24B] bg-[#FFFDF8] p-2.5 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <div class="font-royal text-xs font-extrabold text-[#8B1E1E]">🗺️ Chọn Hoàng Triều Đối Thủ (1v1)</div>
              <span class="text-[10px] text-[#765840]">${realOpps.length} người chơi • ${npcOpps.length} lân bang</span>
            </div>
            <div class="space-y-1.5 max-h-[240px] overflow-y-auto pr-0.5">
              ${allOpps.map(o => {
                const isSel = selOpp && selOpp.userKey === o.userKey;
                const isFr = Boolean(!o.isNpc && myFriendsMap && myFriendsMap[o.userKey]);
                const shMs = !o.isNpc ? getKvkPeaceShieldRemainingMs(o.peaceShieldUntil) : 0;
                const vp = getKvkVaultProtection(o.vaultLv || 1);
                const estStealable = Math.max(0, (o.treasury || 0) - vp.floorGold);
                const estLoot = o.isNpc
                  ? Math.round(Number(o.rewardGold || o.treasury || 1500))
                  : Math.round(estStealable * (0.5 / 3) * (1 - vp.lootReduction));
                return `
                  <button type="button" data-kvk-opp="${escapeCloudHtml(o.userKey)}" class="w-full text-left flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl border transition ${isSel ? 'border-2 border-[#8B1E1E] bg-[#FFF2D2]' : 'border-[#D9C9A8] bg-[#FFFDF8] hover:border-[#8B1E1E]'}">
                    <div class="flex items-center gap-2 min-w-0">
                      ${o.avatar
                        ? `<div class="wc-avt-wrap"><div class="wc-avt-btn" style="width:32px;height:32px;flex-basis:32px;">${renderPlayerAvatarSVG(o.avatar)}</div><span class="wc-avt-status-dot ${o.online ? 'online' : ''}"></span></div>`
                        : `<div class="w-8 h-8 rounded-full bg-[#7A1212] text-[#FFEBA8] border border-[#C9A24B] flex items-center justify-center text-sm shrink-0">🏯</div>`}
                      <div class="min-w-0">
                        <div class="flex items-center gap-1 flex-wrap">
                          <span class="text-xs font-extrabold text-[#3A2618] truncate">${escapeCloudHtml(o.displayName)}</span>
                          ${o.isNpc ? `<span class="px-1.5 py-0.5 rounded-full bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B]/60 text-[8.5px] font-bold">${escapeCloudHtml(o.tierLabel || 'Lân bang')}</span>` : (o.online ? '<span class="px-1.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] text-[8.5px] font-bold">Online</span>' : '<span class="px-1.5 py-0.5 rounded-full bg-gray-100 text-gray-600 text-[8.5px] font-bold">Offline</span>')}
                          ${isFr ? '<span class="text-[9px]">🤝</span>' : ''}
                          ${shMs > 0 ? `<span class="px-1.5 py-0.5 rounded-full bg-[#DBEAFE] text-[#1D4ED8] text-[8.5px] font-extrabold">🔰 Miễn chiến ${formatKvkShortDuration(shMs)}</span>` : ''}
                        </div>
                        <div class="text-[10px] text-[#5C4634] truncate">${escapeCloudHtml(o.eraLabel)} • 🪖 ${o.totalTroops.toLocaleString('vi-VN')} • 🧱Tường C${o.wallLv || 1} • 🗼Tháp C${o.towerLv || 1} • 🔐Khố C${o.vaultLv || 1}</div>
                      </div>
                    </div>
                    <span class="text-[10px] font-extrabold ${remLoots <= 0 || shMs > 0 ? 'text-[#765840]' : 'text-[#8B1E1E]'} shrink-0">${shMs > 0 ? '🔰 Đóng thành' : (remLoots <= 0 ? 'Hết lượt (0💰)' : `💰 ${o.isNpc ? '+' : '~'}${estLoot.toLocaleString('vi-VN')}`)}</span>
                  </button>
                `;
              }).join('')}
            </div>

            ${selOpp ? `
              ${selShieldMs > 0 ? `<div class="rounded-xl border border-[#3B82F6] bg-[#EFF6FF] p-2 text-center text-[11px] font-bold text-[#1D4ED8]">🔰 ${escapeCloudHtml(selOpp.displayName)} đang bật Khiên Thủ Thành (còn ${formatKvkShortDuration(selShieldMs)}) — chưa thể công thành!</div>` : `
                <div class="grid ${!selOpp.isNpc && selOpp.online && cloudAccount ? 'grid-cols-2' : 'grid-cols-1'} gap-2 pt-1">
                  ${!selOpp.isNpc && selOpp.online && cloudAccount ? `<button id="kvk-btn-send-live-invite" type="button" class="btn-gold py-2.5 rounded-xl text-xs">📨 Khiêu Chiến 1v1</button>` : ''}
                  <button id="kvk-btn-start-siege" type="button" class="btn-primary py-2.5 rounded-xl text-xs">⚔️ Kéo Quân Công Thành 1v1</button>
                </div>
              `}
            ` : ''}
          </div>
        `;
      } else if (kvkHubTab === 'defense') {
        const wallRedPct = Math.round(getKvkWallDamageReduction(k.wallLv) * 100);
        const tw = getKvkTowerStats(k.castleLv, k.towerLv);
        const vp = getKvkVaultProtection(k.vaultLv);
        const wallCost = 90 + k.wallLv * 75;
        const towerCost = 95 + k.towerLv * 80;
        const vaultCost = 85 + k.vaultLv * 70;
        const vassalResistPct = Math.round((1 - Math.max(0.08, 0.44 - ((k.wallLv || 1) + (k.vaultLv || 1)) * 0.022)) * 100);
        bodyHtml = `
          <div class="rounded-xl border-2 border-[#C9A24B] bg-[#FFF8EB] p-3 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div class="font-royal text-sm font-extrabold text-[#8B1E1E]">🛡️ Hệ Thống Thủ Thành Hoàng Cung</div>
                <div class="text-[10.5px] text-[#5C4634]">Gia cố Tường Thành, Tháp Tiễn &amp; Mật Khố để đánh bật quân xâm lược, chặn cướp ngân khố và chống bị thu phục Chư Hầu!</div>
              </div>
              <span class="px-2 py-1 rounded-lg text-[10px] font-extrabold ${myShieldMs > 0 ? 'bg-[#DCFCE7] text-[#166534] border border-[#86EFAC]' : 'bg-[#EFE3CE] text-[#5C4634]'}">${myShieldMs > 0 ? `🔰 Miễn chiến: ${formatKvkShortDuration(myShieldMs)}` : '⚔️ Đang mở cổng thành'}</span>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-center text-[10px]">
              <div class="rounded-lg border border-[#D9C9A8] bg-[#FFFDF8] p-2"><div class="font-extrabold text-[#8B1E1E]">🏯 ${castleHpMax.toLocaleString('vi-VN')}</div><div class="text-[9px] text-[#5C4634]">HP Cửa Cung</div></div>
              <div class="rounded-lg border border-[#D9C9A8] bg-[#FFFDF8] p-2"><div class="font-extrabold text-[#1D4ED8]">🧱 -${wallRedPct}%</div><div class="text-[9px] text-[#5C4634]">Giảm sát thương thành</div></div>
              <div class="rounded-lg border border-[#D9C9A8] bg-[#FFFDF8] p-2"><div class="font-extrabold text-[#B45309]">🗼 ${tw.multiShot} tia • ${tw.dmg}⚔️</div><div class="text-[9px] text-[#5C4634]">Tháp Tiễn (${tw.range}px)</div></div>
              <div class="rounded-lg border border-[#D9C9A8] bg-[#FFFDF8] p-2"><div class="font-extrabold text-[#166534]">🔐 ${Math.round((1 - vp.breakChance) * 100)}% chặn</div><div class="text-[9px] text-[#5C4634]">Giữ tối thiểu ${vp.floorGold}💰</div></div>
            </div>
          </div>

          <div class="space-y-2">
            <div class="rounded-xl border border-[#D9C9A8] bg-[#FFFDF8] p-2.5 flex items-center justify-between gap-2">
              <div class="min-w-0">
                <div class="text-xs font-extrabold text-[#3A2618]">🧱 Tường Thành &amp; Hào Sâu <span class="text-[#8B1E1E]">(Cấp ${k.wallLv}/10)</span></div>
                <div class="text-[10px] text-[#5C4634]">+2.600 HP Cửa Cung • Giảm ${wallRedPct}% sát thương công thành • Quân đứng gần thành nhận Aura +${20 + k.wallLv * 2}% Thủ!</div>
              </div>
              <button id="kvk-btn-upg-wall" type="button" class="${k.wallLv >= 10 ? 'btn-soft opacity-60' : 'btn-gold'} px-3 py-1.5 rounded-lg text-[10.5px] shrink-0">${k.wallLv >= 10 ? 'Tối đa' : `Nâng (${wallCost}💰)`}</button>
            </div>

            <div class="rounded-xl border border-[#D9C9A8] bg-[#FFFDF8] p-2.5 flex items-center justify-between gap-2">
              <div class="min-w-0">
                <div class="text-xs font-extrabold text-[#3A2618]">🗼 Tháp Tiễn &amp; Hỏa Pháo <span class="text-[#8B1E1E]">(Cấp ${k.towerLv}/10)</span></div>
                <div class="text-[10px] text-[#5C4634]">Bắn ${tw.multiShot} mục tiêu cùng lúc (${tw.dmg} sát thương/tên, tầm ${tw.range}px, bắn hỏa tiễn từ Cấp 3).</div>
              </div>
              <button id="kvk-btn-upg-tower" type="button" class="${k.towerLv >= 10 ? 'btn-soft opacity-60' : 'btn-gold'} px-3 py-1.5 rounded-lg text-[10.5px] shrink-0">${k.towerLv >= 10 ? 'Tối đa' : `Nâng (${towerCost}💰)`}</button>
            </div>

            <div class="rounded-xl border border-[#D9C9A8] bg-[#FFFDF8] p-2.5 flex items-center justify-between gap-2">
              <div class="min-w-0">
                <div class="text-xs font-extrabold text-[#3A2618]">🔐 Mật Khố Bảo Hộ Ngân Khố <span class="text-[#8B1E1E]">(Cấp ${k.vaultLv}/10)</span></div>
                <div class="text-[10px] text-[#5C4634]">Giữ cứng <strong>${vp.floorGold}💰</strong> không bị cướp • ${Math.round((1 - vp.breakChance) * 100)}% chặn cướp trắng • ${vassalResistPct}% kháng bị làm Chư Hầu • Tỷ lệ cướp 2/3 chỉ còn ${(vp.jackpotChance * 100).toFixed(1)}%!</div>
              </div>
              <button id="kvk-btn-upg-vault" type="button" class="${k.vaultLv >= 10 ? 'btn-soft opacity-60' : 'btn-gold'} px-3 py-1.5 rounded-lg text-[10.5px] shrink-0">${k.vaultLv >= 10 ? 'Tối đa' : `Nâng (${vaultCost}💰)`}</button>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button id="kvk-btn-toggle-garrison" type="button" class="btn-soft py-2.5 px-3 rounded-xl text-left text-[11px]">
              <div class="font-extrabold text-[#8B1E1E]">🛡️ Chiến Thuật: ${k.garrisonMode === 'hold' ? 'Cố Thủ Cửa Cung (Khuyên dùng)' : 'Chủ Động Xuất Thành Phản Công'}</div>
              <div class="text-[9.5px] text-[#5C4634]">${k.garrisonMode === 'hold' ? 'Giữ chặt Cấm Quân quanh hào thành hưởng Aura Thủ + Tháp Tiễn bắn hỗ trợ.' : 'Toàn quân vượt cầu đánh phủ đầu đối phương từ xa.'}</div>
            </button>
            <div class="rounded-xl border-2 border-[#C9A24B] bg-[#FFF8EB] p-2.5 space-y-2">
              <div class="flex items-center justify-between gap-2">
                <div class="font-extrabold text-xs text-[#8B1E1E]">🔰 Lệnh Đóng Cổng Thành (Miễn Chiến)</div>
                ${myShieldMs > 0 ? `<span class="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] text-[9.5px] font-extrabold">Còn ${formatKvkShortDuration(myShieldMs)}</span>` : '<span class="text-[9.5px] font-bold text-[#765840]">Đang mở cổng</span>'}
              </div>
              <div class="text-[9.5px] text-[#5C4634]">Chọn thời gian đóng cổng bảo vệ an toàn qua đêm (tự tắt nếu bạn chủ động đi công thành người khác).</div>
              <div class="grid grid-cols-3 gap-1.5">
                <button type="button" data-kvk-shield-h="8" data-kvk-shield-cost="120" class="btn-primary py-2 px-1.5 rounded-xl text-center">
                  <div class="text-xs font-extrabold text-[#FEF08A]">🔰 8 Giờ</div>
                  <div class="text-[9.5px] text-[#FDE68A]">120💰</div>
                </button>
                <button type="button" data-kvk-shield-h="16" data-kvk-shield-cost="220" class="btn-primary py-2 px-1.5 rounded-xl text-center">
                  <div class="text-xs font-extrabold text-[#FEF08A]">🔰 16 Giờ</div>
                  <div class="text-[9.5px] text-[#FDE68A]">220💰</div>
                </button>
                <button type="button" data-kvk-shield-h="24" data-kvk-shield-cost="320" class="btn-gold py-2 px-1.5 rounded-xl text-center">
                  <div class="text-xs font-extrabold text-[#3A2618]">🛡️ 24 Giờ</div>
                  <div class="text-[9.5px] text-[#7A1818]">320💰</div>
                </button>
              </div>
            </div>
          </div>

          <div class="rounded-xl border border-[#D9C9A8] bg-[#FFFDF8] p-2.5 space-y-1">
            <div class="font-royal text-xs font-extrabold text-[#8B1E1E]">📜 Nhật Ký Thủ Thành Gần Đây</div>
            <div class="max-h-28 overflow-y-auto space-y-1 text-[10.5px] text-[#5C4634]">
              ${k.defenseLogs.length ? k.defenseLogs.slice(0, 10).map(h => `<div>• ${escapeCloudHtml(h)}</div>`).join('') : '<div class="text-center py-2">Chưa có kẻ địch nào dám tiến công Cung Thành của bạn.</div>'}
            </div>
          </div>
        `;
      } else if (kvkHubTab === 'gear') {
        const activeGens = gens.filter(g => kvkSelectedGeneralIds.includes(g.id)).slice(0, KVK_MAX_SLOTS);
        bodyHtml = `
          <div class="rounded-xl border border-[#C9A24B] bg-[#FFF8EB] p-2.5 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="font-royal text-xs font-extrabold text-[#8B1E1E]">🏪 Kho Mua Trang Bị (${k.gearInventory.length}/${KVK_GEAR_CATALOG.length} món)</div>
              <div class="flex items-center gap-1.5">
                <button type="button" id="kvk-btn-auto-equip" class="btn-gold px-2.5 py-1 rounded-lg text-[10px]">⚡ Tự Lắp Mạnh Nhất</button>
                <button type="button" id="kvk-btn-toggle-shop" class="btn-soft px-2 py-1 rounded-lg text-[10px]">${kvkGearShopCollapsed ? '▼ Mở Kho' : '▲ Thu Gọn'}</button>
              </div>
            </div>
            ${kvkGearShopCollapsed ? '' : `
              <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-1.5">
                ${KVK_GEAR_CATALOG.map(it => {
                  const owned = k.gearInventory.includes(it.id);
                  const rar = KVK_RARITY_LABELS[it.rarity] || KVK_RARITY_LABELS.common;
                  return `
                    <div class="kvk-gear-card rar-${it.rarity}">
                      <div class="min-w-0">
                        <div class="flex items-center gap-1"><span class="text-[11px] font-extrabold text-[#3A2618] truncate">${it.icon} ${escapeCloudHtml(it.name)}</span><span class="px-1 rounded text-[8px] font-bold ${rar.cls} shrink-0">${rar.text}</span></div>
                        <div class="text-[9.5px] text-[#5C4634]">+${it.atk}⚔️ +${it.def}🛡️ +${it.hpPct}%HP ${it.spd ? `${it.spd > 0 ? '+' : ''}${it.spd}⚡` : ''}</div>
                      </div>
                      ${owned
                        ? `<span class="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] text-[9px] font-extrabold shrink-0">Đã có</span>`
                        : `<button type="button" data-kvk-buy-gear="${it.id}" class="btn-gold px-2 py-1 rounded-lg text-[9.5px] shrink-0">${it.cost}💰</button>`}
                    </div>
                  `;
                }).join('')}
              </div>
            `}
          </div>

          <div class="space-y-2" id="kvk-gear-loadout-list">
            <div class="flex items-center justify-between gap-2 px-0.5">
              <div class="font-royal text-xs font-extrabold text-[#8B1E1E]">🎖️ Trang Bị ${activeGens.length} Tướng Ra Trận</div>
              <button type="button" id="kvk-btn-collapse-all-gens" class="btn-soft px-2 py-0.5 rounded-lg text-[10px]">📦 Thu gọn hết</button>
            </div>
            ${activeGens.map((g, idx) => `<div class="kvk-loadout-row" data-kvk-gear-row="${g.id}">${buildSingleGearRowInnerHtml(g, idx, k)}</div>`).join('')}
          </div>
        `;
      } else if (kvkHubTab === 'train') {
        const upgBarCost = 80 + k.barracksLv * 65;
        const upgCastCost = 110 + k.castleLv * 85;
        bodyHtml = `
          <div class="flex items-center justify-between gap-2 px-0.5">
            <span class="font-royal text-xs font-extrabold text-[#8B1E1E]">🪖 Doanh Trại &amp; Huấn Luyện</span>
            ${typeof renderAutoPillHtml === 'function' ? renderAutoPillHtml('autoKvkTrain', 'Tự huấn luyện') : ''}
          </div>
          <div class="grid grid-cols-3 gap-1.5 text-center text-[10.5px]">
            <div class="rounded-xl border border-[#C9A24B] bg-[#FFF8EB] p-2"><div class="font-extrabold text-[#8B1E1E]">⚔️ ${milVal}</div><div class="text-[9.5px] text-[#5C4634]">Quân sự (${milMultPct}% lực)</div></div>
            <div class="rounded-xl border border-[#C9A24B] bg-[#FFF8EB] p-2"><div class="font-extrabold text-[#166534]">🪖 ${totalTroops.toLocaleString('vi-VN')}</div><div class="text-[9.5px] text-[#5C4634]">Tối đa ${maxCap.toLocaleString('vi-VN')}</div></div>
            <div class="rounded-xl border border-[#C9A24B] bg-[#FFF8EB] p-2"><div class="font-extrabold text-[#92400E]">🏯 Cấp ${k.castleLv}</div><div class="text-[9.5px] text-[#5C4634]">Max/quân ${squadCap.toLocaleString('vi-VN')} • HP ${castleHpMax.toLocaleString('vi-VN')}</div></div>
          </div>
          <div class="space-y-1.5">
            ${KVK_UNIT_TYPES.map(u => `
              <div class="rounded-xl border border-[#D9C9A8] bg-[#FFFDF8] p-2.5 flex items-center justify-between gap-2">
                <div class="min-w-0">
                  <div class="text-xs font-extrabold text-[#3A2618]">${u.icon} ${u.name} <span class="text-[#8B1E1E]">(${(k.troops[u.key] || 0).toLocaleString('vi-VN')})</span></div>
                  <div class="text-[10px] text-[#765840]">Công ${u.atk} • Thủ ${u.def} • Tốc ${u.spd}${u.range > 120 ? ' • 🏹 Tầm xa' : ''} • Giá ${u.costPer500}💰 / 500</div>
                </div>
                <div class="flex items-center gap-1 shrink-0">
                  <button type="button" class="btn-soft px-2 py-1.5 rounded-lg text-[10.5px]" data-kvk-train="${u.key}" data-kvk-qty="500">+500</button>
                  <button type="button" class="btn-gold px-2 py-1.5 rounded-lg text-[10.5px]" data-kvk-train="${u.key}" data-kvk-qty="3000">+3k</button>
                  <button type="button" class="btn-primary px-2 py-1.5 rounded-lg text-[10.5px]" data-kvk-train="${u.key}" data-kvk-qty="15000">+15k</button>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="grid grid-cols-2 gap-2 pt-1">
            <button id="kvk-btn-upg-barracks" type="button" class="btn-soft py-2 px-2 rounded-xl text-[11px] text-left"><div class="font-extrabold text-[#8B1E1E]">🏕️ Nâng Doanh Trại (Cấp ${k.barracksLv})</div><div class="text-[9.5px] text-[#5C4634]">+5.500 sức chứa • ${upgBarCost}💰</div></button>
            <button id="kvk-btn-upg-castle" type="button" class="btn-soft py-2 px-2 rounded-xl text-[11px] text-left"><div class="font-extrabold text-[#8B1E1E]">🏯 Nâng Cung Thành (Cấp ${k.castleLv})</div><div class="text-[9.5px] text-[#5C4634]">+5k/quân (max 50k) &amp; +2.400 HP • ${upgCastCost}💰</div></button>
          </div>
        `;
      } else if (kvkHubTab === 'hospital') {
        const now = Date.now();
        let totalHealCost = 0; k.woundedPool.forEach(b => { totalHealCost += getHealCostForBatch(b); }); totalHealCost = Math.max(15, totalHealCost);
        bodyHtml = `
          <div class="rounded-xl border-2 border-[#C9A24B] bg-[#FFF8EB] p-3 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div><div class="font-royal text-sm font-extrabold text-[#8B1E1E]">🏥 Quân Y Viện — Cứu Chữa Thương Binh</div><div class="text-[10.5px] text-[#5C4634]">Không chữa kịp trong 24 giờ, thương binh sẽ <strong>tử trận &amp; mất hẳn</strong>!</div></div>
              <div class="flex items-center gap-1.5 shrink-0">
                ${typeof renderAutoPillHtml === 'function' ? renderAutoPillHtml('autoKvkHospital', 'Tự cứu thương') : ''}
                <span class="text-xs font-extrabold text-[#991B1B]">🩺 ${totalWounded.toLocaleString('vi-VN')}</span>
              </div>
            </div>
            ${k.woundedPool.length ? `
              <div class="space-y-1.5">${k.woundedPool.map(batch => {
                const remSec = Math.max(0, Math.ceil(((Number(batch.expiresAt) || now) - now) / 1000));
                return `<div class="rounded-lg border border-[#D9C9A8] bg-[#FFFDF8] p-2 flex items-center justify-between gap-2 text-[11px]"><div><strong>🪖 Thương binh quân ta</strong> <span class="text-[#765840]">(trận đánh ${escapeCloudHtml(batch.oppName || 'Chiến trường')})</span> • 🩺 <strong>${getBatchTroopCount(batch).toLocaleString('vi-VN')}</strong> lính<div class="text-[9.5px] text-[#991B1B] font-bold">⏳ Hết hạn sau: ${Math.floor(remSec / 3600)}g ${String(Math.floor((remSec % 3600) / 60)).padStart(2, '0')}p ${String(remSec % 60).padStart(2, '0')}s • Phí cứu: ${getHealCostForBatch(batch)}💰</div></div><button type="button" data-kvk-heal-batch="${batch.id}" class="btn-gold px-2.5 py-1 rounded-lg text-[10px] shrink-0">💊 Cứu quân ta</button></div>`;
              }).join('')}</div>
              <div class="grid grid-cols-2 gap-2 pt-1"><button id="kvk-btn-heal-all" type="button" class="btn-gold py-2 rounded-xl text-xs">💊 Cứu Hết (${totalHealCost}💰)</button><button id="kvk-btn-dismiss-wounded" type="button" class="btn-danger py-2 rounded-xl text-xs">💀 Bỏ Mặc (Mất Hẳn)</button></div>
            ` : `<div class="text-xs text-[#166534] font-semibold text-center py-2">✨ Không có thương binh nào đang chờ cứu chữa.</div>`}
          </div>
          <div class="rounded-xl border border-[#7F1D1D]/50 bg-[#FFFDF8] p-3 space-y-2">
            <div class="flex items-center justify-between gap-2"><div class="font-royal text-xs font-extrabold text-[#7F1D1D]">⚰️ Bảng Tổng Lính Đã Chết (Tử Trận Vĩnh Viễn)</div><span class="text-xs font-extrabold text-[#991B1B]">💀 ${totalDead.toLocaleString('vi-VN')} lính</span></div>
            <div class="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-[10px]">${KVK_UNIT_TYPES.map(u => `<div class="rounded-lg border border-[#E5D5B5] bg-[#FAF5EB] p-2 text-center"><div class="font-bold">${u.icon} ${u.name.split(' ')[0]}</div><div class="text-xs font-extrabold text-[#991B1B]">${(k.deadTotals[u.key] || 0).toLocaleString('vi-VN')}</div></div>`).join('')}</div>
            <div class="max-h-36 overflow-y-auto"><table class="kvk-dead-table"><thead><tr><th>Năm</th><th>Chiến trường</th><th>Tử trận</th><th>Nguyên nhân</th></tr></thead><tbody>${k.deadRecords.length ? k.deadRecords.slice(0, 12).map(r => `<tr><td>Năm ${r.year || 1}</td><td>${escapeCloudHtml(r.oppName || '-')}</td><td class="font-extrabold text-[#991B1B]">-${Number(r.total || 0).toLocaleString('vi-VN')}</td><td>${escapeCloudHtml(r.reason || '')}</td></tr>`).join('') : `<tr><td colspan="4" class="text-center text-[#765840] py-2">Chưa có lính tử trận vĩnh viễn.</td></tr>`}</tbody></table></div>
          </div>
        `;
      } else {
        bodyHtml = `
          <div class="rounded-xl border border-[#C9A24B] bg-[#FFF8EB] p-3 space-y-2">
            <div class="flex items-center justify-between gap-2"><span class="font-royal text-sm font-extrabold text-[#8B1E1E]">👑 Địa Vị Hoàng Triều</span><span class="text-[11px] font-bold text-[#5C4634]">🏆 ${k.wins || 0} Thắng • 💀 ${k.losses || 0} Bại</span></div>
            ${k.vassalOf ? `<div class="rounded-xl border border-[#DC2626] bg-[#FEF2F2] p-2.5 flex items-center justify-between gap-2"><div class="text-xs text-[#7F1D1D]"><strong>⛓️ Chư Hầu của ${escapeCloudHtml(k.vassalOf.name)}</strong></div><button id="kvk-btn-revolt-vassal" type="button" class="btn-danger px-3 py-1.5 rounded-lg text-[11px]">⚔️ Khởi Nghĩa</button></div>` : `<div class="text-xs font-bold text-[#166534]">✨ Độc Lập Tự Chủ — Chưa thần phục nước nào.</div>`}
          </div>
          <div class="rounded-xl border border-[#D9C9A8] bg-[#FFFDF8] p-3 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-1.5"><div class="font-royal text-xs font-extrabold text-[#8B1E1E]">🏴 Các Nước Chư Hầu (${k.vassals.length})</div><div class="flex items-center gap-1.5">${typeof renderAutoPillHtml === 'function' ? renderAutoPillHtml('autoKvkTribute', 'Tự thu cống') : ''}<button type="button" id="kvk-btn-sync-vassals" class="btn-soft px-2 py-0.5 rounded-lg text-[10px]">🔄 Đồng bộ</button></div></div>
            ${k.vassals.length ? k.vassals.map((v, idx) => `<div class="flex items-center justify-between gap-2 p-2 rounded-lg border border-[#E5D5B5] bg-[#FAF5EB]"><div class="min-w-0"><div class="text-xs font-bold text-[#3A2618] truncate">🏴 ${escapeCloudHtml(v.name)}</div><div class="text-[10px] text-[#765840]">Thu phục năm ${v.sinceYear || 1}</div></div><button type="button" data-kvk-tribute="${idx}" class="${(state.year || 1) > (v.lastTributeYear || 0) ? 'btn-gold' : 'btn-soft opacity-60'} px-2.5 py-1 rounded-lg text-[10.5px] shrink-0">${(state.year || 1) > (v.lastTributeYear || 0) ? '💰 Thu cống (+80)' : 'Đã nộp năm nay'}</button></div>`).join('') : `<div class="text-xs text-[#765840] text-center py-2">Chưa thu phục Chư Hầu nào.</div>`}
          </div>
          <div class="rounded-xl border border-[#D9C9A8] bg-[#FFFDF8] p-3 space-y-1.5">
            <div class="font-royal text-xs font-extrabold text-[#8B1E1E]">📜 Chiến Tích Gần Đây</div>
            <div class="max-h-36 overflow-y-auto space-y-1 text-[11px] text-[#5C4634]">${k.history.length ? k.history.slice(0, 12).map(h => `<div>• ${escapeCloudHtml(h)}</div>`).join('') : '<div class="text-center py-2">Chưa có trận KvK nào.</div>'}</div>
          </div>
        `;
      }

      openModal(
        '⚔️ Chiến Trường KvK 1v1',
        `
          <div class="space-y-3">
            <div class="flex items-center justify-between gap-2 pb-1">
              <span class="text-[11px] font-bold text-[#7A1212]">⚔️ Tổng chiến công KvK: <strong>${Number(k.meritPoints || 0).toLocaleString('vi-VN')}</strong></span>
              <div class="flex items-center gap-1.5 shrink-0"><button type="button" onclick="openKvkMeritLeaderboard()" class="btn-gold px-2.5 py-1 rounded-lg text-[10.5px] shrink-0">🏆 BXH Chiến Công</button></div>
            </div>
            <div class="grid grid-cols-3 sm:grid-cols-6 gap-1">
              <button type="button" data-kvk-tab="war" class="wardrobe-tab py-1.5 px-1 rounded-xl text-[10px] font-bold ${kvkHubTab === 'war' ? 'active' : ''}">⚔️ Xuất Chinh</button>
              <button type="button" data-kvk-tab="defense" class="wardrobe-tab py-1.5 px-1 rounded-xl text-[10px] font-bold ${kvkHubTab === 'defense' ? 'active' : ''}">🛡️ Thủ Thành</button>
              <button type="button" data-kvk-tab="gear" class="wardrobe-tab py-1.5 px-1 rounded-xl text-[10px] font-bold ${kvkHubTab === 'gear' ? 'active' : ''}">🎒 Trang Bị</button>
              <button type="button" data-kvk-tab="train" class="wardrobe-tab py-1.5 px-1 rounded-xl text-[10px] font-bold ${kvkHubTab === 'train' ? 'active' : ''}">🪖 Huấn Luyện</button>
              <button type="button" data-kvk-tab="hospital" class="wardrobe-tab py-1.5 px-1 rounded-xl text-[10px] font-bold ${kvkHubTab === 'hospital' ? 'active' : ''}">🏥 Quân Y${totalWounded > 0 ? ` (${totalWounded})` : ''}</button>
              <button type="button" data-kvk-tab="vassal" class="wardrobe-tab py-1.5 px-1 rounded-xl text-[10px] font-bold ${kvkHubTab === 'vassal' ? 'active' : ''}">👑 Chư Hầu</button>
            </div>
            ${bodyHtml}
          </div>
        `,
        'kvk_hub'
      );

      if (preserveScroll && modalCardEl) requestAnimationFrame(() => { modalCardEl.scrollTop = prevModalScroll; });
      if (typeof bindAutoPillButtons === 'function') bindAutoPillButtons(() => openKvkHubModal(kvkHubTab, '', true));

      stopKvkHospitalCountdown();
      if (kvkHubTab === 'hospital' && k.woundedPool.length) {
        kvkHospitalTimer = setInterval(() => {
          if (currentModalType !== 'kvk_hub' || kvkHubTab !== 'hospital') { stopKvkHospitalCountdown(); return; }
          processKvkWoundedExpiry(true);
          openKvkHubModal('hospital', '', true);
        }, 1000);
      }

      document.querySelectorAll('[data-kvk-tab]').forEach(btn => btn.addEventListener('click', () => openKvkHubModal(btn.dataset.kvkTab)));
      document.getElementById('kvk-btn-pick-all-25')?.addEventListener('click', () => {
        const targetIds = gens.slice(0, KVK_MAX_SLOTS).map(g => g.id);
        kvkSelectedGeneralIds = targetIds;
        k.selectedGeneralIds = targetIds.slice(0, KVK_MAX_SLOTS);
        persistKvkBackup(k); saveGame();
        if (typeof syncMyProfileToCloud === 'function') syncMyProfileToCloud(true);
        showToast(`🎖️ Đã chọn đủ ${targetIds.length}/${KVK_MAX_SLOTS} tướng xuất chinh!`, true);
        openKvkHubModal('war', '', true);
      });
      document.querySelectorAll('[data-kvk-gen]').forEach(el => el.addEventListener('click', (e) => {
        if (e.target.closest('[data-kvk-cycle-unit]')) return;
        const gid = el.dataset.kvkGen;
        if (kvkSelectedGeneralIds.includes(gid)) { if (kvkSelectedGeneralIds.length > 1) kvkSelectedGeneralIds = kvkSelectedGeneralIds.filter(x => x !== gid); }
        else { if (kvkSelectedGeneralIds.length >= KVK_MAX_SLOTS) kvkSelectedGeneralIds.shift(); kvkSelectedGeneralIds.push(gid); }
        k.selectedGeneralIds = kvkSelectedGeneralIds.slice(0, KVK_MAX_SLOTS);
        persistKvkBackup(k); saveGame();
        if (typeof syncMyProfileToCloud === 'function') syncMyProfileToCloud(true);
        openKvkHubModal('war', '', true);
      }));
      document.querySelectorAll('[data-kvk-cycle-unit]').forEach(btn => btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const gid = btn.dataset.kvkCycleUnit;
        const idx = KVK_UNIT_TYPES.findIndex(u => u.key === (kvkSquadUnitTypeMap[gid] || 'infantry'));
        kvkSquadUnitTypeMap[gid] = KVK_UNIT_TYPES[(idx + 1) % KVK_UNIT_TYPES.length].key;
        k.squadUnitTypeMap = Object.assign({}, kvkSquadUnitTypeMap);
        persistKvkBackup(k); saveGame();
        if (typeof syncMyProfileToCloud === 'function') syncMyProfileToCloud(true);
        openKvkHubModal('war', '', true);
      }));
      document.querySelectorAll('[data-kvk-opp]').forEach(btn => btn.addEventListener('click', () => { kvkSelectedOppKey = btn.dataset.kvkOpp; openKvkHubModal('war', '', true); }));

      document.getElementById('kvk-btn-start-siege')?.addEventListener('click', async () => {
        const isNpcKey = KVK_NPC_KINGDOMS.some(x => x.userKey === kvkSelectedOppKey);
        if (!isNpcKey && typeof fetchCloudProfile === 'function') {
          try { await fetchCloudProfile(kvkSelectedOppKey, true); } catch (e) {}
        }
        const opp = buildOpponentKvkProfile(kvkSelectedOppKey);
        if (!opp) return;
        if (!opp.isNpc && getKvkPeaceShieldRemainingMs(opp.peaceShieldUntil) > 0) return showToast('🔰 Đối phương đang bật Khiên Thủ Thành, chưa thể công thành!', true);
        if (!opp.isNpc) {
          if (getKvkPeaceShieldRemainingMs(k.peaceShieldUntil) > 0) { k.peaceShieldUntil = 0; persistKvkBackup(k); }
          if (typeof syncMyProfileToCloud === 'function') syncMyProfileToCloud(true);
        }
        startKvkBattleSession(opp, { mode: 'siege' });
      });
      document.getElementById('kvk-btn-send-live-invite')?.addEventListener('click', async () => {
        if (typeof fetchCloudProfile === 'function') {
          try { await fetchCloudProfile(kvkSelectedOppKey, true); } catch (e) {}
        }
        const opp = buildOpponentKvkProfile(kvkSelectedOppKey);
        if (!opp) return;
        if (!opp.isNpc && getKvkPeaceShieldRemainingMs(opp.peaceShieldUntil) > 0) return showToast('🔰 Đối phương đang bật Khiên Thủ Thành!', true);
        if (getKvkPeaceShieldRemainingMs(k.peaceShieldUntil) > 0) { k.peaceShieldUntil = 0; persistKvkBackup(k); }
        if (typeof syncMyProfileToCloud === 'function') syncMyProfileToCloud(true);
        sendKvkLiveChallenge(opp);
      });
      [document.getElementById('kvk-btn-revolt-top'), document.getElementById('kvk-btn-revolt-vassal')].forEach(b => {
        if (b && k.vassalOf) b.addEventListener('click', () => {
          const ov = k.vassalOf;
          let opp = buildOpponentKvkProfile(ov.key);
          if (!opp) {
            const fallbackNpc = buildOpponentKvkProfile(KVK_NPC_KINGDOMS[2].userKey);
            opp = Object.assign({}, fallbackNpc, {
              userKey: ov.key,
              isNpc: String(ov.key || '').startsWith('npc_'),
              displayName: ov.name || fallbackNpc.displayName,
              eraLabel: ov.eraLabel || fallbackNpc.eraLabel,
              peaceShieldUntil: 0
            });
          } else {
            // Khởi nghĩa giành độc lập là nội chiến giải phóng -> không bị chặn bởi khiên ngoại giao
            opp = Object.assign({}, opp, { peaceShieldUntil: 0 });
          }
          if (getKvkPeaceShieldRemainingMs(k.peaceShieldUntil) > 0) {
            k.peaceShieldUntil = 0; persistKvkBackup(k); syncMyProfileToCloud(false);
          }
          startKvkBattleSession(opp, { mode: 'siege', isRevolt: true });
        });
      });

      // --- Sự kiện tab Thủ Thành ---
      document.getElementById('kvk-btn-upg-wall')?.addEventListener('click', async () => {
        if (k.wallLv >= 10) return showToast('Tường Thành đã đạt cấp tối đa!', true);
        const cost = 90 + k.wallLv * 75;
        const res = await showTreasuryPurchaseModal({ icon: '🧱', title: 'Nâng Tường Thành & Hào Sâu', message: `Nâng lên <strong>Cấp ${k.wallLv + 1}</strong> (+2.600 HP thành &amp; tăng giáp thủ thành)?`, price: cost, confirmVerb: 'Nâng cấp' });
        if (!res || !res.confirmed) return;
        if (!spendSharedTreasury(cost, res.source).ok) return showToast('Chưa đủ ngân khố!', true);
        k.wallLv += 1; persistKvkBackup(k); saveGame(); syncMyProfileToCloud(false); renderAll();
        showToast(`🧱 Tường Thành lên Cấp ${k.wallLv}!`, true);
        if (!isDynastyCollapseOpen()) openKvkHubModal('defense', '', true);
      });
      document.getElementById('kvk-btn-upg-tower')?.addEventListener('click', async () => {
        if (k.towerLv >= 10) return showToast('Tháp Tiễn đã đạt cấp tối đa!', true);
        const cost = 95 + k.towerLv * 80;
        const res = await showTreasuryPurchaseModal({ icon: '🗼', title: 'Nâng Tháp Tiễn & Hỏa Pháo', message: `Nâng lên <strong>Cấp ${k.towerLv + 1}</strong> (tăng số mũi tên bắn ra, tầm bắn &amp; sát thương thủ thành)?`, price: cost, confirmVerb: 'Nâng cấp' });
        if (!res || !res.confirmed) return;
        if (!spendSharedTreasury(cost, res.source).ok) return showToast('Chưa đủ ngân khố!', true);
        k.towerLv += 1; persistKvkBackup(k); saveGame(); syncMyProfileToCloud(false); renderAll();
        showToast(`🗼 Tháp Tiễn lên Cấp ${k.towerLv}!`, true);
        if (!isDynastyCollapseOpen()) openKvkHubModal('defense', '', true);
      });
      document.getElementById('kvk-btn-upg-vault')?.addEventListener('click', async () => {
        if (k.vaultLv >= 10) return showToast('Mật Khố đã đạt cấp tối đa!', true);
        const cost = 85 + k.vaultLv * 70;
        const res = await showTreasuryPurchaseModal({ icon: '🔐', title: 'Nâng Mật Khố Bảo Hộ', message: `Nâng lên <strong>Cấp ${k.vaultLv + 1}</strong> (tăng ngân khố bất khả xâm phạm, chặn cướp &amp; kháng Chư Hầu)?`, price: cost, confirmVerb: 'Nâng cấp' });
        if (!res || !res.confirmed) return;
        if (!spendSharedTreasury(cost, res.source).ok) return showToast('Chưa đủ ngân khố!', true);
        k.vaultLv += 1; persistKvkBackup(k); saveGame(); syncMyProfileToCloud(false); renderAll();
        showToast(`🔐 Mật Khố lên Cấp ${k.vaultLv}!`, true);
        if (!isDynastyCollapseOpen()) openKvkHubModal('defense', '', true);
      });
      document.getElementById('kvk-btn-toggle-garrison')?.addEventListener('click', () => {
        k.garrisonMode = k.garrisonMode === 'hold' ? 'counter' : 'hold';
        persistKvkBackup(k); saveGame(); syncMyProfileToCloud(false);
        showToast(k.garrisonMode === 'hold' ? '🛡️ Đã chuyển sang Cố Thủ Cửa Cung!' : '⚔️ Đã chuyển sang Chủ Động Phản Công!', true);
        openKvkHubModal('defense', '', true);
      });
      document.querySelectorAll('[data-kvk-shield-h]').forEach(btn => btn.addEventListener('click', async () => {
        const hrs = Math.max(8, Math.min(24, Number(btn.dataset.kvkShieldH) || 8));
        const price = Math.max(80, Number(btn.dataset.kvkShieldCost) || 120);
        const res = await showTreasuryPurchaseModal({
          icon: '🔰',
          title: `Đóng Cổng Thành (${hrs} Giờ)`,
          message: `Bật Khiên Miễn Chiến bảo vệ Cung Thành trong <strong>${hrs} giờ</strong> khỏi mọi cuộc công thành?`,
          price,
          confirmVerb: 'Kích hoạt'
        });
        if (!res || !res.confirmed) return;
        if (!spendSharedTreasury(price, res.source).ok) return showToast('Chưa đủ ngân khố!', true);
        k.peaceShieldUntil = Date.now() + hrs * 60 * 60 * 1000;
        persistKvkBackup(k); saveGame(); syncMyProfileToCloud(true); renderAll();
        showToast(`🔰 Đã đóng cổng thành — Miễn Chiến ${hrs} giờ!`, true);
        openKvkHubModal('defense', '', true);
      }));

      document.getElementById('kvk-btn-toggle-shop')?.addEventListener('click', () => { kvkGearShopCollapsed = !kvkGearShopCollapsed; openKvkHubModal('gear', '', true); });
      document.getElementById('kvk-btn-collapse-all-gens')?.addEventListener('click', () => { kvkGearRowExpanded = {}; openKvkHubModal('gear', '', true); });
      document.getElementById('kvk-btn-auto-equip')?.addEventListener('click', () => {
        const activeGens = gens.filter(g => kvkSelectedGeneralIds.includes(g.id)).slice(0, KVK_MAX_SLOTS);
        const bestBySlot = {};
        ['weapon', 'armor', 'mount'].forEach(sl => {
          const owned = KVK_GEAR_CATALOG.filter(x => x.slot === sl && k.gearInventory.includes(x.id)).sort((a, b) => (b.atk + b.def + b.hpPct) - (a.atk + a.def + a.hpPct));
          bestBySlot[sl] = owned[0] ? owned[0].id : '';
        });
        activeGens.forEach(g => {
          k.squadGear[g.id] = {};
          ['weapon', 'armor', 'mount'].forEach(sl => { if (bestBySlot[sl]) k.squadGear[g.id][sl] = bestBySlot[sl]; });
        });
        persistKvkBackup(k); saveGame(); if (typeof syncMyProfileToCloud === 'function') syncMyProfileToCloud(true);
        showToast('⚡ Đã tự động lắp trang bị mạnh nhất cho tất cả tướng!', true);
        openKvkHubModal('gear', '', true);
      });
      document.querySelectorAll('[data-kvk-buy-gear]').forEach(btn => btn.addEventListener('click', async () => {
        const it = getGearById(btn.dataset.kvkBuyGear); if (!it || k.gearInventory.includes(it.id)) return;
        const res = await showTreasuryPurchaseModal({ icon: it.icon, title: `Mua ${it.name}`, message: `Mua trang bị <strong>${it.name}</strong>?`, price: it.cost, confirmVerb: 'Mua' });
        if (!res || !res.confirmed) return;
        if (!spendSharedTreasury(it.cost, res.source).ok) return showToast('Chưa đủ ngân khố!', true);
        k.gearInventory.push(it.id); persistKvkBackup(k); saveGame(); if (typeof syncMyProfileToCloud === 'function') syncMyProfileToCloud(true); renderAll();
        showToast(`🎒 Đã mua ${it.name}!`, true);
        openKvkHubModal('gear', '', true);
      }));
      const loadoutList = document.getElementById('kvk-gear-loadout-list');
      if (loadoutList) {
        const activeGens = gens.filter(g => kvkSelectedGeneralIds.includes(g.id)).slice(0, KVK_MAX_SLOTS);
        bindKvkGearRowEvents(loadoutList, activeGens, k);
      }

      document.querySelectorAll('[data-kvk-train]').forEach(btn => btn.addEventListener('click', async () => {
        const uKey = btn.dataset.kvkTrain, qty = Math.max(500, Number(btn.dataset.kvkQty) || 500);
        const uMeta = KVK_UNIT_TYPES.find(u => u.key === uKey); if (!uMeta) return;
        const cap = getKvkMaxTroopCap(), curTot = getKvkTotalTroops(k.troops);
        if (curTot >= cap) return showToast(`Đã đầy sức chứa (${cap.toLocaleString('vi-VN')})!`, true);
        const addQty = Math.min(qty, cap - curTot), cost = Math.max(5, Math.round((addQty / 500) * uMeta.costPer500));
        const res = await showTreasuryPurchaseModal({ icon: uMeta.icon, title: `Huấn Luyện ${uMeta.name}`, message: `Chiêu mộ <strong>+${addQty.toLocaleString('vi-VN')} ${uMeta.name}</strong>?`, price: cost, confirmVerb: 'Huấn luyện' });
        if (!res || !res.confirmed) return;
        if (!spendSharedTreasury(cost, res.source).ok) return showToast('Chưa đủ ngân khố!', true);
        k.troops[uKey] = Math.min(KVK_MAX_TOTAL_TROOPS, (k.troops[uKey] || 0) + addQty);
        state.military = clamp((state.military || 70) + (addQty >= 3000 ? 2 : 1));
        persistKvkBackup(k); saveGame(); syncMyProfileToCloud(false); renderAll();
        showToast(`🪖 +${addQty.toLocaleString('vi-VN')} ${uMeta.name}!`, true);
        if (!isDynastyCollapseOpen()) openKvkHubModal('train', '', true);
      }));

      document.getElementById('kvk-btn-upg-barracks')?.addEventListener('click', async () => {
        if (k.barracksLv >= 10) return showToast('Doanh Trại đã tối đa!', true);
        const cost = 80 + k.barracksLv * 65;
        const res = await showTreasuryPurchaseModal({ icon: '🏕️', title: 'Nâng Doanh Trại', message: `Nâng lên <strong>Cấp ${k.barracksLv + 1}</strong>?`, price: cost, confirmVerb: 'Nâng cấp' });
        if (!res || !res.confirmed) return;
        if (!spendSharedTreasury(cost, res.source).ok) return showToast('Chưa đủ ngân khố!', true);
        k.barracksLv += 1; persistKvkBackup(k); saveGame(); syncMyProfileToCloud(false); renderAll();
        showToast(`🏕️ Doanh Trại lên Cấp ${k.barracksLv}!`, true);
        if (!isDynastyCollapseOpen()) openKvkHubModal('train', '', true);
      });
      document.getElementById('kvk-btn-upg-castle')?.addEventListener('click', async () => {
        if (k.castleLv >= 10) return showToast('Cung Thành đã tối đa!', true);
        const cost = 110 + k.castleLv * 85;
        const res = await showTreasuryPurchaseModal({ icon: '🏯', title: 'Nâng Cung Thành', message: `Nâng lên <strong>Cấp ${k.castleLv + 1}</strong> (Max/quân ${getKvkSquadTroopCapByCastle(k.castleLv + 1).toLocaleString('vi-VN')})?`, price: cost, confirmVerb: 'Nâng cấp' });
        if (!res || !res.confirmed) return;
        if (!spendSharedTreasury(cost, res.source).ok) return showToast('Chưa đủ ngân khố!', true);
        k.castleLv += 1; persistKvkBackup(k); saveGame(); syncMyProfileToCloud(false); renderAll();
        showToast(`🏯 Cung Thành lên Cấp ${k.castleLv}!`, true);
        if (!isDynastyCollapseOpen()) openKvkHubModal('train', '', true);
      });

      document.getElementById('kvk-btn-heal-all')?.addEventListener('click', async () => {
        let cost = 0; k.woundedPool.forEach(b => { cost += getHealCostForBatch(b); }); cost = Math.max(15, cost);
        const res = await showTreasuryPurchaseModal({ icon: '🏥', title: 'Cứu Chữa Thương Binh', message: `Cứu hết <strong>${getKvkTotalWounded(k).toLocaleString('vi-VN')}</strong> thương binh?`, price: cost, confirmVerb: 'Cứu chữa' });
        if (!res || !res.confirmed) return;
        const r = healAllWoundedBatches(res.source); if (!r.ok) return showToast(r.msg, true);
        saveGame(); syncMyProfileToCloud(false); renderAll();
        showToast(`🏥 Đã cứu sống ${r.healed.toLocaleString('vi-VN')} lính!`, true);
        openKvkHubModal('hospital');
      });
      document.querySelectorAll('[data-kvk-heal-batch]').forEach(btn => btn.addEventListener('click', async () => {
        const batch = k.woundedPool.find(x => x.id === btn.dataset.kvkHealBatch); if (!batch) return;
        const cost = getHealCostForBatch(batch);
        const res = await showTreasuryPurchaseModal({ icon: '💊', title: 'Cứu Chữa', message: `Cứu <strong>${getBatchTroopCount(batch).toLocaleString('vi-VN')}</strong> thương binh?`, price: cost, confirmVerb: 'Cứu chữa' });
        if (!res || !res.confirmed) return;
        if (!spendSharedTreasury(cost, res.source).ok) return showToast('Chưa đủ ngân khố!', true);
        const cap = getKvkMaxTroopCap(); let curTot = getKvkTotalTroops(k.troops), healed = 0;
        const ov = { infantry: 0, cavalry: 0, spearmen: 0, archers: 0, royalGuard: 0 };
        KVK_UNIT_TYPES.forEach(u => { const n = Math.max(0, Math.floor(Number(batch.troops[u.key]) || 0)); const put = Math.min(n, Math.max(0, cap - curTot)); k.troops[u.key] = (k.troops[u.key] || 0) + put; curTot += put; healed += put; if (n - put > 0) ov[u.key] += (n - put); });
        k.woundedPool = k.woundedPool.filter(x => x.id !== batch.id);
        recordKvkDeadSoldiers(ov, 'Quân Y Quá Tải', 'Vượt sức chứa');
        persistKvkBackup(k); saveGame(); renderAll(); showToast(`💊 Đã cứu sống ${healed.toLocaleString('vi-VN')} lính!`, true); openKvkHubModal('hospital');
      }));
      document.getElementById('kvk-btn-dismiss-wounded')?.addEventListener('click', async () => {
        const ok = await showRoyalConfirmModal({ icon: '💀', title: 'Bỏ Mặc Thương Binh', message: 'Không cứu chữa thì lính sẽ chết và mất hẳn. Xác nhận?', confirmText: '💀 Chấp nhận', cancelText: 'Quay lại' });
        if (!ok) return;
        const dead = dismissAllWoundedToDead(); saveGame(); renderAll(); showToast(`💀 ${dead.toLocaleString('vi-VN')} lính đã tử trận vĩnh viễn!`, true); openKvkHubModal('hospital');
      });
      document.getElementById('kvk-btn-sync-vassals')?.addEventListener('click', async () => {
        if (typeof fetchCloudProfile === 'function' && Array.isArray(k.vassals)) {
          await Promise.all(k.vassals.filter(v => v && !String(v.key).startsWith('npc_')).map(v => fetchCloudProfile(v.key, true).catch(() => {})));
        }
        const removed = syncFreedVassalsFromCloud(k);
        showToast(removed > 0 ? `🗽 Đã cập nhật: ${removed} nước đã giành lại độc lập!` : '✅ Danh sách Chư Hầu đã đồng bộ chính xác!', true);
        openKvkHubModal('vassal', '', true);
      });
      document.querySelectorAll('[data-kvk-tribute]').forEach(btn => btn.addEventListener('click', () => {
        const v = k.vassals[Number(btn.dataset.kvkTribute)]; if (!v || (state.year || 1) <= (v.lastTributeYear || 0)) return;
        v.lastTributeYear = state.year || 1; state.treasury = Math.max(0, state.treasury + 80);
        k.history.unshift(`Năm ${state.year}: Thu cống Chư Hầu ${v.name} (+80💰).`);
        saveGame(); renderAll(); showToast(`💰 Thu cống +80 lượng từ ${v.name}!`, true); openKvkHubModal('vassal');
      }));
    }

    // ---------- ĐỒ HỌA CHI TIẾT: RẢI CỎ & CÂY TỰ NHIÊN BẰNG PRNG + CUNG THÀNH + CUNG THỦ ----------
    function createKvkFormationSlots(unitKey) {
      const slots = [];
      const rows = unitKey === 'cavalry'
        ? [
            { dx: -14,  ys: [-36, -12, 12, 36] },
            { dx: -40,  ys: [-56, -34, -11, 11, 34, 56] },
            { dx: -66,  ys: [-68, -46, -23, 0, 23, 46, 68] },
            { dx: -94,  ys: [-72, -48, -24, 0, 24, 48, 72] },
            { dx: -122, ys: [-62, -38, -13, 13, 38, 62] },
            { dx: -148, ys: [-52, -31, -10, 10, 31, 52] }
          ]
        : [
            { dx: -10,  ys: [-60, -43, -26, -9, 9, 26, 43, 60] },
            { dx: -30,  ys: [-68, -51, -34, -17, 0, 17, 34, 51, 68] },
            { dx: -50,  ys: [-64, -46, -28, -9, 9, 28, 46, 64] },
            { dx: -70,  ys: [-70, -52, -35, -17, 0, 17, 35, 52, 70] },
            { dx: -90,  ys: [-64, -46, -28, -9, 9, 28, 46, 64] },
            { dx: -110, ys: [-58, -39, -19, 0, 19, 39, 58] },
            { dx: -130, ys: [-50, -33, -17, 0, 17, 33, 50] }
          ];
      rows.forEach((row, rIdx) => row.ys.forEach((dy, cIdx) => {
        const jx = Math.sin(rIdx * 3.1 + cIdx * 1.9) * 2.4;
        const jy = Math.cos(rIdx * 2.3 + cIdx * 2.7) * 2.0;
        slots.push({ dx: row.dx + jx, dy: dy + jy, p: rIdx * 0.85 + cIdx * 0.62 });
      }));
      slots.sort((a, b) => a.dy - b.dy);
      return slots;
    }

    function drawKvkPainterlyTree(ctx, x, y, r, tone, style = 'pine') {
      ctx.save();
      ctx.fillStyle = 'rgba(10, 26, 12, 0.32)';
      ctx.beginPath(); ctx.ellipse(x + r * 0.40, y + r * 0.68, r * 1.24, r * 0.54, 0.12, 0, Math.PI * 2); ctx.fill();

      if (style === 'bamboo') {
        [-r * 0.32, 0, r * 0.34].forEach((ox, idx) => {
          ctx.strokeStyle = idx === 1 ? '#15803D' : '#166534';
          ctx.lineWidth = Math.max(2.6, r * 0.14);
          ctx.beginPath();
          ctx.moveTo(x + ox, y + r * 0.72);
          ctx.quadraticCurveTo(x + ox + 3, y - r * 0.15, x + ox + (idx - 1) * 5, y - r * 1.05);
          ctx.stroke();
          ctx.fillStyle = idx === 1 ? '#4ADE80' : '#22C55E';
          ctx.beginPath(); ctx.ellipse(x + ox - r * 0.28, y - r * 0.78, r * 0.42, r * 0.18, -0.42, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.ellipse(x + ox + r * 0.30, y - r * 0.92, r * 0.38, r * 0.16, 0.38, 0, Math.PI * 2); ctx.fill();
        });
        ctx.restore();
        return;
      }

      if (style === 'willow') {
        ctx.fillStyle = '#4A2F1B';
        ctx.beginPath();
        ctx.moveTo(x - 4, y + r * 0.85); ctx.lineTo(x - 2.2, y - r * 0.12);
        ctx.lineTo(x + 2.2, y - r * 0.12); ctx.lineTo(x + 4, y + r * 0.85);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#15803D';
        ctx.beginPath(); ctx.ellipse(x, y - r * 0.25, r * 1.08, r * 0.74, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#4ADE80';
        ctx.beginPath(); ctx.ellipse(x - r * 0.18, y - r * 0.42, r * 0.72, r * 0.48, -0.1, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(34, 197, 94, 0.78)';
        ctx.lineWidth = 2.0;
        for (let vx = -r * 0.78; vx <= r * 0.78; vx += r * 0.26) {
          ctx.beginPath();
          ctx.moveTo(x + vx, y - r * 0.15);
          ctx.quadraticCurveTo(x + vx * 1.12, y + r * 0.38, x + vx * 0.95, y + r * 0.84);
          ctx.stroke();
        }
        ctx.restore();
        return;
      }

      // Thân cây có vân vỏ
      ctx.fillStyle = '#4A2F1B';
      ctx.beginPath();
      ctx.moveTo(x - 4.2, y + r * 0.88); ctx.lineTo(x - 2.4, y - r * 0.1);
      ctx.lineTo(x + 2.4, y - r * 0.1); ctx.lineTo(x + 4.2, y + r * 0.88);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#6B4423';
      ctx.fillRect(x - 1.5, y, 2.2, r * 0.72);

      const pal = style === 'peach'
        ? ['#8B224C', '#DB4B7D', '#F9A8D4', '#FFF1F2']
        : (style === 'apricot'
          ? ['#92400E', '#D97706', '#FACC15', '#FEF9C3']
          : (tone === 0 ? ['#123319', '#215628', '#3B8236', '#7CC258']
            : (tone === 1 ? ['#173D1E', '#2B6830', '#4D9441', '#90CC64']
              : ['#102D18', '#1E4C27', '#327238', '#6AB052'])));
      const lobes = [
        [0, 0, r * 0.98],
        [-r * 0.56, r * 0.16, r * 0.68],
        [r * 0.56, r * 0.18, r * 0.66],
        [-r * 0.28, -r * 0.44, r * 0.74],
        [r * 0.30, -r * 0.36, r * 0.66],
        [0, -r * 0.64, r * 0.48]
      ];
      ctx.fillStyle = pal[0]; lobes.forEach(([ox, oy, lr]) => { ctx.beginPath(); ctx.arc(x + ox + 1.8, y + oy + 2.0, lr, 0, Math.PI * 2); ctx.fill(); });
      ctx.fillStyle = pal[1]; lobes.forEach(([ox, oy, lr]) => { ctx.beginPath(); ctx.arc(x + ox, y + oy, lr * 0.88, 0, Math.PI * 2); ctx.fill(); });
      ctx.fillStyle = pal[2]; [[-r * 0.28, -r * 0.36, r * 0.56], [r * 0.20, -r * 0.24, r * 0.46], [-r * 0.04, -r * 0.56, r * 0.36]].forEach(([ox, oy, lr]) => { ctx.beginPath(); ctx.arc(x + ox, y + oy, lr, 0, Math.PI * 2); ctx.fill(); });
      ctx.fillStyle = pal[3]; ctx.beginPath(); ctx.arc(x - r * 0.30, y - r * 0.46, r * 0.28, 0, Math.PI * 2); ctx.fill();
      if (style === 'peach' || style === 'apricot') {
        // Cánh hoa rụng rải nhẹ quanh gốc cây
        ctx.fillStyle = pal[2];
        for (let k = 0; k < 5; k++) {
          const pa = k * 1.3 + x * 0.02;
          ctx.beginPath(); ctx.arc(x + Math.cos(pa) * r * 0.95, y + r * 0.72 + Math.sin(pa) * r * 0.32, 2.2, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
    }

    function drawKvkVillageHouse(ctx, x, y, w, h, roofCol, wallCol, isCamp = false) {
      ctx.save();
      ctx.fillStyle = 'rgba(12, 24, 12, 0.32)';
      ctx.beginPath(); ctx.ellipse(x + 6, y + h * 0.42, w * 0.68, h * 0.42, 0, 0, Math.PI * 2); ctx.fill();
      if (isCamp) {
        // Lều quân trại chóp nhọn có cờ hiệu
        ctx.fillStyle = '#F5ECD7'; ctx.strokeStyle = '#78350F'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x - w * 0.5, y + h * 0.42); ctx.lineTo(x, y - h * 0.72); ctx.lineTo(x + w * 0.5, y + h * 0.42); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = roofCol;
        ctx.beginPath(); ctx.moveTo(x - w * 0.24, y - h * 0.16); ctx.lineTo(x, y - h * 0.72); ctx.lineTo(x + w * 0.24, y - h * 0.16); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#3B1E10'; ctx.beginPath(); ctx.arc(x, y + h * 0.42, w * 0.14, Math.PI, 0); ctx.fill();
        ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(x, y - h * 0.72); ctx.lineTo(x, y - h * 1.15); ctx.stroke();
        ctx.fillStyle = roofCol;
        ctx.beginPath(); ctx.moveTo(x, y - h * 1.15); ctx.lineTo(x + 15, y - h * 1.02); ctx.lineTo(x, y - h * 0.90); ctx.closePath(); ctx.fill();
        ctx.restore();
        return;
      }
      ctx.fillStyle = '#D5C39E'; ctx.strokeStyle = '#8C7355'; ctx.lineWidth = 1.4;
      ctx.fillRect(x - w / 2 - 10, y + h / 2 - 2, w + 20, 16); ctx.strokeRect(x - w / 2 - 10, y + h / 2 - 2, w + 20, 16);
      ctx.fillStyle = wallCol; ctx.strokeStyle = '#3B2C20'; ctx.lineWidth = 1.9;
      ctx.fillRect(x - w / 2, y - h / 2, w, h); ctx.strokeRect(x - w / 2, y - h / 2, w, h);
      ctx.fillStyle = '#6B3E26'; ctx.fillRect(x - 7, y + 1, 14, h / 2 - 1);
      ctx.fillStyle = '#FDE047'; ctx.strokeStyle = '#5C3820'; ctx.lineWidth = 1.1;
      ctx.fillRect(x - w / 2 + 7, y - 5, 9, 9); ctx.strokeRect(x - w / 2 + 7, y - 5, 9, 9);
      ctx.fillRect(x + w / 2 - 16, y - 5, 9, 9); ctx.strokeRect(x + w / 2 - 16, y - 5, 9, 9);
      // Mái ngói cong có gờ vàng & đèn lồng hiên nhà
      ctx.fillStyle = roofCol; ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(x - w / 2 - 10, y - h / 2 + 4); ctx.quadraticCurveTo(x, y - h / 2 - 24, x + w / 2 + 10, y - h / 2 + 4); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.45)'; ctx.lineWidth = 1.2;
      for (let gx = -w / 2 + 6; gx <= w / 2 - 6; gx += 9) { ctx.beginPath(); ctx.moveTo(x + gx, y - h / 2 + 3); ctx.lineTo(x + gx * 0.52, y - h / 2 - 9); ctx.stroke(); }
      ctx.fillStyle = '#EF4444'; ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.arc(x - w / 2 - 4, y - h / 2 + 9, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(x + w / 2 + 4, y - h / 2 + 9, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    function buildKvkStaticBgCanvas(b) {
      const off = document.createElement('canvas'); off.width = KVK_MAP_W; off.height = KVK_MAP_H;
      const ctx = off.getContext('2d');
      const rng = kvkMulberry32(972026);
      const midY = KVK_MAP_H * 0.5;

      // Nền thảo nguyên sơn thủy đa tầng ánh nắng
      const grad = ctx.createLinearGradient(0, 0, KVK_MAP_W, KVK_MAP_H);
      grad.addColorStop(0, '#5F9A44');
      grad.addColorStop(0.32, '#4E873B');
      grad.addColorStop(0.5, '#477E38');
      grad.addColorStop(0.72, '#3B6D31');
      grad.addColorStop(1, '#2D5526');
      ctx.fillStyle = grad; ctx.fillRect(0, 0, KVK_MAP_W, KVK_MAP_H);

      // Các vạt đồi nắng ấm, bãi cỏ non & quảng trường đá quanh hai thành
      [
        [980, 480, 680, 340, 'rgba(163, 218, 102, 0.28)'],
        [3220, 1760, 680, 340, 'rgba(148, 202, 92, 0.24)'],
        [1060, 1740, 640, 310, 'rgba(22, 56, 20, 0.22)'],
        [3140, 480, 640, 310, 'rgba(154, 210, 98, 0.26)'],
        [2100, midY, 540, 740, 'rgba(82, 168, 118, 0.18)'],
        [460, midY, 520, 720, 'rgba(214, 194, 150, 0.38)'],
        [KVK_MAP_W - 460, midY, 520, 720, 'rgba(202, 184, 166, 0.36)']
      ].forEach(([cx, cy, rx, ry, col]) => {
        const rg = ctx.createRadialGradient(cx, cy, 35, cx, cy, Math.max(rx, ry));
        rg.addColorStop(0, col); rg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = rg; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
      });

      // Những mảng cỏ dập dờn tự nhiên giúp bản đồ lớn có chiều sâu rõ nét
      for (let i = 0; i < 240; i++) {
        const px = 220 + rng() * (KVK_MAP_W - 440), py = 70 + rng() * (KVK_MAP_H - 140);
        const rx = 38 + rng() * 115, ry = rx * (0.45 + rng() * 0.4);
        ctx.fillStyle = rng() > 0.5 ? 'rgba(142, 204, 92, 0.10)' : 'rgba(18, 52, 20, 0.11)';
        ctx.beginPath(); ctx.ellipse(px, py, rx, ry, rng() * Math.PI, 0, Math.PI * 2); ctx.fill();
      }

      // Rải 2.600 bụi cỏ, dương xỉ & khóm hoa dại 5 sắc tự nhiên khắp bản đồ
      const wildFlowerCols = ['#FEF08A', '#FFFDF5', '#F9A8D4', '#FDBA74', '#DDD6FE', '#FDE047'];
      for (let i = 0; i < 2600; i++) {
        const gx = 280 + rng() * (KVK_MAP_W - 560);
        const gy = 55 + rng() * (KVK_MAP_H - 110);
        if (Math.abs(gx - getKvkRiverCenterX(gy)) < 138) continue;
        const rType = rng();
        if (rType < 0.22) {
          // Cụm hoa 3-4 bông + nhụy sáng
          const fc = wildFlowerCols[Math.floor(rng() * wildFlowerCols.length)];
          ctx.fillStyle = fc;
          const cnt = 2 + Math.floor(rng() * 3);
          for (let k = 0; k < cnt; k++) {
            const ox = (rng() - 0.5) * 14, oy = (rng() - 0.5) * 10;
            ctx.beginPath(); ctx.arc(gx + ox, gy + oy, 2.0 + rng() * 1.4, 0, Math.PI * 2); ctx.fill();
          }
          ctx.fillStyle = '#FEF9C3';
          ctx.beginPath(); ctx.arc(gx, gy, 1.0, 0, Math.PI * 2); ctx.fill();
        } else {
          // Bụi cỏ 3 ngọn mềm mại
          ctx.strokeStyle = rType < 0.62 ? 'rgba(168, 224, 108, 0.48)' : 'rgba(20, 56, 20, 0.34)';
          ctx.lineWidth = 1.5;
          const h = 5 + rng() * 5.5;
          ctx.beginPath();
          ctx.moveTo(gx, gy); ctx.lineTo(gx - 3.2, gy - h);
          ctx.moveTo(gx, gy); ctx.lineTo(gx + 0.5, gy - h * 1.15);
          ctx.moveTo(gx, gy); ctx.lineTo(gx + 3.4, gy - h * 0.9);
          ctx.stroke();
        }
      }

      const { bridges, mountains } = getKvkObstacles();
      ctx.lineCap = 'round';
      const drawRoad = (fn, wO, wI) => {
        ctx.strokeStyle = 'rgba(72, 54, 34, 0.45)'; ctx.lineWidth = wO + 10; ctx.beginPath(); fn(); ctx.stroke();
        ctx.strokeStyle = '#8C7046'; ctx.lineWidth = wO; ctx.beginPath(); fn(); ctx.stroke();
        ctx.strokeStyle = '#DFC99F'; ctx.lineWidth = wI; ctx.beginPath(); fn(); ctx.stroke();
        ctx.setLineDash([18, 20]); ctx.strokeStyle = 'rgba(122, 96, 58, 0.38)'; ctx.lineWidth = 2.6; ctx.beginPath(); fn(); ctx.stroke(); ctx.setLineDash([]);
      };
      drawRoad(() => { ctx.moveTo(420, midY); ctx.lineTo(bridges[1].x, bridges[1].y); ctx.lineTo(KVK_MAP_W - 420, midY); }, 98, 64);
      drawRoad(() => { ctx.moveTo(480, midY); ctx.quadraticCurveTo(bridges[0].x * 0.52, bridges[0].y, bridges[0].x, bridges[0].y); ctx.quadraticCurveTo(bridges[0].x + (KVK_MAP_W - 480 - bridges[0].x) * 0.48, bridges[0].y, KVK_MAP_W - 480, midY); }, 70, 42);
      drawRoad(() => { ctx.moveTo(480, midY); ctx.quadraticCurveTo(bridges[2].x * 0.52, bridges[2].y, bridges[2].x, bridges[2].y); ctx.quadraticCurveTo(bridges[2].x + (KVK_MAP_W - 480 - bridges[2].x) * 0.48, bridges[2].y, KVK_MAP_W - 480, midY); }, 70, 42);

      // Dòng sông rộng uốn lượn 5 tầng màu nước ngọc bích
      const traceRiver = () => { ctx.beginPath(); ctx.moveTo(getKvkRiverCenterX(-40), -40); for (let y = 0; y <= KVK_MAP_H + 50; y += 36) ctx.lineTo(getKvkRiverCenterX(y), y); };
      const strokeRiver = (col, w) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'butt'; traceRiver(); ctx.stroke(); };
      strokeRiver('rgba(154, 134, 92, 0.58)', 244);
      strokeRiver('#C8B486', 222);
      strokeRiver('#38B2C4', 186);
      strokeRiver('#176D94', 142);
      strokeRiver('#0D4566', 74);

      // Lá sen, hoa sen hồng & lau sậy dọc hai bên bờ sông
      for (let sy = 90; sy < KVK_MAP_H - 90; sy += 78) {
        if (bridges.some(br => Math.abs(sy - br.y) < br.h * 0.72)) continue;
        const rcx = getKvkRiverCenterX(sy);
        [-1, 1].forEach(side => {
          const lx = rcx + side * (62 + rng() * 20);
          const ly = sy + (rng() - 0.5) * 28;
          ctx.fillStyle = '#15803D';
          ctx.beginPath(); ctx.arc(lx, ly, 9 + rng() * 5, 0.3, Math.PI * 1.9); ctx.lineTo(lx, ly); ctx.fill();
          if (rng() < 0.65) {
            ctx.fillStyle = '#F472B6'; ctx.beginPath(); ctx.arc(lx, ly - 1.5, 4.2, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#FEF08A'; ctx.beginPath(); ctx.arc(lx, ly - 1.5, 1.5, 0, Math.PI * 2); ctx.fill();
          }
          // Khóm lau sậy ven bờ cát
          const reedX = rcx + side * (104 + rng() * 14);
          ctx.strokeStyle = '#3F6212'; ctx.lineWidth = 1.8;
          for (let rk = -1; rk <= 1; rk++) {
            ctx.beginPath(); ctx.moveTo(reedX + rk * 4, ly + 6); ctx.lineTo(reedX + rk * 6, ly - 10 - rng() * 6); ctx.stroke();
          }
        });
      }

      // 3 Đại Cầu Hoàng Gia bắc qua sông (lan can sơn son, trụ sư tử vàng, vạc lửa đầu cầu)
      bridges.forEach(br => {
        const bx = br.x - br.w / 2, by = br.y - br.h / 2;
        ctx.fillStyle = 'rgba(4, 20, 36, 0.52)'; ctx.fillRect(bx + 12, by + 16, br.w, br.h);
        ctx.fillStyle = '#DDD0B4'; ctx.strokeStyle = '#4A3B2B'; ctx.lineWidth = 4;
        ctx.fillRect(bx, by, br.w, br.h); ctx.strokeRect(bx, by, br.w, br.h);
        // Phiến đá lát cầu & họa tiết giữa cầu
        ctx.strokeStyle = 'rgba(88, 70, 48, 0.35)'; ctx.lineWidth = 1.8;
        for (let px = bx + 22; px < bx + br.w; px += 22) { ctx.beginPath(); ctx.moveTo(px, by + 10); ctx.lineTo(px, by + br.h - 10); ctx.stroke(); }
        ctx.fillStyle = 'rgba(180, 142, 82, 0.25)';
        ctx.fillRect(bx + 12, by + br.h * 0.34, br.w - 24, br.h * 0.32);
        // Lan can sơn son thếp vàng
        ctx.fillStyle = '#8B1E1E'; ctx.fillRect(bx - 4, by - 6, br.w + 8, 13); ctx.fillRect(bx - 4, by + br.h - 7, br.w + 8, 13);
        ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 1.4;
        ctx.strokeRect(bx - 4, by - 6, br.w + 8, 13); ctx.strokeRect(bx - 4, by + br.h - 7, br.w + 8, 13);
        ctx.fillStyle = '#FDE047';
        for (let px = bx + 10; px <= bx + br.w - 10; px += 38) {
          ctx.fillRect(px - 5, by - 9, 10, 10); ctx.fillRect(px - 5, by + br.h - 1, 10, 10);
        }
        // 4 Vạc lửa đá ở 4 đầu cầu
        [[bx - 12, by - 8], [bx + br.w + 12, by - 8], [bx - 12, by + br.h + 8], [bx + br.w + 12, by + br.h + 8]].forEach(([fx, fy]) => {
          ctx.fillStyle = '#44403C'; ctx.beginPath(); ctx.arc(fx, fy, 11, 0, Math.PI * 2); ctx.fill();
          const fg = ctx.createRadialGradient(fx, fy, 2, fx, fy, 28);
          fg.addColorStop(0, 'rgba(254, 240, 138, 0.85)');
          fg.addColorStop(0.4, 'rgba(249, 115, 22, 0.45)');
          fg.addColorStop(1, 'rgba(249, 115, 22, 0)');
          ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(fx, fy, 28, 0, Math.PI * 2); ctx.fill();
        });
      });

      // 10 Dãy Núi Non Bộ nhiều tầng đá, sườn sáng/tối & đỉnh tuyết
      mountains.forEach(m => {
        ctx.fillStyle = 'rgba(10, 22, 12, 0.42)';
        ctx.beginPath(); ctx.ellipse(m.x + 18, m.y + 26, m.rx * 1.12, m.ry * 0.74, 0, 0, Math.PI * 2); ctx.fill();
        // Chân núi xanh rêu
        ctx.fillStyle = '#365336';
        ctx.beginPath(); ctx.ellipse(m.x, m.y + m.ry * 0.42, m.rx * 1.04, m.ry * 0.56, 0, 0, Math.PI * 2); ctx.fill();
        // Thân núi đá xám xanh
        const mg = ctx.createLinearGradient(m.x - m.rx, m.y - m.ry, m.x + m.rx, m.y + m.ry * 0.5);
        mg.addColorStop(0, '#94A3B8'); mg.addColorStop(0.45, '#475569'); mg.addColorStop(1, '#1E293B');
        ctx.fillStyle = mg; ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(m.x - m.rx, m.y + m.ry * 0.46);
        ctx.lineTo(m.x - m.rx * 0.62, m.y - m.ry * 0.58);
        ctx.lineTo(m.x - m.rx * 0.24, m.y - m.ry * 0.42);
        ctx.lineTo(m.x, m.y - m.ry * 1.06);
        ctx.lineTo(m.x + m.rx * 0.36, m.y - m.ry * 0.48);
        ctx.lineTo(m.x + m.rx * 0.68, m.y - m.ry * 0.66);
        ctx.lineTo(m.x + m.rx, m.y + m.ry * 0.46);
        ctx.quadraticCurveTo(m.x, m.y + m.ry * 0.96, m.x - m.rx, m.y + m.ry * 0.46);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        // Sườn nắng
        ctx.fillStyle = 'rgba(226, 232, 240, 0.35)';
        ctx.beginPath(); ctx.moveTo(m.x - m.rx * 0.85, m.y + m.ry * 0.42); ctx.lineTo(m.x - m.rx * 0.62, m.y - m.ry * 0.58); ctx.lineTo(m.x, m.y - m.ry * 1.06); ctx.lineTo(m.x - m.rx * 0.05, m.y + m.ry * 0.58); ctx.closePath(); ctx.fill();
        // Đỉnh tuyết trắng
        ctx.fillStyle = '#F8FAFC';
        ctx.beginPath(); ctx.moveTo(m.x, m.y - m.ry * 1.06); ctx.lineTo(m.x - m.rx * 0.26, m.y - m.ry * 0.48); ctx.lineTo(m.x - m.rx * 0.04, m.y - m.ry * 0.58); ctx.lineTo(m.x + m.rx * 0.24, m.y - m.ry * 0.46); ctx.closePath(); ctx.fill();
      });

      // Hào chông gỗ phòng thủ trước cổng 2 Hoàng Thành (đối xứng công bằng, chừa rộng trục đại lộ giữa)
      const drawKvkPalisadeLine = (px, y1, y2, dir) => {
        ctx.save();
        // Rãnh đất nông sau hàng chông
        ctx.strokeStyle = 'rgba(54, 38, 22, 0.42)'; ctx.lineWidth = 14; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(px - dir * 5, y1); ctx.lineTo(px - dir * 5, y2); ctx.stroke();
        // Thanh xà ngang liên kết hàng chông
        ctx.strokeStyle = '#6B4423'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(px, y1); ctx.lineTo(px, y2); ctx.stroke();
        for (let sy = y1; sy <= y2; sy += 24) {
          // Bóng chông
          ctx.strokeStyle = 'rgba(18, 24, 14, 0.38)'; ctx.lineWidth = 4.2;
          ctx.beginPath(); ctx.moveTo(px - dir * 4, sy + 5); ctx.lineTo(px + dir * 24, sy + 1); ctx.stroke();
          // Cọc gỗ vót nhọn hướng ra chiến trường
          ctx.strokeStyle = '#7C4D25'; ctx.lineWidth = 4.2;
          ctx.beginPath(); ctx.moveTo(px - dir * 6, sy); ctx.lineTo(px + dir * 22, sy - 6); ctx.stroke();
          // Mũi chông bọc sắt sáng
          ctx.fillStyle = '#E2E8F0';
          ctx.beginPath();
          ctx.moveTo(px + dir * 20, sy - 6);
          ctx.lineTo(px + dir * 29, sy - 8);
          ctx.lineTo(px + dir * 21, sy - 2);
          ctx.closePath(); ctx.fill();
        }
        ctx.restore();
      };
      drawKvkPalisadeLine(518, 660, 980, 1);
      drawKvkPalisadeLine(518, 1260, 1580, 1);
      drawKvkPalisadeLine(KVK_MAP_W - 518, 660, 980, -1);
      drawKvkPalisadeLine(KVK_MAP_W - 518, 1260, 1580, -1);

      // Làng mạc lệch tự nhiên & Doanh trại tiền tiêu gần 3 đầu cầu (đối xứng tâm 180° — công bằng & đồng bộ Host/Guest)
      const isFlipped = Boolean(b && !b.isHost);
      const mapX = (x) => isFlipped ? (KVK_MAP_W - x) : x;
      const drawForwardCamp = (cx, cy, isLeftSide) => {
        const tentRoof = isLeftSide ? '#B91C1C' : '#6D28D9';
        const tentWall = isLeftSide ? '#FAF0DC' : '#F3E8FF';
        ctx.save();
        // Nền đất nén quanh tiền đồn
        ctx.fillStyle = 'rgba(132, 108, 72, 0.34)';
        ctx.beginPath(); ctx.ellipse(cx, cy + 4, 84, 52, 0, 0, Math.PI * 2); ctx.fill();
        // Hàng rào gỗ tiền tiêu
        ctx.strokeStyle = '#5C3A1E'; ctx.lineWidth = 3; ctx.setLineDash([12, 6]);
        ctx.beginPath(); ctx.ellipse(cx, cy + 4, 78, 46, 0, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
        // 2 Lều quân & đống lửa trại
        drawKvkVillageHouse(ctx, cx - 24, cy - 8, 46, 36, tentRoof, tentWall, true);
        drawKvkVillageHouse(ctx, cx + 26, cy + 12, 40, 32, tentRoof, tentWall, true);
        // Lửa trại ấm ở giữa tiền đồn
        ctx.fillStyle = '#44403C'; ctx.beginPath(); ctx.arc(cx + 2, cy - 12, 6.5, 0, Math.PI * 2); ctx.fill();
        const fg = ctx.createRadialGradient(cx + 2, cy - 12, 1, cx + 2, cy - 12, 20);
        fg.addColorStop(0, 'rgba(254, 240, 138, 0.92)');
        fg.addColorStop(0.5, 'rgba(249, 115, 22, 0.45)');
        fg.addColorStop(1, 'rgba(249, 115, 22, 0)');
        ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(cx + 2, cy - 12, 20, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      };
      // 6 Tiền Đồn Trấn Cầu (3 bên phe ta + 3 bên địch, bố trí tự nhiên gần 3 đầu cầu)
      [
        [1685, 392, true],  [KVK_MAP_W - 1685, 1848, false],
        [1590, 965, true],  [KVK_MAP_W - 1590, 1275, false],
        [1715, 1852, true], [KVK_MAP_W - 1715, 388, false]
      ].forEach(([rawX, cy, hostLeft]) => {
        const finalX = mapX(rawX);
        const onLeftScreen = finalX < KVK_MAP_W * 0.5;
        drawForwardCamp(finalX, cy, onLeftScreen);
      });

      // Làng mạc ven kinh thành (bố trí so le tự nhiên, không đều tăm tắp)
      [
        [205, 345, false], [378, 276, false], [552, 378, true],
        [242, 1845, false], [418, 1938, false], [588, 1812, true]
      ].forEach(([rawX, hy, isCamp], i) => {
        const x1 = mapX(rawX), y1 = hy;
        const x2 = mapX(KVK_MAP_W - rawX), y2 = KVK_MAP_H - hy;
        const left1 = x1 < KVK_MAP_W * 0.5;
        drawKvkVillageHouse(ctx, x1, y1, isCamp ? 52 : 62, isCamp ? 40 : 38, left1 ? (isCamp ? '#B91C1C' : (i % 2 ? '#475569' : '#334155')) : (isCamp ? '#6D28D9' : (i % 2 ? '#5B21B6' : '#4C1D95')), left1 ? '#F5E8CE' : '#EFEAFD', isCamp);
        drawKvkVillageHouse(ctx, x2, y2, isCamp ? 52 : 62, isCamp ? 40 : 38, !left1 ? (isCamp ? '#B91C1C' : (i % 2 ? '#475569' : '#334155')) : (isCamp ? '#6D28D9' : (i % 2 ? '#5B21B6' : '#4C1D95')), !left1 ? '#F5E8CE' : '#EFEAFD', isCamp);
      });

      // Đá tảng có rêu xanh
      b.rocks.forEach(r => {
        ctx.fillStyle = 'rgba(12, 24, 12, 0.30)'; ctx.beginPath(); ctx.ellipse(r.x + 4, r.y + 4, r.w * 1.5, r.h * 1.25, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#57534E'; ctx.beginPath(); ctx.ellipse(r.x, r.y, r.w * 1.48, r.h * 1.32, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#A8A29E'; ctx.beginPath(); ctx.ellipse(r.x - 3.5, r.y - 3.5, r.w * 0.78, r.h * 0.65, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(74, 222, 128, 0.35)'; ctx.beginPath(); ctx.ellipse(r.x + 3, r.y + 2, r.w * 0.55, r.h * 0.42, 0, 0, Math.PI * 2); ctx.fill();
      });

      // Vẽ toàn bộ 145 cây (Đào, Mai vàng, Liễu ven sông, Trúc, Thông) sắp thứ tự theo trục Y
      b.trees.slice().sort((a, c) => a.y - c.y).forEach((t, idx) => {
        let style = 'pine';
        const distRiv = Math.abs(t.x - getKvkRiverCenterX(t.y));
        if (distRiv < 260) style = 'willow';
        else if (t.x < 780 || t.x > KVK_MAP_W - 780) style = (idx % 3 === 0) ? 'peach' : ((idx % 3 === 1) ? 'apricot' : 'pine');
        else if (idx % 5 === 0) style = 'bamboo';
        else if (idx % 7 === 0) style = 'peach';
        drawKvkPainterlyTree(ctx, t.x, t.y, t.r * 1.55, t.tone, style);
      });
      return off;
    }

    function buildKvkCastleSprite(isAlly, castleLv = 1, towerLv = 1) {
      const off = document.createElement('canvas'); off.width = 560; off.height = 840;
      const ctx = off.getContext('2d'); const cx = 280, cy = 420, dir = isAlly ? 1 : -1;
      const wallRed = isAlly ? '#991B1B' : '#3B1D63';
      const wallDeep = isAlly ? '#6B0F0F' : '#241042';
      const roofGold = isAlly ? '#F4C542' : '#A78BFA';
      const roofHi = isAlly ? '#FEF08A' : '#DDD6FE';
      const roofDark = isAlly ? '#92400E' : '#312E81';
      const trimGold = isAlly ? '#FEF08A' : '#E9D5FF';

      // Hào nước xanh ngọc quanh Hoàng Thành + bờ đá chạm khắc
      const moatG = ctx.createLinearGradient(cx - 156, cy - 350, cx + 156, cy + 350);
      moatG.addColorStop(0, '#0E5B7D'); moatG.addColorStop(0.5, '#1D7FA8'); moatG.addColorStop(1, '#0C4A6E');
      ctx.fillStyle = moatG; ctx.strokeStyle = '#9C8A68'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.roundRect(cx - 154, cy - 352, 308, 704, 14); ctx.fill(); ctx.stroke();
      // Viền gợn sóng trong hào nước
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.34)'; ctx.lineWidth = 2;
      ctx.strokeRect(cx - 144, cy - 342, 288, 684);

      // Cầu đá hoàng gia dẫn ra tiền tuyến (có lan can son & trụ vàng)
      const brX = cx + (isAlly ? 104 : -194);
      ctx.fillStyle = '#DDD0B4'; ctx.strokeStyle = '#574734'; ctx.lineWidth = 3;
      ctx.fillRect(brX, cy - 52, 90, 104); ctx.strokeRect(brX, cy - 52, 90, 104);
      ctx.fillStyle = wallRed;
      ctx.fillRect(brX, cy - 56, 90, 10); ctx.fillRect(brX, cy + 46, 90, 10);
      ctx.fillStyle = '#FACC15';
      for (let bx = brX + 10; bx <= brX + 80; bx += 22) { ctx.fillRect(bx - 3, cy - 58, 6, 6); ctx.fillRect(bx - 3, cy + 52, 6, 6); }

      // Sân Ngự Triều lát đá trắng & Đan Bệ rồng chầu
      ctx.fillStyle = '#EAE0CA'; ctx.fillRect(cx - 126, cy - 324, 252, 648);
      ctx.strokeStyle = 'rgba(120, 100, 74, 0.28)'; ctx.lineWidth = 1.2;
      for (let gy = cy - 308; gy <= cy + 308; gy += 30) { ctx.beginPath(); ctx.moveTo(cx - 122, gy); ctx.lineTo(cx + 122, gy); ctx.stroke(); }
      for (let gx = cx - 100; gx <= cx + 100; gx += 40) { ctx.beginPath(); ctx.moveTo(gx, cy - 318); ctx.lineTo(gx, cy + 318); ctx.stroke(); }
      // Thảm đỏ Đan Bệ dẫn từ Ngọ Môn vào Chính Điện
      ctx.fillStyle = isAlly ? 'rgba(185, 28, 28, 0.65)' : 'rgba(91, 33, 182, 0.65)';
      ctx.fillRect(cx - 16, cy - 26, dir * 124, 52);
      ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 1.8;
      ctx.strokeRect(cx - 16, cy - 26, dir * 124, 52);

      // Tường thành đá dày kiên cố + ụ châu mai
      ctx.strokeStyle = '#57534E'; ctx.lineWidth = 22; ctx.strokeRect(cx - 122, cy - 320, 244, 640);
      ctx.strokeStyle = '#292524'; ctx.lineWidth = 2.8; ctx.strokeRect(cx - 133, cy - 331, 266, 662); ctx.strokeRect(cx - 111, cy - 309, 222, 618);
      ctx.fillStyle = '#D6D3D1';
      for (let wy = cy - 314; wy <= cy + 300; wy += 24) { ctx.fillRect(cx - 133, wy, 8, 13); ctx.fillRect(cx + 125, wy, 8, 13); }

      // Đại Điện Trung Tâm (Thái Hòa Điện — mái lưu ly đa tầng theo cấp cung thành)
      const hx = cx - dir * 22, hy = cy;
      ctx.fillStyle = 'rgba(18, 12, 10, 0.34)'; ctx.fillRect(hx - 64 + 10, hy - 112 + 12, 128, 224);
      ctx.fillStyle = '#F7F2E8'; ctx.strokeStyle = '#A8A29E'; ctx.lineWidth = 2.4;
      ctx.fillRect(hx - 66, hy - 116, 132, 232); ctx.strokeRect(hx - 66, hy - 116, 132, 232);
      ctx.fillStyle = wallRed; ctx.fillRect(hx - 54, hy - 100, 108, 200);
      ctx.strokeStyle = trimGold; ctx.lineWidth = 2.4; ctx.strokeRect(hx - 54, hy - 100, 108, 200);
      // Hàng cột son viền vàng
      ctx.fillStyle = wallDeep;
      for (let py = hy - 84; py <= hy + 84; py += 34) { ctx.fillRect(hx - 52, py - 4, 8, 8); ctx.fillRect(hx + 44, py - 4, 8, 8); }

      const drawTierRoof = (rx, ry, rw, rh) => {
        const rg = ctx.createLinearGradient(rx - rw, ry - rh, rx + rw, ry + rh);
        rg.addColorStop(0, roofHi); rg.addColorStop(0.5, roofGold); rg.addColorStop(1, roofDark);
        ctx.fillStyle = rg; ctx.strokeStyle = roofDark; ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(rx - rw, ry - rh * 0.72);
        ctx.quadraticCurveTo(rx, ry - rh * 1.18, rx + rw, ry - rh * 0.72);
        ctx.lineTo(rx + rw, ry + rh * 0.72);
        ctx.quadraticCurveTo(rx, ry + rh * 0.98, rx - rw, ry + rh * 0.72);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      };
      drawTierRoof(hx, hy, 64, 106);
      drawTierRoof(hx, hy, 44, 76);
      if (castleLv >= 4) drawTierRoof(hx, hy, 28, 48);
      ctx.strokeStyle = '#FEF9C3'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(hx, hy - 68); ctx.lineTo(hx, hy + 62); ctx.stroke();
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath(); ctx.arc(hx, hy - 68, 5, 0, Math.PI * 2); ctx.arc(hx, hy + 62, 5, 0, Math.PI * 2); ctx.fill();

      // 2 Điện Phụ Đông - Tây & 4 Giác Lâu góc thành
      [-206, 206].forEach(dy => {
        ctx.fillStyle = wallRed; ctx.fillRect(cx - 66, cy + dy - 32, 132, 64);
        ctx.strokeStyle = trimGold; ctx.lineWidth = 2; ctx.strokeRect(cx - 66, cy + dy - 32, 132, 64);
        ctx.fillStyle = roofGold; ctx.strokeStyle = roofDark; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(cx - 76, cy + dy - 26); ctx.quadraticCurveTo(cx, cy + dy - 60, cx + 76, cy + dy - 26); ctx.closePath(); ctx.fill(); ctx.stroke();
      });
      [[-122, -320], [122, -320], [-122, 320], [122, 320]].forEach(([tx, ty]) => {
        ctx.fillStyle = wallRed; ctx.fillRect(cx + tx - 30, cy + ty - 28, 60, 56);
        ctx.strokeStyle = trimGold; ctx.lineWidth = 2; ctx.strokeRect(cx + tx - 30, cy + ty - 28, 60, 56);
        ctx.fillStyle = roofGold; ctx.strokeStyle = roofDark;
        ctx.beginPath(); ctx.moveTo(cx + tx - 40, cy + ty - 22); ctx.quadraticCurveTo(cx + tx, cy + ty - 56, cx + tx + 40, cy + ty - 22); ctx.closePath(); ctx.fill(); ctx.stroke();
        // Đèn lồng đỏ góc thành
        ctx.fillStyle = '#EF4444'; ctx.beginPath(); ctx.arc(cx + tx, cy + ty + 16, 4.5, 0, Math.PI * 2); ctx.fill();
      });

      // Song Tháp Tiễn tiền tuyến nhô cao uy nghi (châu mai đá + vọng lâu gỗ + ô bắn tên lửa)
      const tScale = 1.08 + Math.min(0.32, (towerLv - 1) * 0.035);
      [-136, 136].forEach(dy => {
        const tx = cx + dir * 124, ty = cy + dy;
        ctx.fillStyle = 'rgba(12, 8, 8, 0.36)';
        ctx.fillRect(tx - 18 * tScale + 6, ty - 26 * tScale + 8, 40 * tScale, 54 * tScale);
        // Thân tháp đá cao 2 tầng
        ctx.fillStyle = '#57534E'; ctx.strokeStyle = '#1C1917'; ctx.lineWidth = 2.2;
        ctx.fillRect(tx - 20 * tScale, ty - 20 * tScale, 40 * tScale, 46 * tScale);
        ctx.strokeRect(tx - 20 * tScale, ty - 20 * tScale, 40 * tScale, 46 * tScale);
        // Tầng vọng lâu sơn son + ô châu mai bắn tên
        ctx.fillStyle = wallRed; ctx.strokeStyle = trimGold; ctx.lineWidth = 2;
        ctx.fillRect(tx - 22 * tScale, ty - 38 * tScale, 44 * tScale, 24 * tScale);
        ctx.strokeRect(tx - 22 * tScale, ty - 38 * tScale, 44 * tScale, 24 * tScale);
        ctx.fillStyle = '#1C1917';
        ctx.fillRect(tx + dir * 6 * tScale - 4, ty - 31 * tScale, 8, 11);
        // Mái tháp nhô cao + chóp vàng
        ctx.fillStyle = roofGold; ctx.strokeStyle = roofDark; ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(tx - 32 * tScale, ty - 35 * tScale);
        ctx.quadraticCurveTo(tx, ty - 70 * tScale, tx + 32 * tScale, ty - 35 * tScale);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#FEF08A'; ctx.beginPath(); ctx.arc(tx, ty - 54 * tScale, 3.8 * tScale, 0, Math.PI * 2); ctx.fill();
      });

      // Ngọ Môn / Cổng Chính Uy Nghiêm
      const gx = cx + dir * 114, gy = cy;
      ctx.fillStyle = wallRed; ctx.fillRect(gx - 34, gy - 80, 68, 160);
      ctx.strokeStyle = trimGold; ctx.lineWidth = 3; ctx.strokeRect(gx - 34, gy - 80, 68, 160);
      ctx.fillStyle = '#240505'; ctx.beginPath(); ctx.arc(gx, gy - 8, 24, Math.PI, 0); ctx.lineTo(gx + 24, gy + 68); ctx.lineTo(gx - 24, gy + 68); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#FACC15';
      for (let dy = 6; dy <= 54; dy += 12) { ctx.beginPath(); ctx.arc(gx - 10, gy + dy, 2.4, 0, Math.PI * 2); ctx.arc(gx + 10, gy + dy, 2.4, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = roofGold; ctx.strokeStyle = roofDark; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(gx - 52, gy - 66); ctx.quadraticCurveTo(gx, gy - 122, gx + 52, gy - 66); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (castleLv >= 3) { ctx.beginPath(); ctx.moveTo(gx - 38, gy - 92); ctx.quadraticCurveTo(gx, gy - 138, gx + 38, gy - 92); ctx.closePath(); ctx.fill(); ctx.stroke(); }
      ctx.fillStyle = '#FEF08A'; ctx.font = 'bold 14px serif'; ctx.textAlign = 'center';
      ctx.fillText(isAlly ? '午門 • NGỌ MÔN' : '敵城 • ĐỊCH', gx, gy - 54);
      return off;
    }

    function buildSquadsFromArmy(side, gensList, troopsObj, militaryVal, castleLv = 1, garrisonHold = false) {
      const mult = getKvkMilitaryMultiplier(militaryVal);
      const total = getKvkTotalTroops(troopsObj);
      const squadCount = Math.max(1, Math.min(KVK_MAX_SLOTS, gensList.length));
      const perSquadCap = getKvkSquadTroopCapByCastle(castleLv);
      const deployTotal = Math.max(squadCount, Math.min(KVK_MAX_TOTAL_TROOPS, Math.max(300, total), squadCount * perSquadCap));
      const basePerSquad = Math.max(1, Math.min(perSquadCap, Math.floor(deployTotal / squadCount)));
      const extraRem = Math.max(0, deployTotal - basePerSquad * squadCount);
      // Phân bổ đội hình rải đều theo 3 làn chiến thuật (Bắc 550 • Giữa 1120 • Nam 1690), mỗi làn xếp 3x3 gọn gàng không dồn cục!
      const laneCenters = [550, 1120, 1690];
      const rowOffsets = [0, -150, 150];
      return gensList.slice(0, squadCount).map((g, i) => {
        const chosenKey = (side === 'ally' && kvkSquadUnitTypeMap[g.id])
          ? kvkSquadUnitTypeMap[g.id]
          : ((g.unitKey && KVK_UNIT_TYPES.some(u => u.key === g.unitKey)) ? g.unitKey : KVK_UNIT_TYPES[i % KVK_UNIT_TYPES.length].key);
        const uMeta = KVK_UNIT_TYPES.find(u => u.key === chosenKey) || KVK_UNIT_TYPES[0];
        const gb = side === 'ally'
          ? getSquadGearBonus(g.id)
          : (g.gearBonus && typeof g.gearBonus === 'object'
              ? { atk: Number(g.gearBonus.atk) || 0, def: Number(g.gearBonus.def) || 0, hpPct: Number(g.gearBonus.hpPct) || 0, spd: Number(g.gearBonus.spd) || 0 }
              : { atk: 0, def: 0, hpPct: 0, spd: 0 });
        const soldiers = Math.max(1, Math.min(perSquadCap, basePerSquad + (i < extraRem ? 1 : 0)));
        const maxHp = Math.round(soldiers * (2.25 + uMeta.def * 0.068) * mult * (1 + gb.hpPct / 100));
        const laneIdx = i % 3;
        const slotInLane = Math.floor(i / 3);
        const col = slotInLane % 3; // 0: tiền tuyến, 1: trung quân, 2: hậu quân
        const row = Math.floor(slotInLane / 3) % 3;
        const isGarrison = Boolean(garrisonHold && i < 3);
        const baseX = isGarrison ? (740 - col * 60) : (1605 - col * 172 + (row === 0 ? 24 : -14));
        const sx = side === 'ally' ? baseX : (KVK_MAP_W - baseX);
        const sy = Math.max(390, Math.min(KVK_MAP_H - 390, laneCenters[laneIdx] + rowOffsets[row] + (col - 1) * 20));
        return {
          id: `${side}_sq_${i}`, genId: g.id, side, laneIdx, isAllyReinf: false, isGarrison,
          generalName: g.given || g.name || 'Tướng Quân', generalRank: g.rank || 'Tướng', skillName: g.skillName || 'Long Uy Phá Trận',
          unitKey: uMeta.key, unitIcon: uMeta.icon, unitName: uMeta.name, unitColor: KVK_UNIT_FLAG_COLORS[uMeta.key] || uMeta.color, range: uMeta.range || 88,
          atk: Math.round((uMeta.atk + (g.atk || 50) * 0.28 + gb.atk) * mult),
          def: Math.round((uMeta.def + (g.def || 48) * 0.24 + gb.def) * mult),
          spd: Math.max(32, uMeta.spd + gb.spd),
          maxSoldiers: soldiers, soldiers, maxHp, hp: maxHp,
          x: sx, y: sy, tx: null, ty: null,
          orderMode: isGarrison ? 'defend' : 'auto', guardPos: { x: sx, y: sy },
          facing: side === 'ally' ? 1 : -1, moving: false, targetId: null, attackCastle: false, inCombat: false,
          atkCd: 0, attackAnim: 0, hitFlash: 0, dustCd: 0, skillCd: 5 + (i % 3) * 2, skillFlash: 0, animPhase: Math.random() * Math.PI * 2,
          formationSlots: createKvkFormationSlots(uMeta.key), _cachedSoldiers: -1, _tagText: '', _tagW: 0, alive: true
        };
      });
    }

    function startKvkBattleSession(opp, opts = {}) {
      if (!state || !opp) return;
      processKvkWoundedExpiry(true);
      const k = ensureKvkState();
      if (getKvkTotalTroops(k.troops) < 300) { showToast('Quân số quá ít (<300)! Hãy vào Huấn Luyện.', true); openKvkHubModal('train'); return; }
      const allGens = getEligibleKvkGenerals();
      let pickedGens = allGens.filter(g => kvkSelectedGeneralIds.includes(g.id)).slice(0, KVK_MAX_SLOTS);
      if (!pickedGens.length) pickedGens = allGens.slice(0, KVK_MAX_SLOTS);

      closeModal();
      kvkBattle = null; // Đặt sạch trước khi sinh cây/đá theo hệ tọa độ Host chuẩn
      const battleId = opts.battleId || `kvk_${Date.now()}_${Math.floor(Math.random() * 9999)}`;
      const myName = cloudAccount ? getMyDisplayName() : (isVN() ? getVnDynastyName() : getTqDynastyName());
      const myMil = clamp(state.military || 70);
      const isHostSide = opts.isHost !== false;
      const myWallLv = k.wallLv || 1, myTowerLv = k.towerLv || 1, myVaultLv = k.vaultLv || 1;
      const oppWallLv = opp.wallLv || 1, oppTowerLv = opp.towerLv || 1, oppVaultLv = opp.vaultLv || 1;
      const myCastleMax = getKvkCastleMaxHp(k.castleLv, myMil, myWallLv);
      const oppCastleMax = getKvkCastleMaxHp(opp.castleLv || 1, opp.military || 70, oppWallLv);

      const myOwnerKey = (cloudAccount && cloudAccount.userKey) || 'local_player';
      const allySquads = buildSquadsFromArmy('ally', pickedGens, k.troops, myMil, k.castleLv, !isHostSide && k.garrisonMode === 'hold');
      allySquads.forEach(s => { s.ownerKey = myOwnerKey; });
      const enemyGens = (opp.generals || []).slice(0, KVK_MAX_SLOTS);
      if (!enemyGens.length) {
        const fallbackCnt = Math.min(pickedGens.length, 6);
        for (let i = 0; i < fallbackCnt; i++) enemyGens.push({ name: `Địch Tướng ${i + 1}`, rank: 'Tướng', atk: 56 + (opp.castleLv || 1) * 3, def: 52 + (opp.castleLv || 1) * 3, skillName: 'Bá Vương Trảm' });
      }
      const enemySquads = buildSquadsFromArmy('enemy', enemyGens, opp.troops || {}, opp.military || 70, opp.castleLv || 1, isHostSide && opp.garrisonMode === 'hold');
      enemySquads.forEach(s => { s.ownerKey = 'remote_opp'; });

      // Sinh bản đồ cùng seed theo battleId để 2 người chơi thấy chung 1 bản đồ y hệt nhau (giữ sạch mặt 3 đại cầu!)
      const rng = kvkMulberry32(hashSeed(battleId));
      const trees = [], rocks = [], ambients = [];
      let tries = 0;
      while (trees.length < 145 && tries < 1200) {
        tries++;
        const rawTx = 540 + rng() * (KVK_MAP_W - 1080), ty = 95 + rng() * (KVK_MAP_H - 190);
        if (!isPointBlockedByTerrain(rawTx, ty, 52) && Math.abs(rawTx - getKvkRiverCenterX(ty)) > 235 && Math.abs(ty - KVK_MAP_H * 0.5) > 74) {
          const tx = isHostSide ? rawTx : (KVK_MAP_W - rawTx);
          trees.push({ x: tx, y: ty, r: 15 + rng() * 12, tone: Math.floor(rng() * 3) });
        }
      }
      tries = 0;
      while (rocks.length < 52 && tries < 600) {
        tries++;
        const rawRx = 560 + rng() * (KVK_MAP_W - 1120), ry = 130 + rng() * (KVK_MAP_H - 260);
        if (!isPointBlockedByTerrain(rawRx, ry, 52) && Math.abs(rawRx - getKvkRiverCenterX(ry)) > 235) {
          const rx = isHostSide ? rawRx : (KVK_MAP_W - rawRx);
          rocks.push({ x: rx, y: ry, w: 13 + rng() * 10, h: 9 + rng() * 7 });
        }
      }
      for (let i = 0; i < 65; i++) {
        ambients.push({
          x: rng() * KVK_MAP_W, y: rng() * KVK_MAP_H,
          vx: 22 + rng() * 28, vy: 8 + rng() * 16,
          size: 3.0 + rng() * 3.2,
          kind: i % 3 === 0 ? 'ember' : 'petal',
          color: i % 3 === 0 ? '#FDBA74' : (i % 2 === 0 ? '#FBCFE8' : '#FEF08A'),
          phase: rng() * Math.PI * 2
        });
      }

      const initHostFeed = '⚔️ Tranh đoạt 3 Đồn Cầu!';
      const initGuestFeed = '🛡️ Thủ Cửa Cung & 3 Đồn Cầu!';
      kvkBattle = {
        id: battleId, mode: opts.mode || 'siege', isHost: isHostSide, isRevolt: Boolean(opts.isRevolt), opp,
        myName, oppName: opp.displayName || 'Địch Quốc',
        myCastle: { x: 305, y: KVK_MAP_H / 2, hp: myCastleMax, maxHp: myCastleMax, lv: k.castleLv, wallLv: myWallLv, towerLv: myTowerLv, vaultLv: myVaultLv, arrowCd: 0, towerFlash: 0 },
        enemyCastle: { x: KVK_MAP_W - 305, y: KVK_MAP_H / 2, hp: oppCastleMax, maxHp: oppCastleMax, lv: opp.castleLv || 1, wallLv: oppWallLv, towerLv: oppTowerLv, vaultLv: oppVaultLv, arrowCd: 0, towerFlash: 0 },
        bridgesState: KVK_BRIDGE_META.map(m => ({ idx: m.idx, id: m.id, name: m.name, buffShort: m.buffShort, buffIcon: m.buffIcon, y: m.y, owner: 'neutral', prog: 0, contested: false })),
        bridgeHealTimer: 0,
        squads: [...allySquads, ...enemySquads], effects: [], skillEffects: [], slashes: [], particles: [], floatTexts: [], arrows: [], ambients,
        trees, rocks, bgCanvas: null, myCastleSprite: null, enemyCastleSprite: null,
        selectedSquadId: allySquads[0] ? allySquads[0].id : null, selectedUnitGroup: null, dragging: null,
        camera: { zoom: 0.42, x: 0, y: 0, shake: 0, targetX: null, targetY: null, targetZoom: null },
        killFeed: { hostText: initHostFeed, guestText: initGuestFeed, tone: 'neutral', seq: 0, lastAt: 0 },
        lastTowerFeedAt: 0, lastSiegeFeedAt: 0,
        autoBattle: true, guestJoined: !isHostSide, guestAuto: true,
        syncTimer: 0, remoteState: null, lastSyncRecvAt: Date.now(), finalReport: null,
        sosSentKeys: {}, arrivedFriendKeys: {}, reinforcementsReceived: 0,
        allyLuck: 1.0,
        enemyLuck: 1.0,
        phase: 'field', elapsed: 0, timeLimit: KVK_SIEGE_TIME_LIMIT, ended: false, aiTimer: 0, hudTimer: 0.2
      };
      kvkBattle.bgCanvas = buildKvkStaticBgCanvas(kvkBattle);
      kvkBattle.myCastleSprite = buildKvkCastleSprite(true, k.castleLv, myTowerLv);
      kvkBattle.enemyCastleSprite = buildKvkCastleSprite(false, opp.castleLv || 1, oppTowerLv);

      if (!opp.isNpc && cloudDb && cloudAccount) {
        if (kvkBattle.isHost) {
          pushKvkHostStateToCloud(true, false);
          if (!opts.skipAlert) {
            cloudDb.ref(`kvk_invites/${opp.userKey}/${battleId}`).set({
              battleId, type: 'under_attack', fromKey: cloudAccount.userKey, fromName: myName,
              fromEra: isVN() ? getVnDynastyName() : getTqDynastyName(), fromTroops: getKvkTotalTroops(k.troops), ts: Date.now()
            }).catch(() => {});
          }
        } else {
          cloudDb.ref(`kvk_battles/${battleId}/commands`).push({ fromKey: cloudAccount.userKey, type: 'defender_joined', name: myName, ts: Date.now() }).catch(() => {});
        }
        try {
          activeKvkReinfRef = cloudDb.ref(`kvk_battles/${battleId}/reinforcements`);
          activeKvkReinfRef.on('child_added', (snap) => { const rf = snap.val(); if (rf && kvkBattle && !kvkBattle.ended) spawnFriendReinforcementOnMap(rf); });
          activeKvkBattleRef = cloudDb.ref(`kvk_battles/${battleId}/commands`);
          activeKvkBattleRef.on('child_added', (snap) => { const cmd = snap.val(); if (cmd && kvkBattle && !kvkBattle.ended && cmd.fromKey !== cloudAccount.userKey) applyRemoteEnemyKvkCommand(cmd); });
          if (!kvkBattle.isHost) {
            activeKvkStateRef = cloudDb.ref(`kvk_battles/${battleId}/state`);
            activeKvkStateRef.on('value', (snap) => {
              const st = snap.val();
              if (st && kvkBattle && !kvkBattle.ended) applyHostStateSnapshotToGuest(st);
            });
          }
        } catch (e) {}
      }

      renderKvkBattleOverlayShell();
      kvkLastFrameTs = performance.now();
      if (kvkRafId) cancelAnimationFrame(kvkRafId);
      kvkRafId = requestAnimationFrame(kvkBattleLoop);
    }

    function spawnFriendReinforcementOnMap(rf) {
      if (!kvkBattle || kvkBattle.ended || kvkBattle.squads.some(s => s.id === `reinf_${rf.fromKey}`)) return;
      const soldiers = Math.max(800, Math.min(5000, Number(rf.soldiers) || 1800));
      kvkBattle.arrivedFriendKeys[rf.fromKey] = true;
      const forSide = kvkBattle.isHost
        ? (rf.targetSide === 'enemy' ? 'enemy' : 'ally')
        : (rf.targetSide === 'enemy' ? 'ally' : 'enemy');
      kvkBattle.squads.push({
        id: `reinf_${rf.fromKey}`, side: forSide, isAllyReinf: true,
        generalName: rf.fromName || 'Viện Binh', generalRank: 'Viện Quân', skillName: 'Cứu Giá Hộ Thành',
        unitKey: 'cavalry', unitIcon: '🐎', unitName: 'Viện Binh Thiết Kỵ', unitColor: '#0284C7', range: 90,
        atk: 48, def: 42, spd: 64, maxSoldiers: soldiers, soldiers, maxHp: soldiers * 2.6, hp: soldiers * 2.6,
        x: forSide === 'ally' ? 510 : KVK_MAP_W - 510, y: KVK_MAP_H / 2 + ((kvkBattle.reinforcementsReceived % 2 === 0) ? -120 : 120),
        tx: null, ty: null, orderMode: 'auto', guardPos: { x: forSide === 'ally' ? 600 : KVK_MAP_W - 600, y: KVK_MAP_H / 2 },
        targetId: null, attackCastle: false, facing: forSide === 'ally' ? 1 : -1, moving: true, inCombat: false,
        atkCd: 0, attackAnim: 0, hitFlash: 0, dustCd: 0, skillCd: 2, skillFlash: 1, animPhase: 0,
        formationSlots: createKvkFormationSlots('cavalry'), _cachedSoldiers: -1, _tagText: '', _tagW: 0, alive: true
      });
      kvkBattle.reinforcementsReceived += 1;
      showToast(`📯 Viện binh ${rf.fromName || 'Bằng hữu'} đã tới chiến trường!`, true);
      updateKvkSquadStripUI();
    }

    function emitKvkGuestAction(payload) {
      if (!kvkBattle || kvkBattle.opp.isNpc || !cloudDb || !cloudAccount) return;
      cloudDb.ref(`kvk_battles/${kvkBattle.id}/commands`).push(
        Object.assign({ fromKey: cloudAccount.userKey, ts: Date.now() }, payload)
      ).catch(() => {});
    }

    function applyRemoteEnemyKvkCommand(cmd) {
      if (!kvkBattle || !kvkBattle.isHost || kvkBattle.ended) return;
      const b = kvkBattle;
      const enemies = b.squads.filter(s => s.side === 'enemy' && s.alive);
      const allies = b.squads.filter(s => s.side === 'ally' && s.alive);

      if (cmd.type === 'defender_joined') {
        b.mode = 'live'; b.guestJoined = true;
        showToast(`⚔️ ${cmd.name || b.oppName} đã vào thủ thành trực tiếp!`, true);
        pushKvkKillFeed(
          `⚔️ ${cmd.name || b.oppName} đã vào trực tiếp thủ thành!`,
          `🛡️ Bạn đã tiếp quản phòng thủ Cửa Cung!`,
          'neutral',
          true
        );
        pushKvkHostStateToCloud(true, false);
        return;
      }
      if (cmd.type === 'auto_toggle') {
        b.guestAuto = Boolean(cmd.val);
        if (b.guestAuto) enemies.forEach(sq => { sq.orderMode = 'auto'; sq.manualUntil = 0; });
        else enemies.forEach(sq => { if (sq.orderMode === 'auto') sq.orderMode = 'move'; });
        b.syncTimer = Math.max(b.syncTimer || 0, 0.13);
        return;
      }
      if (cmd.type === 'attack_all') {
        b.guestAuto = true;
        enemies.forEach(sq => {
          sq.orderMode = 'auto'; sq.manualUntil = 0;
          if (allies.length) { const n = allies.slice().sort((a, c) => Math.hypot(a.x - sq.x, a.y - sq.y) - Math.hypot(c.x - sq.x, c.y - sq.y))[0]; sq.targetId = n.id; sq.attackCastle = false; sq.tx = n.x; sq.ty = n.y; }
          else { sq.targetId = null; sq.attackCastle = true; sq.tx = b.myCastle.x + 195; sq.ty = b.myCastle.y; }
        });
        b.syncTimer = Math.max(b.syncTimer || 0, 0.13);
        return;
      }
      if (cmd.type === 'defend_all') {
        b.guestAuto = false;
        enemies.forEach((sq, idx) => {
          const ring = idx % 2;
          const t = (Math.floor(idx / 2) + 0.5) / Math.max(1, Math.ceil(enemies.length / 2));
          const ang = -1.12 + t * 2.24;
          const rad = 430 + ring * 135;
          const gx = Math.max(KVK_MAP_W - 920, Math.min(KVK_MAP_W - 480, b.enemyCastle.x - Math.cos(ang) * rad));
          const gy = Math.max(360, Math.min(KVK_MAP_H - 360, b.enemyCastle.y + Math.sin(ang) * rad * 1.18));
          sq.orderMode = 'defend'; sq.manualUntil = 0; sq.guardPos = { x: gx, y: gy }; sq.targetId = null; sq.attackCastle = false; sq.tx = gx; sq.ty = gy;
        });
        b.syncTimer = Math.max(b.syncTimer || 0, 0.13);
        return;
      }
      if (cmd.type === 'skill') {
        const sq = enemies.find(s => s.id === `enemy_sq_${cmd.idx}` || s.id === String(cmd.idx)) || enemies[0];
        if (sq) executeKvkSquadSkill(sq);
        b.syncTimer = Math.max(b.syncTimer || 0, 0.13);
        return;
      }
      if (cmd.type === 'retreat') {
        resolveKvkHostVictoryAndSync('Địch rút lui khỏi chiến trường');
        return;
      }
      if (cmd.type === 'group_move' && cmd.unitKey && typeof cmd.x === 'number' && typeof cmd.y === 'number') {
        b.mode = 'live'; b.guestJoined = true;
        const grp = enemies.filter(s => s.unitKey === cmd.unitKey);
        if (grp.length) {
          const cx = Math.max(150, Math.min(KVK_MAP_W - 150, KVK_MAP_W - cmd.x));
          const cy = Math.max(95, Math.min(KVK_MAP_H - 95, cmd.y));
          let resolvedTargetId = null;
          if (cmd.targetIdx != null && cmd.targetIdx !== '') {
            const tgt = allies.find(a => a.id === `ally_sq_${cmd.targetIdx}` || a.id === String(cmd.targetIdx));
            if (tgt) resolvedTargetId = tgt.id;
          }
          const cols = Math.min(3, Math.max(1, Math.ceil(Math.sqrt(grp.length))));
          grp.forEach((sq, idx) => {
            const c = idx % cols, r = Math.floor(idx / cols);
            const ox = (c - (cols - 1) * 0.5) * 96;
            const oy = (r - (Math.ceil(grp.length / cols) - 1) * 0.5) * 96;
            sq.tx = Math.max(150, Math.min(KVK_MAP_W - 150, cx + (resolvedTargetId ? ox * 0.35 : ox)));
            sq.ty = Math.max(95, Math.min(KVK_MAP_H - 95, cy + (resolvedTargetId ? oy * 0.35 : oy)));
            sq.targetId = resolvedTargetId;
            sq.attackCastle = Boolean(cmd.attackCastle) && !resolvedTargetId;
            sq.orderMode = (resolvedTargetId || sq.attackCastle) ? 'auto' : 'move';
            sq.manualUntil = b.elapsed + 14;
          });
          b.syncTimer = Math.max(b.syncTimer || 0, 0.13);
        }
        return;
      }
      if (cmd.type === 'move' && typeof cmd.x === 'number' && typeof cmd.y === 'number') {
        b.mode = 'live'; b.guestJoined = true;
        const sq = enemies.find(s => s.id === `enemy_sq_${cmd.idx}` || s.id === String(cmd.idx));
        if (sq) {
          sq.tx = Math.max(150, Math.min(KVK_MAP_W - 150, KVK_MAP_W - cmd.x));
          sq.ty = Math.max(90, Math.min(KVK_MAP_H - 90, cmd.y));
          let resolvedTargetId = null;
          if (cmd.targetIdx != null && cmd.targetIdx !== '') {
            const tgt = allies.find(a => a.id === `ally_sq_${cmd.targetIdx}` || a.id === String(cmd.targetIdx));
            if (tgt) resolvedTargetId = tgt.id;
          }
          sq.targetId = resolvedTargetId;
          sq.attackCastle = Boolean(cmd.attackCastle) && !resolvedTargetId;
          sq.orderMode = (resolvedTargetId || sq.attackCastle) ? 'auto' : 'move';
          sq.manualUntil = b.elapsed + 14;
          b.syncTimer = Math.max(b.syncTimer || 0, 0.13);
        }
      }
    }

    function emitKvkLiveCommand(sq, attackCastle = false, targetEnemyId = null) {
      if (!kvkBattle || kvkBattle.opp.isNpc || !cloudDb || !cloudAccount || kvkBattle.isHost) return;
      const tIdx = targetEnemyId ? (String(targetEnemyId).startsWith('reinf_') ? String(targetEnemyId) : Number(String(targetEnemyId).split('_').pop())) : null;
      const sqIdx = String(sq.id).startsWith('reinf_') ? String(sq.id) : (Number(String(sq.id).split('_').pop()) || 0);
      emitKvkGuestAction({
        type: 'move',
        idx: sqIdx,
        x: Math.round(sq.tx != null ? sq.tx : sq.x),
        y: Math.round(sq.ty != null ? sq.ty : sq.y),
        attackCastle: Boolean(attackCastle),
        targetIdx: tIdx
      });
    }

    function pushKvkHostStateToCloud(force = false, forceEnded = false) {
      const b = kvkBattle;
      if (!b || !b.isHost || b.opp.isNpc || !cloudDb || !cloudAccount) return;
      const isEndNow = Boolean(forceEnded || b.ended);
      const sqList = b.squads.map(s => ({
        id: s.id, side: s.side,
        x: Math.round(s.x * 10) / 10, y: Math.round(s.y * 10) / 10,
        vx: s.moving && !s.inCombat ? Math.round(s._vx || 0) : 0,
        vy: s.moving && !s.inCombat ? Math.round(s._vy || 0) : 0,
        hp: Math.round(s.hp), mhp: Math.round(s.maxHp),
        sol: Math.round(s.soldiers), msol: Math.round(s.maxSoldiers),
        f: s.facing, mv: s.moving ? 1 : 0, cb: s.inCombat ? 1 : 0, al: s.alive ? 1 : 0,
        sf: s.skillFlash > 0.2 ? 1 : 0, scd: Math.round((s.skillCd || 0) * 10) / 10,
        uk: s.unitKey, gn: s.generalName, rf: s.isAllyReinf ? 1 : 0
      }));
      const brList = Array.isArray(b.bridgesState)
        ? b.bridgesState.map(bs => ({
            o: bs.owner === 'ally' ? 1 : (bs.owner === 'enemy' ? -1 : 0),
            p: Math.round((bs.prog || 0) * 100),
            c: bs.contested ? 1 : 0
          }))
        : [];
      const kfPayload = b.killFeed
        ? { t: b.killFeed.hostText || '', gt: b.killFeed.guestText || '', tone: b.killFeed.tone || 'neutral', seq: b.killFeed.seq || 0 }
        : null;
      cloudDb.ref(`kvk_battles/${b.id}/state`).set({
        t: Math.round(b.elapsed * 10) / 10,
        lim: b.timeLimit || KVK_SIEGE_TIME_LIMIT,
        mc: Math.round(b.myCastle.hp), mmc: Math.round(b.myCastle.maxHp), mlv: b.myCastle.lv || 1, mwl: b.myCastle.wallLv || 1, mtw: b.myCastle.towerLv || 1, mtf: b.myCastle.towerFlash > 0.05 ? 1 : 0,
        ec: Math.round(b.enemyCastle.hp), mec: Math.round(b.enemyCastle.maxHp), elv: b.enemyCastle.lv || 1, ewl: b.enemyCastle.wallLv || 1, etw: b.enemyCastle.towerLv || 1, etf: b.enemyCastle.towerFlash > 0.05 ? 1 : 0,
        br: brList,
        kf: kfPayload,
        end: isEndNow ? 1 : 0,
        win: b.winnerSide || '',
        rep: b.finalReport || null,
        sq: sqList, ts: Date.now()
      }).catch(() => {});
    }

    function applyHostStateSnapshotToGuest(st) {
      const b = kvkBattle;
      if (!b || b.isHost || !st || b.ended) return;
      const nowPerf = performance.now();
      b.remoteState = st;
      b.lastSyncRecvAt = Date.now();
      b.elapsed = Number(st.t) || b.elapsed;
      if (typeof st.lim === 'number') b.timeLimit = st.lim;
      // Lật góc nhìn chuẩn 100%: enemyCastle của Host chính là myCastle của Guest!
      if (typeof st.ec === 'number') b.myCastle.hp = st.ec;
      if (typeof st.mec === 'number') b.myCastle.maxHp = st.mec;
      if (typeof st.elv === 'number' && b.myCastle.lv !== st.elv) { b.myCastle.lv = st.elv; b.myCastleSprite = null; }
      if (typeof st.ewl === 'number') b.myCastle.wallLv = st.ewl;
      if (typeof st.etw === 'number' && b.myCastle.towerLv !== st.etw) { b.myCastle.towerLv = st.etw; b.myCastleSprite = null; }
      if (st.etf) b.myCastle.towerFlash = Math.max(b.myCastle.towerFlash || 0, 0.25);
      if (typeof st.mc === 'number') b.enemyCastle.hp = st.mc;
      if (typeof st.mmc === 'number') b.enemyCastle.maxHp = st.mmc;
      if (typeof st.mlv === 'number' && b.enemyCastle.lv !== st.mlv) { b.enemyCastle.lv = st.mlv; b.enemyCastleSprite = null; }
      if (typeof st.mwl === 'number') b.enemyCastle.wallLv = st.mwl;
      if (typeof st.mtw === 'number' && b.enemyCastle.towerLv !== st.mtw) { b.enemyCastle.towerLv = st.mtw; b.enemyCastleSprite = null; }
      if (st.mtf) b.enemyCastle.towerFlash = Math.max(b.enemyCastle.towerFlash || 0, 0.25);

      // Đồng bộ 3 Đồn Trấn Cầu Chiến Thuật (lật phe ally <-> enemy & tiến độ prog chuẩn 100%)
      if (Array.isArray(st.br) && Array.isArray(b.bridgesState)) {
        const { bridges } = getKvkObstacles();
        st.br.forEach((rbr, idx) => {
          const bs = b.bridgesState[idx];
          if (!bs || !rbr) return;
          const prevOwner = bs.owner;
          const nextOwner = rbr.o === -1 ? 'ally' : (rbr.o === 1 ? 'enemy' : 'neutral');
          bs.owner = nextOwner;
          bs.prog = -(Number(rbr.p) || 0) / 100;
          bs.contested = Boolean(rbr.c);
          if (prevOwner !== nextOwner && nextOwner !== 'neutral' && bridges[idx]) {
            b.effects.push({ type: 'shockwave', x: bridges[idx].x, y: bridges[idx].y, r: 22, maxR: 200, color: nextOwner === 'ally' ? '#4ADE80' : '#C084FC', life: 0.6, maxLife: 0.6, fill: true });
          }
        });
      }

      // Đồng bộ dòng thông báo chiến sự (Kill Feed) theo đúng góc nhìn của Guest
      if (st.kf && typeof st.kf.seq === 'number' && (!b.killFeed || st.kf.seq > (b.killFeed.seq || 0))) {
        const gTone = st.kf.tone === 'ally' ? 'siege' : (st.kf.tone === 'siege' ? 'ally' : 'neutral');
        const gText = st.kf.gt || st.kf.t || '';
        b.killFeed = { hostText: st.kf.t || '', guestText: gText, tone: st.kf.tone || 'neutral', seq: st.kf.seq, lastAt: Date.now() };
        if (gText) renderKvkKillFeedPill(gText, gTone);
      }

      if (Array.isArray(st.sq)) {
        const seenLocalIds = new Set();
        let addedAny = false;
        st.sq.forEach(rs => {
          const isLocalAlly = rs.side === 'enemy';
          const localSide = isLocalAlly ? 'ally' : 'enemy';
          const localId = rs.id.startsWith('reinf_')
            ? rs.id
            : (isLocalAlly ? rs.id.replace(/^enemy_/, 'ally_') : rs.id.replace(/^ally_/, 'enemy_'));
          seenLocalIds.add(localId);
          let sq = b.squads.find(x => x.id === localId);
          const uMeta = KVK_UNIT_TYPES.find(u => u.key === rs.uk) || KVK_UNIT_TYPES[0];
          const mirrorX = KVK_MAP_W - rs.x;
          const hasRemoteVel = (typeof rs.vx === 'number' && typeof rs.vy === 'number');
          let syncVx = hasRemoteVel ? -rs.vx : 0;
          let syncVy = hasRemoteVel ? rs.vy : 0;
          if (!sq) {
            const spdMag = Math.hypot(syncVx, syncVy);
            if (spdMag > 220) { syncVx = (syncVx / spdMag) * 220; syncVy = (syncVy / spdMag) * 220; }
            sq = {
              id: localId, side: localSide, isAllyReinf: Boolean(rs.rf),
              ownerKey: isLocalAlly ? ((cloudAccount && cloudAccount.userKey) || 'local_player') : 'remote_opp',
              generalName: rs.gn || 'Tướng Quân', generalRank: 'Tướng', skillName: 'Long Uy Phá Trận',
              unitKey: uMeta.key, unitIcon: uMeta.icon, unitName: uMeta.name, unitColor: KVK_UNIT_FLAG_COLORS[uMeta.key] || uMeta.color, range: uMeta.range || 88,
              atk: 50, def: 45, spd: uMeta.spd,
              maxSoldiers: Math.max(1, rs.msol), soldiers: Math.max(0, rs.sol),
              maxHp: Math.max(1, rs.mhp), hp: Math.max(0, rs.hp),
              x: mirrorX, y: rs.y, _syncX: mirrorX, _syncY: rs.y, _syncVx: syncVx, _syncVy: syncVy, _syncRecvAt: nowPerf, _hasSyncedOnce: true, _hostMoving: Boolean(rs.mv),
              facing: -(rs.f || 1), moving: Boolean(rs.mv), inCombat: Boolean(rs.cb),
              atkCd: 0, attackAnim: 0, hitFlash: 0, dustCd: 0, skillCd: Math.max(0, Number(rs.scd) || 0), skillFlash: 0, animPhase: 0,
              formationSlots: createKvkFormationSlots(uMeta.key), _cachedSoldiers: -1, _tagText: '', _tagW: 0, alive: Boolean(rs.al)
            };
            b.squads.push(sq);
            addedAny = true;
          } else {
            const prevHp = sq.hp;
            const dtSync = sq._syncRecvAt ? Math.max(0.06, Math.min(0.65, (nowPerf - sq._syncRecvAt) / 1000)) : 0.16;
            if (!hasRemoteVel && sq._hasSyncedOnce && typeof sq._syncX === 'number' && typeof sq._syncY === 'number') {
              syncVx = (mirrorX - sq._syncX) / dtSync;
              syncVy = (rs.y - sq._syncY) / dtSync;
            }
            const spdMag = Math.hypot(syncVx, syncVy);
            if (spdMag > 220) { syncVx = (syncVx / spdMag) * 220; syncVy = (syncVy / spdMag) * 220; }
            if (rs.cb || !rs.mv) { syncVx = 0; syncVy = 0; }
            sq.side = localSide;
            sq.isAllyReinf = Boolean(rs.rf);
            if (sq.unitKey !== uMeta.key) {
              sq.unitKey = uMeta.key; sq.unitIcon = uMeta.icon; sq.unitName = uMeta.name; sq.unitColor = KVK_UNIT_FLAG_COLORS[uMeta.key] || uMeta.color;
              sq.formationSlots = createKvkFormationSlots(uMeta.key);
            }
            if (rs.gn) sq.generalName = rs.gn;
            sq._syncX = mirrorX;
            sq._syncY = rs.y;
            sq._syncVx = syncVx;
            sq._syncVy = syncVy;
            sq._syncRecvAt = nowPerf;
            sq._hostMoving = Boolean(rs.mv);
            if (!sq._hasSyncedOnce) {
              sq.x = mirrorX; sq.y = rs.y; sq._hasSyncedOnce = true;
            }
            sq.hp = rs.hp; sq.maxHp = Math.max(1, rs.mhp);
            if (typeof rs.scd === 'number') sq.skillCd = Math.max(0, rs.scd);
            if (sq.side === 'ally') {
              const ratioSol = Math.max(0, Math.min(1, rs.sol / Math.max(1, rs.msol)));
              sq.soldiers = Math.min(sq.maxSoldiers, Math.max(0, Math.round(sq.maxSoldiers * ratioSol)));
            } else {
              sq.soldiers = rs.sol; sq.maxSoldiers = Math.max(1, rs.msol);
            }
            if (Math.abs(syncVx) > 6 || rs.cb || !sq._optUntil || nowPerf > sq._optUntil) {
              sq.facing = -(rs.f || 1);
            }
            sq.inCombat = Boolean(rs.cb);
            if (sq.inCombat) sq.moving = false;
            else if (rs.mv) sq.moving = true;
            const wasAlive = sq.alive;
            sq.alive = Boolean(rs.al);
            if (sq.hp < prevHp - 18) {
              sq.hitFlash = 0.16;
              if (b.floatTexts.length < 24) b.floatTexts.push({ x: sq.x, y: sq.y - 42, text: `-${Math.round(prevHp - sq.hp)}`, color: sq.side === 'enemy' ? '#FEF08A' : '#FCA5A5', life: 0.85 });
            }
            if (rs.sf && sq.skillFlash <= 0) {
              sq.skillFlash = 1.2;
              spawnGrandSkillEffect(sq, `⚡ ${sq.skillName || 'TUYỆT KỸ'}!`);
            }
            if (wasAlive && !sq.alive) {
              b.effects.push({ type: 'shockwave', x: sq.x, y: sq.y, r: 14, maxR: 92, color: '#EF4444', life: 0.55 });
              updateKvkSquadStripUI();
            }
          }
        });
        if (addedAny) updateKvkSquadStripUI();
        // Ẩn các đạo quân thừa không có trên Host để 2 màn hình giống hệt nhau 100%
        b.squads.forEach(sq => { if (!seenLocalIds.has(sq.id)) { sq.alive = false; sq.soldiers = 0; } });
      }
      // Tự động thoát trận ngay khi Host báo kết thúc hoặc 1 trong 2 Cửa Cung sập!
      if ((st.end === 1 || st.mc <= 0 || st.ec <= 0) && !b.ended) {
        const guestWon = st.win ? (st.win === 'enemy') : (st.mc <= 0 && st.ec > 0);
        finishKvkBattle(guestWon ? 'win' : 'lose', st.rep || null);
      }
    }

    function getKvkFitZoom(vw, vh) {
      return Math.max(0.08, Math.min(0.95, Math.min(vw / KVK_MAP_W, vh / KVK_MAP_H) * 0.985));
    }

    function getKvkFrontZoom(vw, vh) {
      const fitZ = getKvkFitZoom(vw, vh);
      const fillH = vh / KVK_MAP_H;
      const isPortrait = vh > vw * 1.02;
      // Màn hình dọc lấp đầy chiều cao chiến trường (không còn viền xanh trống trên/dưới); màn ngang phóng vừa tầm 1.4x vào giữa sông
      return Math.max(fitZ * 1.38, Math.min(1.05, isPortrait ? fillH * 1.03 : fitZ * 1.42));
    }

    function cancelKvkCameraAutoPan() {
      if (!kvkBattle || !kvkBattle.camera) return;
      kvkBattle.camera.targetX = null;
      kvkBattle.camera.targetY = null;
      kvkBattle.camera.targetZoom = null;
    }

    function panKvkCameraTo(wx, wy, minZoom = null) {
      const cv = document.getElementById('kvk-canvas');
      if (!cv || !kvkBattle || !kvkBattle.camera) return;
      const rect = cv.getBoundingClientRect();
      const vw = Math.max(200, rect.width || window.innerWidth || 360);
      const vh = Math.max(160, rect.height || 360);
      const zCur = kvkBattle.camera.zoom || getKvkFrontZoom(vw, vh);
      const zGoal = minZoom != null ? Math.max(zCur, minZoom) : Math.max(zCur, getKvkFrontZoom(vw, vh));
      const mw = KVK_MAP_W * zGoal, mh = KVK_MAP_H * zGoal;
      let tx = vw * 0.5 - wx * zGoal;
      let ty = vh * 0.5 - wy * zGoal;
      tx = mw <= vw ? (vw - mw) * 0.5 : Math.max(vw - mw, Math.min(0, tx));
      ty = mh <= vh ? (vh - mh) * 0.5 : Math.max(vh - mh, Math.min(0, ty));
      kvkBattle.camera.targetZoom = zGoal;
      kvkBattle.camera.targetX = tx;
      kvkBattle.camera.targetY = ty;
    }

    function setKvkZoom(nextZoom, anchorScreenX = null, anchorScreenY = null) {
      const canvas = document.getElementById('kvk-canvas'); if (!kvkBattle || !canvas) return;
      cancelKvkCameraAutoPan();
      const rect = canvas.getBoundingClientRect(), vw = Math.max(200, rect.width), vh = Math.max(160, rect.height);
      const minZoom = Math.min(vw / KVK_MAP_W, vh / KVK_MAP_H) * 0.96, zOld = kvkBattle.camera.zoom || 0.48, zNew = Math.max(minZoom, Math.min(2.2, nextZoom));
      const ax = anchorScreenX != null ? anchorScreenX : vw * 0.5, ay = anchorScreenY != null ? anchorScreenY : vh * 0.5;
      const wx = (ax - kvkBattle.camera.x) / zOld, wy = (ay - kvkBattle.camera.y) / zOld;
      kvkBattle.camera.zoom = zNew; kvkBattle.camera.x = ax - wx * zNew; kvkBattle.camera.y = ay - wy * zNew;
      clampKvkCamera(vw, vh);
    }

    function clampKvkCamera(vw, vh) {
      if (!kvkBattle) return;
      const z = kvkBattle.camera.zoom || 0.48, mw = KVK_MAP_W * z, mh = KVK_MAP_H * z;
      kvkBattle.camera.x = mw <= vw ? (vw - mw) * 0.5 : Math.max(vw - mw, Math.min(0, kvkBattle.camera.x));
      kvkBattle.camera.y = mh <= vh ? (vh - mh) * 0.5 : Math.max(vh - mh, Math.min(0, kvkBattle.camera.y));
    }

    function openKvkFriendSosDrawer() {
      const ov = document.getElementById('kvk-battle-overlay');
      if (!ov || !kvkBattle || kvkBattle.ended) return;
      const old = document.getElementById('kvk-sos-drawer');
      if (old) old.remove();

      const friendKeys = Object.keys(myFriendsMap || {});
      const friendsList = friendKeys.map(fk => {
        const p = (allProfilesMap && allProfilesMap[fk]) || (cloudProfilesCache && cloudProfilesCache[fk]) || {};
        const online = Boolean(onlineUserKeys && onlineUserKeys.has(fk));
        const troops = (p.kvkSnapshot && p.kvkSnapshot.totalTroops) ? p.kvkSnapshot.totalTroops : 0;
        return { key: fk, name: p.displayName || (myFriendsMap[fk] && myFriendsMap[fk].displayName) || 'Bằng hữu', era: p.eraLabel || 'Hoàng Triều', avatar: p.avatar || null, online, troops };
      }).sort((a, b) => (b.online ? 1 : 0) - (a.online ? 1 : 0) || (b.troops - a.troops));

      const drawer = document.createElement('div');
      drawer.id = 'kvk-sos-drawer'; drawer.className = 'kvk-sos-drawer';
      drawer.innerHTML = `
        <div class="kvk-sos-drawer-card">
          <div class="royal-confirm-head">
            <div class="flex items-center gap-2 min-w-0"><span>📯</span><h4 class="font-royal text-sm font-bold truncate">Gọi Viện Binh Từ Bằng Hữu (${friendsList.length})</h4></div>
            <button type="button" id="kvk-sos-close" class="text-[#FFEBA8] font-bold text-lg leading-none px-1">×</button>
          </div>
          <div class="p-3 space-y-2.5 overflow-y-auto flex-1">
            ${!cloudAccount ? `<div class="rounded-xl border border-[#DC2626] bg-[#FEF2F2] p-2.5 text-xs text-[#7F1D1D] text-center">Hãy đăng nhập tài khoản ở tab Hồ Sơ để kết bạn &amp; gọi viện binh!</div>` : ''}
            ${friendsList.length ? `
              <button type="button" id="kvk-sos-send-all" class="btn-gold w-full py-2 rounded-xl text-xs">📯 Gọi Viện Trợ Tất Cả Bạn Bè (${friendsList.length})</button>
              <div class="space-y-1.5">
                ${friendsList.map(f => {
                  const arrived = Boolean(kvkBattle.arrivedFriendKeys[f.key]), sent = Boolean(kvkBattle.sosSentKeys[f.key]);
                  return `
                    <div class="flex items-center justify-between gap-2 p-2 rounded-xl border border-[#D9C9A8] bg-[#FFFDF8]">
                      <div class="flex items-center gap-2 min-w-0">
                        ${f.avatar ? `<div class="wc-avt-wrap"><div class="wc-avt-btn" style="width:34px;height:34px;flex-basis:34px;">${renderPlayerAvatarSVG(f.avatar)}</div><span class="wc-avt-status-dot ${f.online ? 'online' : ''}"></span></div>` : `<div class="w-8 h-8 rounded-full bg-[#7A1212] text-[#FFEBA8] border border-[#C9A24B] flex items-center justify-center text-xs shrink-0">👑</div>`}
                        <div class="min-w-0">
                          <div class="text-xs font-extrabold text-[#3A2618] truncate">${escapeCloudHtml(f.name)}</div>
                          <div class="text-[10px] text-[#5C4634] truncate">${f.online ? '🟢 Online' : '⚪ Offline'} • ${escapeCloudHtml(f.era)}${f.troops ? ` • 🪖 ${f.troops.toLocaleString('vi-VN')}` : ''}</div>
                        </div>
                      </div>
                      ${arrived ? `<span class="px-2 py-1 rounded-lg bg-[#DCFCE7] text-[#166534] text-[10px] font-extrabold shrink-0">🐎 Đã tới</span>` : (sent ? `<span class="px-2 py-1 rounded-lg bg-[#EFE3CE] text-[#6B4C30] text-[10px] font-bold shrink-0">✓ Đã gửi</span>` : `<button type="button" data-kvk-sos-one="${escapeCloudHtml(f.key)}" class="btn-primary px-2.5 py-1.5 rounded-lg text-[10.5px] shrink-0">📨 Gọi giúp</button>`)}
                    </div>
                  `;
                }).join('')}
              </div>
            ` : `<div class="text-xs text-[#765840] text-center py-6">Chưa có Bằng hữu nào trong danh sách. Hãy kết bạn ở Chat Liên Server để gọi viện binh khi thủ thành!</div>`}
          </div>
        </div>
      `;
      ov.appendChild(drawer);
      const closeDrawer = () => { if (drawer.parentNode) drawer.remove(); };
      drawer.addEventListener('click', (e) => { if (e.target === drawer) closeDrawer(); });
      drawer.querySelector('#kvk-sos-close')?.addEventListener('click', closeDrawer);
      const sendSosToKey = (fk, fName = '') => {
        if (!cloudDb || !cloudAccount || !kvkBattle || kvkBattle.sosSentKeys[fk]) return;
        kvkBattle.sosSentKeys[fk] = true;
        const myHpPct = Math.round((kvkBattle.myCastle.hp / Math.max(1, kvkBattle.myCastle.maxHp)) * 100);
        cloudDb.ref(`kvk_sos/${fk}/${kvkBattle.id}`).set({ battleId: kvkBattle.id, fromKey: cloudAccount.userKey, fromName: getMyDisplayName(), oppName: kvkBattle.oppName, castlePct: myHpPct, targetSide: kvkBattle.isHost ? 'ally' : 'enemy', ts: Date.now() }).catch(() => {});
        if (fName) showToast(`📯 Đã gửi cầu cứu tới ${fName}!`, true);
      };
      drawer.querySelector('#kvk-sos-send-all')?.addEventListener('click', () => { friendsList.forEach(f => sendSosToKey(f.key)); showToast(`📯 Đã gửi tín hiệu cầu cứu tới ${friendsList.length} Bằng hữu!`, true); openKvkFriendSosDrawer(); });
      drawer.querySelectorAll('[data-kvk-sos-one]').forEach(btn => btn.addEventListener('click', () => { const fk = btn.dataset.kvkSosOne, fr = friendsList.find(x => x.key === fk); sendSosToKey(fk, fr ? fr.name : 'Bằng hữu'); openKvkFriendSosDrawer(); }));
    }

    function renderKvkBattleOverlayShell() {
      const ov = document.getElementById('kvk-battle-overlay'); if (!ov || !kvkBattle) return;
      const myWallLv = kvkBattle.myCastle.wallLv || 1, myTowerLv = kvkBattle.myCastle.towerLv || 1;
      const enWallLv = kvkBattle.enemyCastle.wallLv || 1, enTowerLv = kvkBattle.enemyCastle.towerLv || 1;
      const initFeed = kvkBattle.isHost
        ? (kvkBattle.killFeed && kvkBattle.killFeed.hostText) || '⚔️ Tranh đoạt 3 Đồn Cầu & công phá Cửa Cung!'
        : (kvkBattle.killFeed && kvkBattle.killFeed.guestText) || '🛡️ Thủ vững Cửa Cung & tranh đoạt 3 Đồn Cầu!';
      ov.innerHTML = `
        <div class="kvk-hud-top">
          <div class="kvk-hud-top-grid">
            <div class="kvk-hud-col">
              <div class="kvk-hud-row">
                <span class="kvk-hud-name" style="color:#FEF08A;">🏯 ${escapeCloudHtml(kvkBattle.myName)}</span>
                <span class="kvk-hud-meta" style="color:#FDE68A;">🧱C${myWallLv} 🗼C${myTowerLv}</span>
              </div>
              <div class="kvk-castle-bar-track"><div id="kvk-my-castle-bar" class="kvk-castle-bar-fill ally" style="width:100%"></div></div>
              <div class="kvk-hud-row">
                <span id="kvk-ally-cnt" class="kvk-hud-cnt" style="color:#86EFAC;">🪖 0</span>
                <span id="kvk-my-castle-hp" class="kvk-hud-hp">🏯 100%</span>
              </div>
            </div>
            <div class="kvk-hud-center">
              <div class="font-royal" style="font-size:10.5px;font-weight:800;color:#FACC15;white-space:nowrap;">${kvkBattle.isHost ? '⚔️ Công' : '🛡️ Thủ'}</div>
              <div id="kvk-timer" style="font-size:11px;font-weight:800;color:#FFFDF5;font-variant-numeric:tabular-nums;">03:00</div>
              <div id="kvk-bridge-buffs" class="kvk-bridge-buffs"></div>
            </div>
            <div class="kvk-hud-col" style="text-align:right;">
              <div class="kvk-hud-row">
                <span class="kvk-hud-meta" style="color:#FECACA;">🧱C${enWallLv} 🗼C${enTowerLv}</span>
                <span class="kvk-hud-name" style="color:#FCA5A5;text-align:right;">${escapeCloudHtml(kvkBattle.oppName)} 🏯</span>
              </div>
              <div class="kvk-castle-bar-track"><div id="kvk-en-castle-bar" class="kvk-castle-bar-fill enemy" style="width:100%"></div></div>
              <div class="kvk-hud-row">
                <span id="kvk-en-castle-hp" class="kvk-hud-hp">100% 🏯</span>
                <span id="kvk-enemy-cnt" class="kvk-hud-cnt" style="color:#FCA5A5;">🪖 0</span>
              </div>
            </div>
          </div>
          <div class="kvk-army-balance" title="Cán cân quân số Xanh vs Đỏ"><div id="kvk-army-bal-ally" class="kvk-army-balance-ally" style="width:50%"></div></div>
        </div>
        <div class="kvk-canvas-wrap">
          <div id="kvk-phase-pill" class="kvk-phase-pill">${escapeCloudHtml(initFeed)}</div>
          <div class="kvk-cam-controls">
            <button id="kvk-cam-zout" type="button" class="kvk-cam-btn" title="Thu nhỏ">−</button>
            <button id="kvk-cam-zin" type="button" class="kvk-cam-btn" title="Phóng to">+</button>
            <button id="kvk-cam-reset" type="button" class="kvk-cam-btn">🔍 Toàn cảnh</button>
          </div>
          <canvas id="kvk-minimap" width="136" height="74" style="position:absolute;top:35px;right:7px;z-index:8;width:136px;height:74px;border-radius:8px;border:1.5px solid #D4A93F;background:rgba(16,30,18,0.88);box-shadow:0 3px 12px rgba(0,0,0,0.55);cursor:pointer;touch-action:none;"></canvas>
          <canvas id="kvk-canvas"></canvas>
        </div>
        <div class="kvk-hud-bottom">
          <div id="kvk-group-bar" class="kvk-group-bar">
            ${KVK_UNIT_TYPES.map(u => {
              const col = KVK_UNIT_FLAG_COLORS[u.key] || u.color;
              return `<button type="button" data-kvk-group="${u.key}" class="kvk-group-btn" style="border-bottom:2.5px solid ${col};"><span>${u.icon}</span><span>${KVK_UNIT_SHORT_LABELS[u.key]}</span><span class="kvk-grp-cnt" style="font-size:8.5px;opacity:0.85;">0</span></button>`;
            }).join('')}
          </div>
          <div id="kvk-squad-strip" class="no-scrollbar"></div>
          <div class="kvk-act-bar">
            <button id="kvk-act-auto" type="button" class="kvk-act-btn" style="background:#166534;color:#FEF08A;border:1px solid #86EFAC;">🤖 Tự Đánh</button>
            <button id="kvk-act-skill" type="button" class="btn-gold kvk-act-btn">⚡ Tuyệt Kỹ</button>
            <button id="kvk-act-attack" type="button" class="btn-primary kvk-act-btn">⚔️ Tổng Công</button>
            <button id="kvk-act-defend" type="button" class="btn-soft kvk-act-btn">🛡️ Thủ Cung</button>
            <button id="kvk-act-sos" type="button" class="kvk-act-btn" style="background:#0284C7;color:#FFFFFF;border:1px solid #7DD3FC;">📯 Viện Binh</button>
            <button id="kvk-act-retreat" type="button" class="btn-danger kvk-act-btn">🏳️ Rút Lui</button>
          </div>
        </div>
      `;
      ov.classList.add('open');

      const focusKvkCenterFront = () => {
        const cv = document.getElementById('kvk-canvas');
        if (!cv || !kvkBattle) return;
        cancelKvkCameraAutoPan();
        const rect = cv.getBoundingClientRect();
        const vw = Math.max(240, rect.width || window.innerWidth || 360);
        const vh = Math.max(180, rect.height || 360);
        const z = getKvkFrontZoom(vw, vh);
        kvkBattle.camera.zoom = z;
        kvkBattle.camera.x = vw * 0.5 - KVK_MAP_W * 0.5 * z;
        kvkBattle.camera.y = vh * 0.5 - KVK_MAP_H * 0.5 * z;
        clampKvkCamera(vw, vh);
      };
      const fitKvkOverview = () => {
        const cv = document.getElementById('kvk-canvas');
        if (!cv || !kvkBattle) return;
        cancelKvkCameraAutoPan();
        const rect = cv.getBoundingClientRect();
        const vw = Math.max(240, rect.width || window.innerWidth || 360);
        const vh = Math.max(180, rect.height || 360);
        const fitZ = getKvkFitZoom(vw, vh);
        kvkBattle.camera.zoom = fitZ;
        kvkBattle.camera.x = (vw - KVK_MAP_W * fitZ) * 0.5;
        kvkBattle.camera.y = (vh - KVK_MAP_H * fitZ) * 0.5;
        clampKvkCamera(vw, vh);
      };
      focusKvkCenterFront();
      requestAnimationFrame(focusKvkCenterFront);

      document.getElementById('kvk-cam-reset')?.addEventListener('click', () => {
        const cv = document.getElementById('kvk-canvas');
        if (!cv || !kvkBattle) return;
        const rect = cv.getBoundingClientRect();
        const fitZ = getKvkFitZoom(Math.max(240, rect.width), Math.max(180, rect.height));
        if ((kvkBattle.camera.zoom || 0.4) <= fitZ * 1.15) focusKvkCenterFront();
        else fitKvkOverview();
      });
      document.getElementById('kvk-cam-zin')?.addEventListener('click', () => {
        if (!kvkBattle) return;
        setKvkZoom((kvkBattle.camera.zoom || 0.42) * 1.28);
      });
      document.getElementById('kvk-cam-zout')?.addEventListener('click', () => {
        if (!kvkBattle) return;
        setKvkZoom((kvkBattle.camera.zoom || 0.42) / 1.28);
      });

      const miniCv = document.getElementById('kvk-minimap');
      if (miniCv) {
        let miniDrag = false;
        const jumpCameraFromMini = (e) => {
          const cv = document.getElementById('kvk-canvas');
          if (!cv || !kvkBattle || kvkBattle.ended) return;
          cancelKvkCameraAutoPan();
          const mr = miniCv.getBoundingClientRect();
          const cr = cv.getBoundingClientRect();
          const nx = Math.max(0, Math.min(1, (e.clientX - mr.left) / Math.max(1, mr.width)));
          const ny = Math.max(0, Math.min(1, (e.clientY - mr.top) / Math.max(1, mr.height)));
          const z = Math.max(kvkBattle.camera.zoom || 0.48, getKvkFrontZoom(cr.width, cr.height));
          kvkBattle.camera.zoom = z;
          kvkBattle.camera.x = cr.width * 0.5 - nx * KVK_MAP_W * z;
          kvkBattle.camera.y = cr.height * 0.5 - ny * KVK_MAP_H * z;
          clampKvkCamera(cr.width, cr.height);
        };
        miniCv.onpointerdown = (e) => { e.preventDefault(); e.stopPropagation(); miniDrag = true; miniCv.setPointerCapture(e.pointerId); jumpCameraFromMini(e); };
        miniCv.onpointermove = (e) => { if (!miniDrag) return; e.preventDefault(); e.stopPropagation(); jumpCameraFromMini(e); };
        const endMini = () => { miniDrag = false; };
        miniCv.onpointerup = endMini; miniCv.onpointercancel = endMini;
      }

      // 5 Nút chọn nhanh theo binh chủng (chạm để chọn cả nhóm kéo/chạm điều quân bọc hậu!)
      document.querySelectorAll('[data-kvk-group]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (!kvkBattle || kvkBattle.ended) return;
          const uKey = btn.dataset.kvkGroup;
          const matching = kvkBattle.squads.filter(s => s.side === 'ally' && s.alive && s.unitKey === uKey);
          if (!matching.length) return showToast(`Không còn đạo ${KVK_UNIT_SHORT_LABELS[uKey] || ''} nào trên sân!`, true);
          if (kvkBattle.selectedUnitGroup === uKey) {
            kvkBattle.selectedUnitGroup = null;
          } else {
            kvkBattle.selectedUnitGroup = uKey;
            kvkBattle.selectedSquadId = matching[0].id;
            const cx = matching.reduce((s, x) => s + x.x, 0) / matching.length;
            const cy = matching.reduce((s, x) => s + x.y, 0) / matching.length;
            panKvkCameraTo(cx, cy);
            const uMeta = KVK_UNIT_TYPES.find(u => u.key === uKey);
            showToast(`${uMeta ? uMeta.icon : '⚔️'} Đã chọn ${matching.length} đạo ${KVK_UNIT_SHORT_LABELS[uKey]} — chạm hoặc kéo để điều cả nhóm!`, true);
          }
          updateKvkLiveHudElements(kvkBattle);
        });
      });

      setupKvkCanvasInteraction(); updateKvkSquadStripUI(); updateKvkLiveHudElements(kvkBattle);

      const autoBtn = document.getElementById('kvk-act-auto');
      const syncKvkAutoBtn = () => {
        if (!autoBtn || !kvkBattle) return;
        autoBtn.textContent = kvkBattle.autoBattle ? '🤖 Tự Đánh' : '✋ Thủ Công';
        autoBtn.style.background = kvkBattle.autoBattle ? '#166534' : '#52525B';
        autoBtn.style.color = kvkBattle.autoBattle ? '#FEF08A' : '#FFFFFF';
        autoBtn.style.borderColor = kvkBattle.autoBattle ? '#86EFAC' : '#A1A1AA';
      };
      autoBtn.addEventListener('click', () => {
        if (!kvkBattle) return;
        kvkBattle.autoBattle = !kvkBattle.autoBattle;
        syncKvkAutoBtn();
        if (kvkBattle.isHost) {
          const myAlive = kvkBattle.squads.filter(s => s.side === 'ally' && s.alive);
          if (kvkBattle.autoBattle) myAlive.forEach(sq => { sq.orderMode = 'auto'; sq.manualUntil = 0; });
          else myAlive.forEach(sq => { if (sq.orderMode === 'auto') sq.orderMode = 'move'; });
        }
        if (!kvkBattle.isHost) emitKvkGuestAction({ type: 'auto_toggle', val: kvkBattle.autoBattle });
        showToast(kvkBattle.autoBattle ? '🤖 Bật Tự Động Chiến Đấu Thông Minh!' : '✋ Chế độ Tự Tay Điều Quân!', true);
      });
      document.getElementById('kvk-act-skill').addEventListener('click', triggerSelectedKvkSquadSkill);
      document.getElementById('kvk-act-attack').addEventListener('click', () => {
        if (!kvkBattle) return;
        kvkBattle.autoBattle = true; syncKvkAutoBtn();
        if (!kvkBattle.isHost) {
          emitKvkGuestAction({ type: 'attack_all' });
        } else {
          const enemies = kvkBattle.squads.filter(s => s.side === 'enemy' && s.alive);
          kvkBattle.squads.filter(s => s.side === 'ally' && s.alive).forEach(sq => {
            sq.orderMode = 'auto'; sq.manualUntil = 0;
            if (enemies.length) { const n = enemies.slice().sort((a, b) => Math.hypot(a.x - sq.x, a.y - sq.y) - Math.hypot(b.x - sq.x, b.y - sq.y))[0]; sq.targetId = n.id; sq.attackCastle = false; sq.tx = n.x; sq.ty = n.y; }
            else { sq.targetId = null; sq.attackCastle = true; sq.tx = kvkBattle.enemyCastle.x - 195; sq.ty = kvkBattle.enemyCastle.y; }
          });
        }
        showToast('⚔️ Toàn quân vượt cầu tổng công!', true);
      });
      document.getElementById('kvk-act-defend').addEventListener('click', () => {
        if (!kvkBattle) return;
        if (!kvkBattle.isHost) {
          kvkBattle.autoBattle = false; syncKvkAutoBtn();
          emitKvkGuestAction({ type: 'defend_all' });
        } else {
          kvkBattle.autoBattle = false; syncKvkAutoBtn();
          const allies = kvkBattle.squads.filter(s => s.side === 'ally' && s.alive);
          allies.forEach((sq, idx) => {
            const ring = idx % 2;
            const t = (Math.floor(idx / 2) + 0.5) / Math.max(1, Math.ceil(allies.length / 2));
            const ang = -1.12 + t * 2.24;
            const rad = 430 + ring * 135;
            const gx = Math.max(480, Math.min(920, kvkBattle.myCastle.x + Math.cos(ang) * rad));
            const gy = Math.max(360, Math.min(KVK_MAP_H - 360, kvkBattle.myCastle.y + Math.sin(ang) * rad * 1.18));
            sq.orderMode = 'defend'; sq.manualUntil = 0; sq.guardPos = { x: gx, y: gy }; sq.targetId = null; sq.attackCastle = false; sq.tx = gx; sq.ty = gy;
          });
        }
        showToast('🛡️ Toàn quân dàn trận cố thủ trong vòng Địa Lợi Thủ Thành!', true);
      });
      document.getElementById('kvk-act-sos').addEventListener('click', openKvkFriendSosDrawer);
      document.getElementById('kvk-act-retreat').addEventListener('click', async () => {
        if (!kvkBattle || kvkBattle.ended) return;
        const ok = await showRoyalConfirmModal({ icon: '🏳️', title: 'Rút Quân', message: 'Rút quân sẽ đưa thương binh vào Quân Y (24 giờ không chữa sẽ tử trận).', confirmText: '🏳️ Rút quân', cancelText: 'Tiếp tục' });
        if (ok) {
          if (!kvkBattle.isHost) {
            emitKvkGuestAction({ type: 'retreat' });
            finishKvkBattle('retreat');
          } else {
            kvkBattle.winnerSide = 'enemy';
            kvkBattle.finalReport = { lootGold: 0, becameVassal: false, lootBlocked: false, reason: `${kvkBattle.myName} đã rút quân!` };
            pushKvkHostStateToCloud(true, true);
            if (!kvkBattle.opp.isNpc && cloudDb && cloudAccount) {
              cloudDb.ref(`kvk_results/${kvkBattle.opp.userKey}/${kvkBattle.id}`).set({
                battleId: kvkBattle.id, winnerSide: 'enemy', winnerKey: kvkBattle.opp.userKey, winnerName: kvkBattle.oppName,
                winnerEra: kvkBattle.opp.eraLabel || '', lootGold: 0, isJackpot: false, lootBlocked: false,
                becameVassal: false, reason: kvkBattle.finalReport.reason, ts: Date.now()
              }).catch(() => {});
            }
            finishKvkBattle('retreat');
          }
        }
      });
    }

    function updateKvkSquadStripUI() {
      const strip = document.getElementById('kvk-squad-strip'); if (!strip || !kvkBattle) return;
      const allies = kvkBattle.squads.filter(s => s.side === 'ally');
      const prevScroll = strip.scrollLeft || 0;
      strip.innerHTML = allies.map((sq, i) => {
        const uCol = KVK_UNIT_FLAG_COLORS[sq.unitKey] || sq.unitColor || '#D4A93F';
        const hpPct = sq.alive ? Math.max(0, Math.round((sq.hp / Math.max(1, sq.maxHp)) * 100)) : 0;
        const cd = Math.max(0, Number(sq.skillCd) || 0);
        const ready = sq.alive && cd <= 0.05;
        const cdPct = sq.alive ? Math.max(0, Math.min(100, Math.round(((11 - Math.min(11, cd)) / 11) * 100))) : 0;
        const isSel = kvkBattle.selectedSquadId === sq.id || (Boolean(kvkBattle.selectedUnitGroup) && sq.unitKey === kvkBattle.selectedUnitGroup && sq.alive);
        return `
          <button type="button" data-kvk-pick-sq="${sq.id}" style="border-left-color:${uCol};" class="kvk-squad-chip ${isSel ? 'selected' : ''} ${ready ? 'skill-ready' : ''} ${sq.alive ? '' : 'dead'}">
            <div class="kvk-sq-row">
              <span class="kvk-sq-name">${sq.isAllyReinf ? '📯' : sq.unitIcon} #${i + 1} ${escapeCloudHtml(sq.generalName)}</span>
            </div>
            <div class="kvk-sq-row">
              <span class="kvk-sq-sub kvk-sq-meta" style="color:#FDE68A;">${sq.alive ? `${sq.soldiers.toLocaleString('vi-VN')} • ${hpPct}%` : 'Tử trận'}</span>
              <span class="kvk-sq-cd kvk-sq-meta" style="font-weight:800;color:${ready ? '#FACC15' : '#D6C7AE'};">${!sq.alive ? '—' : (ready ? '⚡ Sẵn sàng' : `⏳ ${Math.ceil(cd)}s`)}</span>
            </div>
            <div class="kvk-cd-track"><div class="kvk-cd-fill" style="width:${cdPct}%;"></div></div>
          </button>
        `;
      }).join('');
      strip.scrollLeft = prevScroll;
      strip.querySelectorAll('[data-kvk-pick-sq]').forEach(btn => btn.addEventListener('click', () => {
        const sq = kvkBattle.squads.find(s => s.id === btn.dataset.kvkPickSq && s.alive);
        if (sq) {
          kvkBattle.selectedUnitGroup = null;
          kvkBattle.selectedSquadId = sq.id;
          panKvkCameraTo(sq.x, sq.y);
          updateKvkLiveHudElements(kvkBattle);
        }
      }));
    }

    function spawnGrandSkillEffect(sq, labelText) {
      if (!kvkBattle || !sq) return;
      const isAlly = sq.side === 'ally';
      const bolts = [];
      for (let i = 0; i < 6; i++) {
        const baseA = (i * Math.PI) / 3 + (Math.random() - 0.5) * 0.25;
        bolts.push({ a: baseA, j1: (Math.random() - 0.5) * 0.32, j2: (Math.random() - 0.5) * 0.36 });
      }
      kvkBattle.skillEffects.push({
        x: sq.x, y: sq.y, unitKey: sq.unitKey || 'infantry', side: sq.side,
        label: labelText || sq.skillName || 'LONG UY PHÁ TRẬN',
        cPrimary: isAlly ? '#FACC15' : '#C084FC',
        cSecondary: isAlly ? '#EF4444' : '#7C3AED',
        cGlow: isAlly ? '#FEF08A' : '#E9D5FF',
        bolts, life: 1.75, maxLife: 1.75, radius: 295
      });
      if (kvkBattle.camera) kvkBattle.camera.shake = Math.max(kvkBattle.camera.shake || 0, 9.5);
      kvkBattle.effects.push({ type: 'shockwave', x: sq.x, y: sq.y, r: 16, maxR: 220, color: isAlly ? '#FACC15' : '#C084FC', life: 0.58, maxLife: 0.58, fill: true });
      kvkBattle.effects.push({ type: 'shockwave', x: sq.x, y: sq.y, r: 8, maxR: 155, color: isAlly ? '#FB923C' : '#A855F7', life: 0.44, maxLife: 0.44, fill: false });
      spawnKvkSparks(sq.x, sq.y, 32, '#FFFBEB', isAlly ? '#F97316' : '#A855F7', true);
    }

    function getKvkUnitCounterMult(attKey, defKey) {
      if (attKey === 'royalGuard') return defKey === 'royalGuard' ? 1.0 : 1.12;
      if (defKey === 'royalGuard') return 0.92;
      if (attKey === 'infantry' && defKey === 'spearmen') return 1.35;
      if (attKey === 'spearmen' && defKey === 'cavalry') return 1.35;
      if (attKey === 'cavalry' && (defKey === 'infantry' || defKey === 'archers')) return 1.35;
      if (attKey === 'archers' && (defKey === 'infantry' || defKey === 'spearmen')) return 1.28;
      if (defKey === 'infantry' && attKey === 'spearmen') return 0.78;
      if (defKey === 'spearmen' && attKey === 'cavalry') return 0.78;
      if (defKey === 'cavalry' && (attKey === 'infantry' || attKey === 'archers')) return 0.78;
      return 1.0;
    }

    function executeKvkSquadSkill(sq) {
      if (!kvkBattle || kvkBattle.ended || !sq || !sq.alive || sq.skillCd > 0) return false;
      sq.skillCd = 11; sq.skillFlash = 1.5; sq.attackAnim = 1.0;
      const isAlly = sq.side === 'ally';
      const foeSide = isAlly ? 'enemy' : 'ally';
      const foeCastle = isAlly ? kvkBattle.enemyCastle : kvkBattle.myCastle;
      const sideLuck = isAlly ? (kvkBattle.allyLuck || 1) : (kvkBattle.enemyLuck || 1);
      const brAtk = getKvkBridgeBuffsForSide(kvkBattle, sq.side).atkMult;
      const solFactor = Math.max(0.08, sq.soldiers / 1200);
      spawnGrandSkillEffect(sq, `⚡ ${sq.skillName || (isAlly ? 'LONG UY PHÁ TRẬN' : 'BÁ VƯƠNG TRẢM')}!`);
      pushKvkKillFeed(
        isAlly ? `⚡ ${sq.generalName} vừa tung Tuyệt Kỹ!` : `🔥 Địch ${sq.generalName} tung Tuyệt Kỹ!`,
        isAlly ? `🔥 Địch ${sq.generalName} tung Tuyệt Kỹ!` : `⚡ ${sq.generalName} vừa tung Tuyệt Kỹ!`,
        isAlly ? 'ally' : 'siege',
        true
      );
      const rangeHit = sq.unitKey === 'archers' ? 380 : 280;
      const foes = kvkBattle.squads.filter(s => s.side === foeSide && s.alive && Math.hypot(s.x - sq.x, s.y - sq.y) < rangeHit);
      foes.forEach(en => {
        if (sq.unitKey === 'archers') {
          for (let v = 0; v < 5; v++) kvkBattle.arrows.push({ x: sq.x + (Math.random() * 30 - 15), y: sq.y - 24, tx: en.x + (Math.random() * 26 - 13), ty: en.y, color: isAlly ? '#FACC15' : '#C084FC', life: 0.36 + v * 0.04, maxLife: 0.36 + v * 0.04, fire: true });
        }
        const cntMult = getKvkUnitCounterMult(sq.unitKey, en.unitKey);
        const armorMit = 100 / (100 + (en.def || 40) * 0.90);
        const rngVar = 0.85 + Math.random() * 0.32;
        const skillDmg = Math.max(15, Math.round(sq.atk * 5.2 * brAtk * solFactor * armorMit * cntMult * sideLuck * rngVar));
        applyKvkDamageToSquad(en, skillDmg, true, sq);
      });
      if (!foes.length && foeCastle && Math.hypot(foeCastle.x - sq.x, foeCastle.y - sq.y) < rangeHit) {
        const wallRed = getKvkWallDamageReduction(foeCastle.wallLv || 1);
        const cDmg = Math.max(18, Math.round(sq.atk * 4.4 * brAtk * solFactor * sideLuck * (1 - wallRed)));
        foeCastle.hp = Math.max(0, foeCastle.hp - cDmg);
        kvkBattle.floatTexts.push({ x: foeCastle.x, y: foeCastle.y - 95, text: `⚡ -${cDmg}`, color: '#FACC15', life: 1.35 });
      }
      sq.hp = Math.min(sq.maxHp, sq.hp + Math.round(sq.maxHp * 0.08));
      return true;
    }

    function triggerSelectedKvkSquadSkill() {
      if (!kvkBattle || kvkBattle.ended) return;
      const sq = kvkBattle.squads.find(s => s.id === kvkBattle.selectedSquadId && s.alive) || kvkBattle.squads.find(s => s.side === 'ally' && s.alive);
      if (!sq) return;
      if (sq.skillCd > 0) return showToast(`Tuyệt kỹ đang hồi (${Math.ceil(sq.skillCd)}s)!`, true);
      if (!kvkBattle.isHost) {
        const sqIdx = String(sq.id).startsWith('reinf_') ? String(sq.id) : (Number(String(sq.id).split('_').pop()) || 0);
        sq.skillCd = 11;
        emitKvkGuestAction({ type: 'skill', idx: sqIdx });
        showToast('⚡ Đã phát lệnh Tuyệt Kỹ!', true);
        return;
      }
      executeKvkSquadSkill(sq);
    }

    function getKvkWorldPoint(clientX, clientY) {
      const canvas = document.getElementById('kvk-canvas'); if (!canvas || !kvkBattle) return { x: KVK_MAP_W * 0.5, y: KVK_MAP_H * 0.5 };
      const rect = canvas.getBoundingClientRect(), z = kvkBattle.camera.zoom || 0.48;
      return { x: Math.max(40, Math.min(KVK_MAP_W - 40, (clientX - rect.left - kvkBattle.camera.x) / z)), y: Math.max(40, Math.min(KVK_MAP_H - 40, (clientY - rect.top - kvkBattle.camera.y) / z)) };
    }

    function findKvkEnemyAt(wx, wy) { return kvkBattle ? kvkBattle.squads.find(s => s.side === 'enemy' && s.alive && Math.hypot(s.x - wx, s.y - wy) <= 92) || null : null; }
    function isNearEnemyCastle(wx, wy) { return kvkBattle ? Math.hypot(kvkBattle.enemyCastle.x - wx, kvkBattle.enemyCastle.y - wy) <= 260 : false; }

    function setupKvkCanvasInteraction() {
      const canvas = document.getElementById('kvk-canvas'); if (!canvas || !kvkBattle) return;
      const activePointers = new Map();
      let panMode = false, panLastX = 0, panLastY = 0, panStartX = 0, panStartY = 0, panMoved = false;
      let pinchStartDist = 0, pinchStartZoom = 0.48;
      canvas.onpointerdown = (e) => {
        if (!kvkBattle || kvkBattle.ended) return; e.preventDefault(); canvas.setPointerCapture(e.pointerId);
        cancelKvkCameraAutoPan();
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (activePointers.size === 2) {
          kvkBattle.dragging = null; panMode = false;
          const pts = Array.from(activePointers.values());
          pinchStartDist = Math.max(10, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y));
          pinchStartZoom = kvkBattle.camera.zoom || 0.48;
          return;
        }
        const pt = getKvkWorldPoint(e.clientX, e.clientY);
        const hitAlly = kvkBattle.squads.find(s => s.side === 'ally' && s.alive && Math.hypot(s.x - pt.x, s.y - pt.y) <= 98);
        if (hitAlly) {
          const isGrp = Boolean(kvkBattle.selectedUnitGroup && kvkBattle.selectedUnitGroup === hitAlly.unitKey);
          if (!isGrp) kvkBattle.selectedUnitGroup = null;
          kvkBattle.selectedSquadId = hitAlly.id;
          updateKvkLiveHudElements(kvkBattle);
          kvkBattle.dragging = {
            squadId: hitAlly.id, unitKey: hitAlly.unitKey, isGroup: isGrp,
            cx: pt.x, cy: pt.y, hoverEnemyId: null, hoverCastle: false
          };
          return;
        }
        const hitEnemy = findKvkEnemyAt(pt.x, pt.y);
        if (hitEnemy) {
          if (kvkBattle.selectedUnitGroup) {
            issueKvkGroupOrder(kvkBattle.selectedUnitGroup, hitEnemy.x, hitEnemy.y, hitEnemy.id, false);
            return;
          }
          const sel = kvkBattle.squads.find(s => s.id === kvkBattle.selectedSquadId && s.alive);
          if (sel) { issueKvkOrder(sel, hitEnemy.x, hitEnemy.y, hitEnemy.id, false); return; }
        }
        panMode = true; panMoved = false; panStartX = panLastX = e.clientX; panStartY = panLastY = e.clientY;
      };
      canvas.onpointermove = (e) => {
        if (!kvkBattle || kvkBattle.ended || !activePointers.has(e.pointerId)) return;
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (activePointers.size === 2) {
          const pts = Array.from(activePointers.values()), dist = Math.max(10, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y)), r = canvas.getBoundingClientRect();
          setKvkZoom(pinchStartZoom * (dist / pinchStartDist), (pts[0].x + pts[1].x) * 0.5 - r.left, (pts[0].y + pts[1].y) * 0.5 - r.top);
          return;
        }
        if (kvkBattle.dragging) {
          const pt = getKvkWorldPoint(e.clientX, e.clientY), foe = findKvkEnemyAt(pt.x, pt.y);
          kvkBattle.dragging.cx = pt.x; kvkBattle.dragging.cy = pt.y;
          kvkBattle.dragging.hoverEnemyId = foe ? foe.id : null;
          kvkBattle.dragging.hoverCastle = !foe && isNearEnemyCastle(pt.x, pt.y);
          return;
        }
        if (panMode) {
          if (Math.hypot(e.clientX - panStartX, e.clientY - panStartY) > 10) panMoved = true;
          const r = canvas.getBoundingClientRect();
          kvkBattle.camera.x += e.clientX - panLastX; kvkBattle.camera.y += e.clientY - panLastY;
          panLastX = e.clientX; panLastY = e.clientY;
          clampKvkCamera(r.width, r.height);
        }
      };
      const release = (e) => {
        activePointers.delete(e.pointerId);
        if (kvkBattle && kvkBattle.dragging) {
          const dr = kvkBattle.dragging;
          if (dr.isGroup && dr.unitKey) {
            issueKvkGroupOrder(dr.unitKey, dr.cx, dr.cy, dr.hoverEnemyId, dr.hoverCastle);
          } else {
            const sq = kvkBattle.squads.find(s => s.id === dr.squadId && s.alive);
            if (sq) issueKvkOrder(sq, dr.cx, dr.cy, dr.hoverEnemyId, dr.hoverCastle);
          }
          kvkBattle.dragging = null;
        } else if (kvkBattle && panMode && !panMoved && kvkBattle.selectedUnitGroup && e && typeof e.clientX === 'number') {
          // Chạm nhanh trên bản đồ khi đang chọn nhóm binh chủng -> điều cả nhóm tới vị trí / cầu / Cửa Cung đó!
          const pt = getKvkWorldPoint(e.clientX, e.clientY);
          const nearC = isNearEnemyCastle(pt.x, pt.y);
          issueKvkGroupOrder(kvkBattle.selectedUnitGroup, pt.x, pt.y, null, nearC);
        }
        if (activePointers.size < 2) panMode = false;
      };
      canvas.onpointerup = release; canvas.onpointercancel = release;
      canvas.onwheel = (e) => { if (!kvkBattle || kvkBattle.ended) return; e.preventDefault(); const r = canvas.getBoundingClientRect(); setKvkZoom((kvkBattle.camera.zoom || 0.48) * (e.deltaY < 0 ? 1.16 : 1 / 1.16), e.clientX - r.left, e.clientY - r.top); };
    }

    function issueKvkOrder(sq, wx, wy, enemyId, attackCastle) {
      if (!kvkBattle || !sq) return;
      sq.orderMode = enemyId || attackCastle ? 'auto' : 'move';
      sq.targetId = enemyId || null; sq.attackCastle = Boolean(attackCastle) && !enemyId;
      sq.tx = Math.max(150, Math.min(KVK_MAP_W - 150, wx)); sq.ty = Math.max(95, Math.min(KVK_MAP_H - 95, wy));
      sq.manualUntil = (kvkBattle.elapsed || 0) + 14;
      if (!kvkBattle.isHost) {
        sq._optTx = sq.tx; sq._optTy = sq.ty; sq._optUntil = performance.now() + 750;
        if (Math.abs(sq.tx - sq.x) > 4) sq.facing = sq.tx >= sq.x ? 1 : -1;
      }
      kvkBattle.effects.push({ type: 'shockwave', x: sq.tx, y: sq.ty, r: 8, maxR: 54, color: enemyId || attackCastle ? '#FB923C' : '#FEF08A', life: 0.36, maxLife: 0.36, fill: false });
      emitKvkLiveCommand(sq, sq.attackCastle, sq.targetId);
    }

    function issueKvkGroupOrder(unitKey, wx, wy, enemyId, attackCastle) {
      if (!kvkBattle || !unitKey) return;
      const group = kvkBattle.squads.filter(s => s.side === 'ally' && s.alive && s.unitKey === unitKey);
      if (!group.length) return;
      const cx = Math.max(150, Math.min(KVK_MAP_W - 150, wx));
      const cy = Math.max(95, Math.min(KVK_MAP_H - 95, wy));
      const uCol = KVK_UNIT_FLAG_COLORS[unitKey] || '#FEF08A';
      kvkBattle.effects.push({ type: 'shockwave', x: cx, y: cy, r: 12, maxR: 84, color: enemyId || attackCastle ? '#FB923C' : uCol, life: 0.42, maxLife: 0.42, fill: false });
      const cols = Math.min(3, Math.max(1, Math.ceil(Math.sqrt(group.length))));
      if (!kvkBattle.isHost) {
        const nowPerf = performance.now();
        group.forEach((sq, idx) => {
          const c = idx % cols, r = Math.floor(idx / cols);
          const ox = (c - (cols - 1) * 0.5) * 96;
          const oy = (r - (Math.ceil(group.length / cols) - 1) * 0.5) * 96;
          sq._optTx = Math.max(150, Math.min(KVK_MAP_W - 150, cx + (enemyId ? ox * 0.35 : ox)));
          sq._optTy = Math.max(95, Math.min(KVK_MAP_H - 95, cy + (enemyId ? oy * 0.35 : oy)));
          sq._optUntil = nowPerf + 750;
          if (Math.abs(sq._optTx - sq.x) > 4) sq.facing = sq._optTx >= sq.x ? 1 : -1;
        });
        const tIdx = enemyId ? (String(enemyId).startsWith('reinf_') ? String(enemyId) : Number(String(enemyId).split('_').pop())) : null;
        emitKvkGuestAction({
          type: 'group_move', unitKey,
          x: Math.round(cx), y: Math.round(cy),
          attackCastle: Boolean(attackCastle), targetIdx: tIdx
        });
        return;
      }
      group.forEach((sq, idx) => {
        const c = idx % cols, r = Math.floor(idx / cols);
        const ox = (c - (cols - 1) * 0.5) * 96;
        const oy = (r - (Math.ceil(group.length / cols) - 1) * 0.5) * 96;
        sq.orderMode = enemyId || attackCastle ? 'auto' : 'move';
        sq.targetId = enemyId || null;
        sq.attackCastle = Boolean(attackCastle) && !enemyId;
        sq.tx = Math.max(150, Math.min(KVK_MAP_W - 150, cx + (enemyId ? ox * 0.35 : ox)));
        sq.ty = Math.max(95, Math.min(KVK_MAP_H - 95, cy + (enemyId ? oy * 0.35 : oy)));
        sq.manualUntil = (kvkBattle.elapsed || 0) + 14;
      });
    }

    function spawnKvkSlashVfx(x, y, dir, color = '#FEF08A', radius = 30, big = false) {
      if (!kvkBattle || kvkBattle.slashes.length >= 210) return;
      const baseAngle = (Math.random() - 0.5) * 1.15;
      const glowColor = color === '#FCA5A5' ? '#EF4444' : (color === '#FB923C' ? '#F97316' : '#FACC15');
      kvkBattle.slashes.push({
        x, y, dir, angle: baseAngle, color, glowColor,
        radius: big ? radius * 1.56 : radius * 1.24, big,
        life: big ? 0.36 : 0.25, maxLife: big ? 0.36 : 0.25
      });
      if (big && kvkBattle.slashes.length < 210) {
        kvkBattle.slashes.push({
          x: x + (Math.random() * 14 - 7), y: y + (Math.random() * 12 - 6),
          dir: -dir, angle: -baseAngle + 0.55, color: '#FFFFFF', glowColor: color,
          radius: radius * 1.22, big: false, life: 0.25, maxLife: 0.25
        });
      }
    }
    function spawnKvkSparks(x, y, count = 10, c1 = '#FEF08A', c2 = '#FB923C', burst = false) {
      if (!kvkBattle) return;
      const maxPool = perfSettings.ultraSmooth ? 280 : 380;
      const n = Math.min(count + (burst ? 10 : 5), maxPool - kvkBattle.particles.length);
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = (burst ? 90 : 62) + Math.random() * (burst ? 245 : 190);
        const col = Math.random() > 0.36 ? c1 : c2;
        const r = (burst ? 2.6 : 2.0) + Math.random() * 3.2;
        const life = (burst ? 0.34 : 0.28) + Math.random() * 0.28;
        kvkBattle.particles.push({
          kind: 'spark', x, y, prevX: x, prevY: y,
          vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - (burst ? 48 : 32),
          r, halo: r * (3.1 + Math.random() * 1.6),
          c: col, color: col, haloColor: c2, life, maxLife: life
        });
      }
    }
    function spawnKvkDust(x, y, dir) {
      if (kvkBattle && kvkBattle.particles.length < 340) {
        const col = 'rgba(226, 206, 168, 0.44)';
        kvkBattle.particles.push({
          kind: 'dust', x: x - Math.cos(dir) * 14 + (Math.random() - 0.5) * 18, y: y + 6 + (Math.random() - 0.5) * 10,
          vx: -Math.cos(dir) * 28 + (Math.random() - 0.5) * 16, vy: -14 - Math.random() * 16,
          r: 5.5 + Math.random() * 5.0, c: col, color: col, life: 0.48, maxLife: 0.48
        });
      }
    }

    function applyKvkDamageToSquad(target, rawDmg, isCrit = false, attacker = null, hitTag = '') {
      if (!target || !target.alive || !kvkBattle) return;
      // Địa Lợi Thủ Thành: quân đứng gần Cửa Cung của chính mình được giảm sát thương theo cấp Tường Thành (đối xứng 2 bên)
      const homeCastle = target.side === 'ally' ? kvkBattle.myCastle : kvkBattle.enemyCastle;
      const inHomeAura = homeCastle && Math.hypot(target.x - homeCastle.x, target.y - homeCastle.y) <= 680;
      const auraMult = inHomeAura ? Math.max(0.58, 0.82 - (homeCastle.wallLv || 1) * 0.02) : 1.0;
      const dmg = Math.max(1, Math.round(rawDmg * auraMult));
      target.hp = Math.max(0, target.hp - dmg); target.hitFlash = isCrit ? 0.28 : 0.14;
      target.soldiers = target.hp <= 0 ? 0 : Math.max(1, Math.round((target.hp / Math.max(1, target.maxHp)) * target.maxSoldiers));
      if (attacker && attacker.alive && !target.targetId && target.orderMode !== 'move') target.targetId = attacker.id;
      if (isCrit) {
        kvkBattle.effects.push({ type: 'shockwave', x: target.x, y: target.y, r: 12, maxR: hitTag === 'super' ? 92 : 64, color: hitTag === 'super' ? '#F97316' : '#FACC15', life: 0.42, maxLife: 0.42, fill: hitTag === 'super' });
        if (hitTag === 'super') {
          if (kvkBattle.camera) kvkBattle.camera.shake = Math.max(kvkBattle.camera.shake || 0, 5.5);
          spawnKvkSparks(target.x, target.y, 16, '#FFFBEB', '#F97316', true);
        }
      }
      if (kvkBattle.floatTexts.length < 38) {
        const txt = hitTag === 'dodge'
          ? `💨 Né (-${dmg})`
          : (hitTag === 'super' ? `🔥 THẦN KÍCH -${dmg}` : (isCrit ? `💥 -${dmg}` : `-${dmg}`));
        const col = hitTag === 'dodge' ? '#7DD3FC' : (hitTag === 'super' ? '#FB923C' : (isCrit ? '#FACC15' : (target.side === 'enemy' ? '#FEF08A' : '#FCA5A5')));
        kvkBattle.floatTexts.push({ x: target.x + (Math.random() * 26 - 13), y: target.y - 42, text: txt, color: col, life: hitTag === 'super' ? 1.15 : 0.95 });
      }
      if (target.hp <= 0) {
        target.alive = false; target.inCombat = false; target.moving = false;
        kvkBattle.effects.push({ type: 'shockwave', x: target.x, y: target.y, r: 14, maxR: 118, color: '#EF4444', life: 0.62, maxLife: 0.62, fill: true });
        spawnKvkSparks(target.x, target.y, 24, '#FEF08A', '#EF4444', true);
        if (kvkBattle.camera) kvkBattle.camera.shake = Math.max(kvkBattle.camera.shake || 0, 6.5);
        const fallenAlly = target.side === 'ally';
        pushKvkKillFeed(
          fallenAlly ? `💀 Tướng ${target.generalName} quân ta đã tử trận!` : `⚔️ Đã tiêu diệt đạo quân ${target.generalName}!`,
          fallenAlly ? `⚔️ Đã tiêu diệt đạo quân ${target.generalName}!` : `💀 Tướng ${target.generalName} quân ta đã tử trận!`,
          fallenAlly ? 'siege' : 'ally',
          false
        );
        updateKvkSquadStripUI();
      }
    }

    function computeKvkVictoryReport(b, k) {
      ensureKvkDailyLoot(k);
      const remLoots = getKvkRemainingDailyLoots(k);
      const oppVaultLv = b.opp.vaultLv || 1;
      const oppWallLv = b.opp.wallLv || 1;
      const vp = getKvkVaultProtection(oppVaultLv);
      const stealable = Math.max(0, (b.opp.treasury || 0) - vp.floorGold);

      let lootGold = 0, isJackpot = false, lootBlocked = false, lootNote = '';
      if (b && b.opp && b.opp.isNpc) {
        if (remLoots <= 0) {
          lootNote = `Đã hết ${KVK_MAX_DAILY_LOOTS}/${KVK_MAX_DAILY_LOOTS} lượt thu chiến lợi phẩm hôm nay (vẫn nhận đầy đủ EXP & Công trạng).`;
        } else {
          const baseReward = Math.max(1200, Math.round(Number(b.opp.rewardGold || b.opp.treasury || 1550)));
          isJackpot = Math.random() < 0.08;
          lootGold = isJackpot ? Math.round(baseReward * 1.25) : Math.round(baseReward * (0.96 + Math.random() * 0.08));
          k.dailyLootCount = Math.min(KVK_MAX_DAILY_LOOTS, (k.dailyLootCount || 0) + 1);
          lootNote = isJackpot
            ? `🔥 Đại Thắng Kho Bạc Lân Bang! Thu +${lootGold.toLocaleString('vi-VN')} Quốc khố (lượt ${k.dailyLootCount}/${KVK_MAX_DAILY_LOOTS} hôm nay)!`
            : `💰 Thu chiến lợi phẩm lân bang: +${lootGold.toLocaleString('vi-VN')} Quốc khố (lượt ${k.dailyLootCount}/${KVK_MAX_DAILY_LOOTS} hôm nay).`;
        }
      } else if (remLoots <= 0) {
        lootNote = `Đã hết ${KVK_MAX_DAILY_LOOTS}/${KVK_MAX_DAILY_LOOTS} lượt cướp ngân khố hôm nay (hồi lại vào ngày mai).`;
      } else if (stealable <= 0) {
        lootBlocked = true;
        lootNote = `Mật Khố địch (Cấp ${oppVaultLv}) bảo vệ toàn bộ ngân khố dưới ngưỡng ${vp.floorGold}💰!`;
      } else if (Math.random() > vp.breakChance) {
        lootBlocked = true;
        lootNote = `Địch thủ thành & Mật Khố Cấp ${oppVaultLv} kiên cố nên chặn cướp ngân khố thành công!`;
      } else {
        // Tỷ lệ cướp 2/3 CỰC CỰC THẤP (0.1% - 1.2%), còn lại chuẩn 0.5/3 (= 1/6) và giảm thêm theo Mật Khố
        isJackpot = Math.random() < vp.jackpotChance;
        const rate = isJackpot ? (2 / 3) : ((0.5 / 3) * (1 - vp.lootReduction));
        lootGold = Math.max(15, Math.min(stealable, Math.floor(stealable * rate)));
        k.dailyLootCount = Math.min(KVK_MAX_DAILY_LOOTS, (k.dailyLootCount || 0) + 1);
        lootNote = isJackpot
          ? `🔥 Phá Mật Khố Chí Mạng (cực hiếm)! Cướp được +${lootGold.toLocaleString('vi-VN')} lượng!`
          : `Cướp được +${lootGold.toLocaleString('vi-VN')} lượng (tỷ lệ chuẩn 0.5/3 trừ bảo hộ Mật Khố • lượt ${k.dailyLootCount}/${KVK_MAX_DAILY_LOOTS} hôm nay).`;
      }

      // Khó ép làm Chư Hầu hơn nhiều nếu địch nâng Tường Thành & Mật Khố!
      const vassalChance = b.isRevolt ? 0 : Math.max(0.08, 0.44 - (oppWallLv + oppVaultLv) * 0.022);
      const becameVassal = !b.isRevolt && Math.random() < vassalChance;
      return { lootGold, isJackpot, lootBlocked, lootNote, becameVassal };
    }

    function resolveKvkHostVictoryAndSync(reason = '') {
      const b = kvkBattle;
      if (!b || b.ended) return;
      const k = ensureKvkState();
      const rep = computeKvkVictoryReport(b, k);
      const freedIndependence = Boolean(k.vassalOf && (b.isRevolt || k.vassalOf.key === b.opp.userKey));
      if (freedIndependence) {
        rep.isRevoltWin = true;
        rep.freedVassalKey = (cloudAccount && cloudAccount.userKey) || '';
        rep.becameVassal = false;
        rep.reason = `${b.myName} khởi nghĩa thành công giành lại độc lập!`;
      } else if (reason) {
        rep.reason = reason;
      }
      b.winnerSide = 'ally';
      b.finalReport = rep;
      // QUAN TRỌNG: Gửi end: 1 + rep TRƯỚC khi finishKvkBattle xóa kvkBattle -> Guest tự thoát ngay 100%!
      pushKvkHostStateToCloud(true, true);
      finishKvkBattle('win', rep);
    }

    function resolveKvkHostDefeatAndSync(reason = '') {
      const b = kvkBattle;
      if (!b || b.ended) return;
      b.winnerSide = 'enemy';
      b.finalReport = { lootGold: 0, isJackpot: false, lootBlocked: false, becameVassal: false, reason: reason || 'Thủ thành thành công!' };
      pushKvkHostStateToCloud(true, true);
      if (b.isHost && !b.opp.isNpc && cloudDb && cloudAccount) {
        cloudDb.ref(`kvk_results/${b.opp.userKey}/${b.id}`).set({
          battleId: b.id, winnerSide: 'enemy', winnerKey: b.opp.userKey, winnerName: b.oppName,
          winnerEra: b.opp.eraLabel || '', lootGold: 0, isJackpot: false, lootBlocked: false,
          becameVassal: false, reason: b.finalReport.reason, ts: Date.now()
        }).catch(() => {});
      }
      finishKvkBattle('lose', b.finalReport);
    }

    function tickKvkVisualParticles(b, dt) {
      if (b.camera && b.camera.shake > 0) b.camera.shake = Math.max(0, b.camera.shake - dt * 28);
      if (Array.isArray(b.ambients)) {
        for (let i = 0; i < b.ambients.length; i++) {
          const a = b.ambients[i];
          a.phase += dt * (a.kind === 'ember' ? 3.2 : 1.7);
          a.x += (a.vx + Math.sin(a.phase) * 14) * dt;
          a.y += (a.vy + Math.cos(a.phase * 0.8) * 10) * dt;
          if (a.x > KVK_MAP_W + 20) a.x = -20;
          if (a.y > KVK_MAP_H + 20) a.y = -20;
        }
      }
      for (let i = b.effects.length - 1; i >= 0; i--) {
        b.effects[i].life -= dt;
        b.effects[i].r += (b.effects[i].maxR - b.effects[i].r) * Math.min(1, dt * 8.5);
        if (b.effects[i].life <= 0) b.effects.splice(i, 1);
      }
      for (let i = b.skillEffects.length - 1; i >= 0; i--) { b.skillEffects[i].life -= dt; if (b.skillEffects[i].life <= 0) b.skillEffects.splice(i, 1); }
      for (let i = b.slashes.length - 1; i >= 0; i--) { b.slashes[i].life -= dt; if (b.slashes[i].life <= 0) b.slashes.splice(i, 1); }
      for (let i = b.arrows.length - 1; i >= 0; i--) { b.arrows[i].life -= dt; if (b.arrows[i].life <= 0) b.arrows.splice(i, 1); }
      const sparkDrag = Math.pow(0.22, dt);
      for (let i = b.particles.length - 1; i >= 0; i--) {
        const pt = b.particles[i];
        pt.life -= dt;
        if (pt.kind === 'spark') {
          pt.prevX = pt.x; pt.prevY = pt.y;
          pt.x += (pt.vx || 0) * dt; pt.y += (pt.vy || 0) * dt;
          pt.vx = (pt.vx || 0) * sparkDrag;
          pt.vy = (pt.vy || 0) * sparkDrag + 105 * dt;
        } else {
          pt.x += (pt.vx || 0) * dt; pt.y += (pt.vy || 0) * dt;
          pt.r += dt * 10;
        }
        if (pt.life <= 0) b.particles.splice(i, 1);
      }
      for (let i = b.floatTexts.length - 1; i >= 0; i--) { b.floatTexts[i].life -= dt; b.floatTexts[i].y -= dt * 36; if (b.floatTexts[i].life <= 0) b.floatTexts.splice(i, 1); }
    }

    function updateKvkLiveHudElements(b) {
      if (!b) return;
      const allies = b.squads.filter(s => s.side === 'ally' && s.alive);
      const enemies = b.squads.filter(s => s.side === 'enemy' && s.alive);
      const allyTroops = allies.reduce((s, x) => s + (x.soldiers || 0), 0);
      const enemyTroops = enemies.reduce((s, x) => s + (x.soldiers || 0), 0);
      const acEl = document.getElementById('kvk-ally-cnt'), ecEl = document.getElementById('kvk-enemy-cnt');
      if (acEl) acEl.textContent = `🪖 ${allyTroops.toLocaleString('vi-VN')}`;
      if (ecEl) ecEl.textContent = `🪖 ${enemyTroops.toLocaleString('vi-VN')}`;

      // Thanh cân bằng quân số Xanh vs Đỏ chạy ngang thanh trên
      const balEl = document.getElementById('kvk-army-bal-ally');
      if (balEl) {
        const tot = allyTroops + enemyTroops;
        const pct = tot > 0 ? Math.max(4, Math.min(96, Math.round((allyTroops / tot) * 100))) : 50;
        balEl.style.width = `${pct}%`;
      }

      const myPct = Math.max(0, Math.round((b.myCastle.hp / Math.max(1, b.myCastle.maxHp)) * 100));
      const enPct = Math.max(0, Math.round((b.enemyCastle.hp / Math.max(1, b.enemyCastle.maxHp)) * 100));
      const mBar = document.getElementById('kvk-my-castle-bar'), eBar = document.getElementById('kvk-en-castle-bar');
      if (mBar) mBar.style.width = `${myPct}%`; if (eBar) eBar.style.width = `${enPct}%`;
      const mTxt = document.getElementById('kvk-my-castle-hp'), eTxt = document.getElementById('kvk-en-castle-hp');
      if (mTxt) mTxt.textContent = `🏯 ${b.myCastle.hp.toLocaleString('vi-VN')} (${myPct}%)`;
      if (eTxt) eTxt.textContent = `${b.enemyCastle.hp.toLocaleString('vi-VN')} (${enPct}%) 🏯`;

      const rem = Math.max(0, Math.ceil((b.timeLimit || KVK_SIEGE_TIME_LIMIT) - b.elapsed));
      const tm = document.getElementById('kvk-timer');
      if (tm) tm.textContent = `${String(Math.floor(rem / 60)).padStart(2, '0')}:${String(rem % 60).padStart(2, '0')}`;

      // Hiển thị bùa lợi cầu đang chiếm gọn trên thanh trung tâm
      const brWrap = document.getElementById('kvk-bridge-buffs');
      if (brWrap && Array.isArray(b.bridgesState)) {
        const html = b.bridgesState.map(bs => {
          const col = bs.owner === 'ally' ? '#4ADE80' : (bs.owner === 'enemy' ? '#F87171' : 'rgba(255,247,223,0.28)');
          const bg = bs.owner === 'ally' ? 'rgba(22,101,52,0.85)' : (bs.owner === 'enemy' ? 'rgba(127,29,29,0.85)' : 'rgba(0,0,0,0.35)');
          return `<span title="${bs.name}: ${bs.buffShort}" style="display:inline-flex;align-items:center;justify-content:center;width:16px;height:14px;border-radius:4px;font-size:8.5px;background:${bg};border:1px solid ${col};">${bs.buffIcon}</span>`;
        }).join('');
        if (brWrap._lastHtml !== html) { brWrap.innerHTML = html; brWrap._lastHtml = html; }
      }

      // Cập nhật số đạo quân từng binh chủng trên thanh Chọn Nhanh 5 nút
      const grpCounts = { infantry: 0, cavalry: 0, spearmen: 0, archers: 0, royalGuard: 0 };
      allies.forEach(s => { if (grpCounts[s.unitKey] != null) grpCounts[s.unitKey]++; });
      KVK_UNIT_TYPES.forEach(u => {
        const btn = document.querySelector(`[data-kvk-group="${u.key}"]`);
        if (!btn) return;
        const cnt = grpCounts[u.key] || 0;
        const badge = btn.querySelector('.kvk-grp-cnt');
        if (badge) badge.textContent = String(cnt);
        btn.classList.toggle('empty', cnt <= 0);
        btn.classList.toggle('active', b.selectedUnitGroup === u.key && cnt > 0);
      });

      // Cập nhật tại chỗ thẻ tướng dưới đáy (quân số, % máu, thanh nộ khí/hồi chiêu & viền phát sáng vàng sẵn sàng)
      const strip = document.getElementById('kvk-squad-strip');
      if (strip) {
        b.squads.forEach(sq => {
          if (sq.side !== 'ally') return;
          const chip = strip.querySelector(`[data-kvk-pick-sq="${sq.id}"]`);
          if (!chip) return;
          const hpPct = sq.alive ? Math.max(0, Math.round((sq.hp / Math.max(1, sq.maxHp)) * 100)) : 0;
          const cd = Math.max(0, Number(sq.skillCd) || 0);
          const ready = sq.alive && cd <= 0.05;
          const cdPct = sq.alive ? Math.max(0, Math.min(100, Math.round(((11 - Math.min(11, cd)) / 11) * 100))) : 0;
          chip.classList.toggle('dead', !sq.alive);
          chip.classList.toggle('skill-ready', ready);
          chip.classList.toggle('selected', sq.id === b.selectedSquadId || (Boolean(b.selectedUnitGroup) && sq.unitKey === b.selectedUnitGroup && sq.alive));
          const subEl = chip.querySelector('.kvk-sq-sub');
          if (subEl) subEl.textContent = sq.alive ? `${sq.soldiers.toLocaleString('vi-VN')} • ${hpPct}%` : 'Tử trận';
          const cdTxt = chip.querySelector('.kvk-sq-cd');
          if (cdTxt) {
            cdTxt.textContent = !sq.alive ? '—' : (ready ? '⚡ Sẵn sàng' : `⏳ ${Math.ceil(cd)}s`);
            cdTxt.style.color = ready ? '#FACC15' : '#D6C7AE';
          }
          const cdFill = chip.querySelector('.kvk-cd-fill');
          if (cdFill) cdFill.style.width = `${cdPct}%`;
        });
      }

      const skBtn = document.getElementById('kvk-act-skill');
      const selSq = b.squads.find(s => s.id === b.selectedSquadId && s.alive);
      if (skBtn && selSq) skBtn.textContent = selSq.skillCd > 0 ? `⚡ ${Math.ceil(selSq.skillCd)}s` : '⚡ Tuyệt Kỹ';
    }

    function updateKvkSimulation(dt) {
      const b = kvkBattle; if (!b || b.ended) return;
      const allies = b.squads.filter(s => s.side === 'ally' && s.alive), enemies = b.squads.filter(s => s.side === 'enemy' && s.alive);
      if (b.myCastle && b.myCastle.towerFlash > 0) b.myCastle.towerFlash = Math.max(0, b.myCastle.towerFlash - dt);
      if (b.enemyCastle && b.enemyCastle.towerFlash > 0) b.enemyCastle.towerFlash = Math.max(0, b.enemyCastle.towerFlash - dt);

      // Máy Khách (Guest) trong trận Live 1v1: ngoại suy vận tốc + bám mục tiêu mượt 60 FPS -> hết hẳn giật cụt!
      if (!b.isHost && b.mode === 'live') {
        const nowPerf = performance.now();
        b.squads.forEach(sq => {
          if (!sq.alive) return;
          if (sq.hitFlash > 0) sq.hitFlash = Math.max(0, sq.hitFlash - dt);
          if (sq.attackAnim > 0) sq.attackAnim = Math.max(0, sq.attackAnim - dt * 3.0);
          if (sq.skillCd > 0) sq.skillCd = Math.max(0, sq.skillCd - dt);
          if (sq.skillFlash > 0) sq.skillFlash = Math.max(0, sq.skillFlash - dt);
          if (sq.dustCd > 0) sq.dustCd = Math.max(0, sq.dustCd - dt);

          const prevX = sq.x, prevY = sq.y;
          const useOptMove = (
            sq.side === 'ally' && !sq.inCombat &&
            (sq._optUntil || 0) > nowPerf &&
            sq._optTx != null && sq._optTy != null &&
            Math.hypot(sq._syncVx || 0, sq._syncVy || 0) < 10
          );
          if (useOptMove) {
            const movedOpt = moveKvkSquadSmart(sq, sq._optTx, sq._optTy, dt);
            if (!movedOpt) { sq._optUntil = 0; }
          } else if (typeof sq._syncX === 'number' && typeof sq._syncY === 'number') {
            const ageSec = Math.min(0.42, Math.max(0, (nowPerf - (sq._syncRecvAt || nowPerf)) / 1000));
            const goalX = Math.max(145, Math.min(KVK_MAP_W - 145, sq._syncX + (sq._syncVx || 0) * ageSec));
            const goalY = Math.max(95, Math.min(KVK_MAP_H - 95, sq._syncY + (sq._syncVy || 0) * ageSec));
            const err = Math.hypot(goalX - sq.x, goalY - sq.y);
            if (err > 320) {
              sq.x = goalX; sq.y = goalY;
            } else {
              const kSmooth = 1 - Math.exp(-9.0 * dt);
              sq.x += (goalX - sq.x) * kSmooth;
              sq.y += (goalY - sq.y) * kSmooth;
            }
          }

          const stepDx = sq.x - prevX, stepDy = sq.y - prevY;
          const visSpd = Math.hypot(stepDx, stepDy) / Math.max(0.004, dt);
          sq.moving = !sq.inCombat && Boolean(sq._hostMoving || useOptMove || visSpd > 7);
          if (visSpd > 8 && Math.abs(stepDx) > 0.15) sq.facing = stepDx >= 0 ? 1 : -1;
          if (sq.moving && !sq.inCombat && sq.dustCd <= 0) {
            sq.dustCd = 0.34;
            spawnKvkDust(sq.x, sq.y, sq.facing);
          }
          if (sq.moving || sq.inCombat) sq.animPhase += dt * (sq.inCombat ? 15 : (sq.unitKey === 'cavalry' ? 10 : 8.5));
          if (sq.inCombat) {
            sq.vfxCd = (sq.vfxCd || 0) - dt;
            if (sq.vfxCd <= 0) {
              sq.vfxCd = (sq.range || 88) > 140 ? 0.30 : 0.25;
              sq.attackAnim = Math.max(sq.attackAnim || 0, 0.75);
              const oppSide = sq.side === 'ally' ? enemies : allies;
              const nearFoe = oppSide.slice().sort((a, c) => Math.hypot(a.x - sq.x, a.y - sq.y) - Math.hypot(c.x - sq.x, c.y - sq.y))[0];
              if (nearFoe) {
                if ((sq.range || 88) > 140 && b.arrows.length < 220) {
                  for (let a = 0; a < 3; a++) {
                    b.arrows.push({ x: sq.x, y: sq.y - 18 + (a * 6 - 6), tx: nearFoe.x + (Math.random() * 28 - 14), ty: nearFoe.y + (Math.random() * 20 - 10), color: sq.side === 'ally' ? '#FEF08A' : '#E9D5FF', life: 0.30, maxLife: 0.30, fire: a === 1 });
                  }
                } else {
                  const mx = (sq.x + nearFoe.x) * 0.5, my = (sq.y + nearFoe.y) * 0.5;
                  spawnKvkSlashVfx(mx, my, sq.facing, sq.side === 'ally' ? '#FEF08A' : '#FCA5A5', 26, false);
                  spawnKvkSparks(mx, my, 6, '#FEF08A', '#FB923C');
                }
              }
            }
          }
        });
        tickKvkVisualParticles(b, dt);
        b.hudTimer += dt;
        if (b.hudTimer >= 0.16) {
          b.hudTimer = 0;
          updateKvkLiveHudElements(b);
          // Kiểm tra kỹ trên Firebase trước khi kết luận Host mất kết nối (>45s không tín hiệu) để tránh lệch trạng thái 2 bên!
          if (b.lastSyncRecvAt && (Date.now() - b.lastSyncRecvAt > 45000) && !b._checkingHostAlive) {
            b._checkingHostAlive = true;
            if (cloudDb) {
              cloudDb.ref(`kvk_battles/${b.id}/state`).once('value').then((snap) => {
                if (!kvkBattle || kvkBattle.id !== b.id || kvkBattle.ended) return;
                b._checkingHostAlive = false;
                const st = snap.val();
                if (st && st.end === 1) {
                  applyHostStateSnapshotToGuest(st);
                } else if (st && st.ts && (Date.now() - Number(st.ts) < 45000)) {
                  applyHostStateSnapshotToGuest(st);
                } else {
                  cloudDb.ref(`kvk_battles/${b.id}/state`).update({ end: 1, win: 'enemy', ts: Date.now() }).catch(() => {});
                  finishKvkBattle('win', { lootGold: 0, becameVassal: false, reason: 'Đối phương mất kết nối quá lâu — Thủ Thành thành công!' });
                }
              }).catch(() => { if (b) b._checkingHostAlive = false; });
            }
          }
        }
        return;
      }

      b.elapsed += dt;
      updateKvkBridges(b, dt);

      // Hết 3 phút mà bên Công (Host) chưa hạ được Cửa Cung bên Thủ -> Bên Thủ Thắng!
      if (b.elapsed >= (b.timeLimit || KVK_SIEGE_TIME_LIMIT)) {
        resolveKvkHostDefeatAndSync('Hết 3 phút công thành — Địch thủ thành vững chắc!');
        return;
      }

      b.aiTimer += dt;
      if (b.aiTimer >= 0.5) {
        b.aiTimer = 0;
        b.aiParity = !b.aiParity;
        const runSideAI = (sideSquads, foeSquads, homeCastle, sideAuto, skipDragging) => {
          sideSquads.forEach(sq => {
            if (skipDragging && b.dragging && (b.dragging.squadId === sq.id || (b.dragging.isGroup && b.dragging.unitKey === sq.unitKey))) return;
            const canAutoSkill = sideAuto || sq.orderMode === 'defend';
            if (canAutoSkill && sq.skillCd <= 0 && sq.inCombat) executeKvkSquadSkill(sq);

            if (sq.orderMode === 'defend') {
              const threat = foeSquads.slice().sort((a, c) => Math.hypot(a.x - sq.x, a.y - sq.y) - Math.hypot(c.x - sq.x, c.y - sq.y))[0];
              if (threat && (Math.hypot(threat.x - sq.x, threat.y - sq.y) <= 460 || Math.hypot(threat.x - homeCastle.x, threat.y - homeCastle.y) <= 680)) {
                sq.targetId = threat.id; sq.attackCastle = false;
              } else {
                sq.targetId = null; sq.attackCastle = false;
                if (sq.guardPos) { sq.tx = sq.guardPos.x; sq.ty = sq.guardPos.y; }
              }
              return;
            }

            if (sq.orderMode === 'move') {
              if (sideAuto && sq.tx == null && sq.ty == null && (sq.manualUntil || 0) <= b.elapsed) {
                sq.orderMode = 'auto';
              } else {
                const near = foeSquads.find(f => Math.hypot(f.x - sq.x, f.y - sq.y) <= Math.max(150, sq.range));
                if (near) sq.targetId = near.id;
                return;
              }
            }

            if (sideAuto) {
              const hasManualLock = (sq.manualUntil || 0) > b.elapsed && (
                (sq.targetId && foeSquads.some(f => f.id === sq.targetId)) || sq.attackCastle
              );
              if (hasManualLock) return;
              if (foeSquads.length) {
                const nearest = foeSquads.slice().sort((a, c) => Math.hypot(a.x - sq.x, a.y - sq.y) - Math.hypot(c.x - sq.x, c.y - sq.y))[0];
                sq.targetId = nearest.id; sq.attackCastle = false;
              } else {
                sq.targetId = null; sq.attackCastle = true;
              }
            }
          });
        };
        const runAllyAI = () => runSideAI(allies, enemies, b.myCastle, Boolean(b.autoBattle), true);
        const runEnemyAI = () => runSideAI(enemies, allies, b.enemyCastle, Boolean(!b.guestJoined || b.guestAuto), false);
        if (b.aiParity) { runAllyAI(); runEnemyAI(); } else { runEnemyAI(); runAllyAI(); }
      }

      b.tickParity = !b.tickParity;
      const orderedSquads = b.tickParity ? b.squads.slice().reverse() : b.squads;
      orderedSquads.forEach(sq => {
        if (!sq.alive) return;
        if (sq.atkCd > 0) sq.atkCd -= dt; if (sq.attackAnim > 0) sq.attackAnim = Math.max(0, sq.attackAnim - dt * 3.0);
        if (sq.hitFlash > 0) sq.hitFlash = Math.max(0, sq.hitFlash - dt); if (sq.dustCd > 0) sq.dustCd -= dt;
        if (sq.skillCd > 0) sq.skillCd = Math.max(0, sq.skillCd - dt); if (sq.skillFlash > 0) sq.skillFlash = Math.max(0, sq.skillFlash - dt);

        const foes = sq.side === 'ally' ? enemies : allies;
        const foeCastle = sq.side === 'ally' ? b.enemyCastle : b.myCastle;
        const homeCastle = sq.side === 'ally' ? b.myCastle : b.enemyCastle;
        const lockFoe = sq.targetId ? foes.find(f => f.id === sq.targetId) : null;
        if (!lockFoe) sq.targetId = null;

        const atkRange = sq.range || 88;
        const isRanged = atkRange > 140;
        const inRangeFoe = lockFoe && Math.hypot(lockFoe.x - sq.x, lockFoe.y - sq.y) <= atkRange
          ? lockFoe : foes.find(f => Math.hypot(f.x - sq.x, f.y - sq.y) <= atkRange);

        if (inRangeFoe) {
          sq.inCombat = true; sq.moving = false;
          if (Math.abs(inRangeFoe.x - sq.x) > 4) sq.facing = inRangeFoe.x >= sq.x ? 1 : -1;
          sq.animPhase += dt * 15;
          // Hiệu ứng giao tranh dồn dập xen giữa mỗi đòn chính (mũi tên bay liên tục & chém tóe lửa liên hồi)
          sq.vfxCd = (sq.vfxCd || 0) - dt;
          if (sq.vfxCd <= 0) {
            sq.vfxCd = isRanged ? 0.28 : 0.24;
            sq.attackAnim = Math.max(sq.attackAnim || 0, 0.72);
            if (isRanged) {
              if (b.arrows.length < 220) {
                for (let a = 0; a < 3; a++) {
                  b.arrows.push({
                    x: sq.x + sq.facing * 12 + (Math.random() * 14 - 7),
                    y: sq.y - 18 + (Math.random() * 16 - 8),
                    tx: inRangeFoe.x + (Math.random() * 34 - 17),
                    ty: inRangeFoe.y + (Math.random() * 24 - 12),
                    color: sq.side === 'ally' ? '#FEF08A' : '#E9D5FF',
                    life: 0.28 + Math.random() * 0.08, maxLife: 0.36, fire: Math.random() < 0.35
                  });
                }
              }
            } else {
              const mx = (sq.x + inRangeFoe.x) * 0.5 + (Math.random() * 24 - 12);
              const my = (sq.y + inRangeFoe.y) * 0.5 + (Math.random() * 20 - 10);
              spawnKvkSlashVfx(mx, my, sq.facing, sq.side === 'ally' ? '#FFF8D6' : '#FCA5A5', 22 + Math.random() * 10, false);
              spawnKvkSparks(mx, my, 4, '#FEF08A', '#F97316');
            }
          }
          if (sq.atkCd <= 0) {
            sq.atkCd = isRanged ? 1.05 : 0.95; sq.attackAnim = 1;
            const homeAtkBoost = (homeCastle && Math.hypot(sq.x - homeCastle.x, sq.y - homeCastle.y) <= 680) ? 1.12 : 1.0;
            const brAtk = getKvkBridgeBuffsForSide(b, sq.side).atkMult;
            const sideLuck = sq.side === 'ally' ? (b.allyLuck || 1) : (b.enemyLuck || 1);
            const cntMult = getKvkUnitCounterMult(sq.unitKey, inRangeFoe.unitKey);
            // Chiến thuật Đánh Úp / Hội Đồng: nhiều đạo quân cùng tập trung đánh 1 mục tiêu nhận thưởng sát thương!
            const friendSquads = sq.side === 'ally' ? allies : enemies;
            const focusCount = friendSquads.filter(fs => fs.inCombat && (fs.targetId === inRangeFoe.id || Math.hypot(fs.x - inRangeFoe.x, fs.y - inRangeFoe.y) <= (fs.range || 95) + 30)).length;
            const flankMult = focusCount >= 3 ? 1.20 : (focusCount === 2 ? 1.12 : 1.0);
            // Nhân phẩm: Né đòn / Thần Kích / Bạo Kích + Biến thiên ±18% (tuyệt đối công bằng 2 bên)
            const dodgeChance = inRangeFoe.unitKey === 'cavalry' ? 0.11 : (inRangeFoe.unitKey === 'infantry' ? 0.10 : 0.08);
            const critChance = Math.min(0.30, 0.18 + Math.max(0, (sq.atk - 50) * 0.0012));
            const roll = Math.random();
            let rngMult = 1.0, isCrit = false, hitTag = '';
            if (roll < dodgeChance) { rngMult = 0.32; hitTag = 'dodge'; }
            else if (roll < dodgeChance + 0.05) { rngMult = 2.15; isCrit = true; hitTag = 'super'; }
            else if (roll < dodgeChance + 0.05 + critChance) { rngMult = 1.52; isCrit = true; }
            const variance = 0.82 + Math.random() * 0.36;
            const solFactor = sq.soldiers / 1200;
            const armorMit = 100 / (100 + (inRangeFoe.def || 40) * 0.90);
            const dmg = Math.max(1, sq.atk * 2.85 * brAtk * solFactor * armorMit * homeAtkBoost * cntMult * flankMult * sideLuck * variance * rngMult);
            applyKvkDamageToSquad(inRangeFoe, dmg, isCrit, sq, hitTag);
            if (isRanged) {
              const volley = isCrit ? 8 : 5;
              if (b.arrows.length < 220) {
                for (let a = 0; a < volley; a++) {
                  b.arrows.push({
                    x: sq.x + sq.facing * 14 + (Math.random() * 18 - 9),
                    y: sq.y - 20 + (a * 5 - volley * 2.5),
                    tx: inRangeFoe.x + (Math.random() * 38 - 19),
                    ty: inRangeFoe.y + (Math.random() * 26 - 13),
                    color: isCrit ? '#FACC15' : (sq.side === 'ally' ? '#FEF08A' : '#E9D5FF'),
                    life: 0.30 + Math.random() * 0.10, maxLife: 0.40, fire: isCrit || (a % 2 === 0)
                  });
                }
              }
              spawnKvkSparks(inRangeFoe.x, inRangeFoe.y, isCrit ? 12 : 6, '#FEF08A', '#FB923C', isCrit);
              if (isCrit && b.effects.length < 48) b.effects.push({ x: inRangeFoe.x, y: inRangeFoe.y, r: 10, maxR: 60, color: '#FACC15', life: 0.34, maxLife: 0.34, fill: false });
            } else {
              const hx = (sq.x + inRangeFoe.x) * 0.5, hy = (sq.y + inRangeFoe.y) * 0.5;
              spawnKvkSlashVfx(hx, hy, sq.facing, isCrit ? '#FACC15' : '#FFF8D6', isCrit ? 40 : 30, isCrit);
              spawnKvkSlashVfx(hx + (Math.random() * 16 - 8), hy + (Math.random() * 14 - 7), -sq.facing, '#FB923C', 26, false);
              spawnKvkSparks(hx, hy, isCrit ? 14 : 7, '#FEF08A', '#EF4444', isCrit);
              if (isCrit && b.effects.length < 48) b.effects.push({ x: hx, y: hy, r: 12, maxR: 68, color: '#FB923C', life: 0.36, maxLife: 0.36, fill: false });
            }
          }
          return;
        }

        const castleRange = isRanged ? 380 : 245;
        if ((sq.attackCastle || (foes.length === 0 && sq.orderMode !== 'defend')) && Math.hypot(foeCastle.x - sq.x, foeCastle.y - sq.y) <= castleRange) {
          sq.inCombat = true; sq.moving = false; sq.facing = foeCastle.x >= sq.x ? 1 : -1; sq.animPhase += dt * 15;
          sq.vfxCd = (sq.vfxCd || 0) - dt;
          if (sq.vfxCd <= 0) {
            sq.vfxCd = 0.28;
            sq.attackAnim = Math.max(sq.attackAnim || 0, 0.72);
            if (isRanged && b.arrows.length < 220) {
              for (let a = 0; a < 3; a++) {
                b.arrows.push({ x: sq.x, y: sq.y - 18 + (a * 6 - 6), tx: foeCastle.x + (Math.random() * 44 - 22), ty: foeCastle.y - 25 + (Math.random() * 80 - 40), color: '#FB923C', life: 0.32, maxLife: 0.32, fire: true });
              }
            } else {
              spawnKvkSlashVfx(foeCastle.x + (sq.side === 'ally' ? -115 : 115), foeCastle.y + (Math.random() * 100 - 50), sq.facing, '#FB923C', 32, false);
              spawnKvkSparks(foeCastle.x + (sq.side === 'ally' ? -110 : 110), foeCastle.y + (Math.random() * 90 - 45), 6, '#FACC15', '#EF4444');
            }
          }
          if (sq.atkCd <= 0) {
            sq.atkCd = 1.05; sq.attackAnim = 1;
            const wallRed = getKvkWallDamageReduction(foeCastle.wallLv || 1);
            const brAtk = getKvkBridgeBuffsForSide(b, sq.side).atkMult;
            const sideLuck = sq.side === 'ally' ? (b.allyLuck || 1) : (b.enemyLuck || 1);
            const solFactor = sq.soldiers / 1200;
            const rawCastleDmg = sq.atk * 2.6 * brAtk * solFactor * sideLuck * (0.88 + Math.random() * 0.24);
            const cDmg = Math.max(8, Math.round(rawCastleDmg * (1 - wallRed)));
            foeCastle.hp = Math.max(0, foeCastle.hp - cDmg);
            const nowMs = Date.now();
            if (nowMs - (b.lastSiegeFeedAt || 0) > 4200) {
              b.lastSiegeFeedAt = nowMs;
              const hittingEnemy = sq.side === 'ally';
              pushKvkKillFeed(
                hittingEnemy ? '🔥 Quân ta đang công phá Cửa Cung địch!' : '🚨 Cửa Cung quân ta đang bị công phá!',
                hittingEnemy ? '🚨 Cửa Cung quân ta đang bị công phá!' : '🔥 Quân ta đang công phá Cửa Cung địch!',
                hittingEnemy ? 'ally' : 'siege',
                false
              );
            }
            if (isRanged && b.arrows.length < 220) {
              for (let a = 0; a < 5; a++) {
                b.arrows.push({ x: sq.x, y: sq.y - 20 + (a * 5 - 10), tx: foeCastle.x + (Math.random() * 48 - 24), ty: foeCastle.y - 20 + (Math.random() * 80 - 40), color: '#FB923C', life: 0.34, maxLife: 0.34, fire: true });
              }
            } else {
              spawnKvkSlashVfx(foeCastle.x + (sq.side === 'ally' ? -115 : 115), foeCastle.y + (Math.random() * 90 - 45), sq.facing, '#FACC15', 38, true);
              spawnKvkSparks(foeCastle.x + (sq.side === 'ally' ? -110 : 110), foeCastle.y, 12, '#FEF08A', '#EF4444', true);
            }
            b.floatTexts.push({ x: foeCastle.x, y: foeCastle.y - 110, text: `🔥 -${cDmg}`, color: '#FB923C', life: 0.95 });
          }
          return;
        }

        sq.inCombat = false;
        let destX = sq.tx, destY = sq.ty;
        if (lockFoe) { destX = lockFoe.x; destY = lockFoe.y; }
        else if (sq.attackCastle) { destX = foeCastle.x + (sq.side === 'ally' ? -205 : 205); destY = foeCastle.y; }

        if (destX != null && destY != null) {
          const prevX = sq.x, prevY = sq.y;
          const moved = moveKvkSquadSmart(sq, destX, destY, dt);
          if (moved) {
            const invDt = 1 / Math.max(0.004, dt);
            const rawVx = (sq.x - prevX) * invDt, rawVy = (sq.y - prevY) * invDt;
            sq._vx = (sq._vx || 0) * 0.35 + rawVx * 0.65;
            sq._vy = (sq._vy || 0) * 0.35 + rawVy * 0.65;
            sq.moving = true; sq.animPhase += dt * (sq.unitKey === 'cavalry' ? 10 : 8);
            if (sq.dustCd <= 0) { sq.dustCd = 0.34; spawnKvkDust(sq.x, sq.y, sq.facing); }
          } else {
            sq.moving = false; sq._vx = 0; sq._vy = 0;
            if (!lockFoe && !sq.attackCastle) {
              sq.tx = null; sq.ty = null;
              const isAutoSide = sq.side === 'ally' ? Boolean(b.autoBattle) : Boolean(!b.guestJoined || b.guestAuto);
              if (sq.orderMode === 'move' && isAutoSide && (sq.manualUntil || 0) <= b.elapsed) sq.orderMode = 'auto';
            }
          }
        } else {
          sq.moving = false; sq._vx = 0; sq._vy = 0;
        }
      });

      // Tháp Tiễn & Hỏa Pháo Thủ Thành: đảo lượt bắn theo tickParity (công bằng tuyệt đối 2 bên) + chớp lửa nòng tháp!
      const towerPairs = [
        { castle: b.myCastle, foes: enemies, color: '#FEF08A', isAllyTower: true },
        { castle: b.enemyCastle, foes: allies, color: '#FCA5A5', isAllyTower: false }
      ];
      if (b.tickParity) towerPairs.reverse();
      towerPairs.forEach(({ castle, foes, color, isAllyTower }) => {
        if (castle.arrowCd > 0) castle.arrowCd -= dt;
        if (castle.arrowCd > 0) return;
        const tw = getKvkTowerStats(castle.lv || 1, castle.towerLv || 1);
        const targets = foes
          .filter(f => Math.hypot(f.x - castle.x, f.y - castle.y) <= tw.range)
          .sort((a, c) => Math.hypot(a.x - castle.x, a.y - castle.y) - Math.hypot(c.x - castle.x, c.y - castle.y))
          .slice(0, tw.multiShot);
        if (targets.length) {
          castle.arrowCd = tw.cd;
          castle.towerFlash = 0.28;
          const nowMs = Date.now();
          if (nowMs - (b.lastTowerFeedAt || 0) > 4800) {
            b.lastTowerFeedAt = nowMs;
            pushKvkKillFeed(
              isAllyTower ? '🗼 Tháp Tiễn quân ta đang xả hỏa tiễn!' : '🗼 Tháp Tiễn địch đang bắn xối xả!',
              isAllyTower ? '🗼 Tháp Tiễn địch đang bắn xối xả!' : '🗼 Tháp Tiễn quân ta đang xả hỏa tiễn!',
              'neutral',
              false
            );
          }
          const isFire = (castle.towerLv || 1) >= 3;
          const dir = isAllyTower ? 1 : -1;
          targets.forEach((tg, idx) => {
            if (b.arrows.length < 220) {
              const fromY = castle.y + (idx % 2 === 0 ? -136 : 136) - 34;
              for (let kArr = 0; kArr < 3; kArr++) {
                b.arrows.push({
                  x: castle.x + dir * 124 + (kArr * 6 - 6),
                  y: fromY + (kArr * 5 - 5),
                  tx: tg.x + (Math.random() * 26 - 13),
                  ty: tg.y + (Math.random() * 18 - 9),
                  color: isFire ? '#FB923C' : color,
                  life: 0.30 + kArr * 0.04, maxLife: 0.38, fire: isFire || kArr === 1
                });
              }
            }
            spawnKvkSparks(tg.x, tg.y, 6, '#FEF08A', '#FB923C');
            applyKvkDamageToSquad(tg, tw.dmg, false);
          });
        }
      });

      tickKvkVisualParticles(b, dt);

      b.hudTimer += dt;
      if (b.hudTimer >= 0.16) {
        b.hudTimer = 0;
        updateKvkLiveHudElements(b);
      }
      b.syncTimer = (b.syncTimer || 0) + dt;
      const liveSyncGap = (b.guestJoined || b.mode === 'live') ? 0.15 : 0.28;
      if (b.isHost && !b.opp.isNpc && b.syncTimer >= liveSyncGap) { b.syncTimer = 0; pushKvkHostStateToCloud(false, false); }
      if (b.enemyCastle.hp <= 0 && b.myCastle.hp <= 0) {
        const allyRem = b.squads.filter(s => s.side === 'ally' && s.alive).reduce((acc, s) => acc + (s.soldiers || 0), 0);
        const enemyRem = b.squads.filter(s => s.side === 'enemy' && s.alive).reduce((acc, s) => acc + (s.soldiers || 0), 0);
        if (allyRem > enemyRem || (allyRem === enemyRem && b.tickParity)) resolveKvkHostVictoryAndSync('Cả hai Cửa Cung cùng sập — quân ta còn nhiều binh lực hơn!');
        else resolveKvkHostDefeatAndSync('Cả hai Cửa Cung cùng sập — quân địch còn nhiều binh lực hơn!');
      } else if (b.enemyCastle.hp <= 0) {
        resolveKvkHostVictoryAndSync();
      } else if (b.myCastle.hp <= 0) {
        resolveKvkHostDefeatAndSync('Cửa Cung đã thất thủ!');
      }
    }

    const _kvkGlowSpriteCache = {};
    function getKvkGlowSprite(colorHex = '#FACC15') {
      const safeHex = (typeof colorHex === 'string' && /^#[0-9a-fA-F]{6}$/.test(colorHex)) ? colorHex : '#FACC15';
      if (_kvkGlowSpriteCache[safeHex]) return _kvkGlowSpriteCache[safeHex];
      const c = document.createElement('canvas'); c.width = 48; c.height = 48;
      const gctx = c.getContext('2d');
      const g = gctx.createRadialGradient(24, 24, 1, 24, 24, 24);
      g.addColorStop(0, '#FFFFFF');
      g.addColorStop(0.24, safeHex);
      g.addColorStop(0.58, safeHex + '55');
      g.addColorStop(1, safeHex + '00');
      gctx.fillStyle = g;
      gctx.fillRect(0, 0, 48, 48);
      _kvkGlowSpriteCache[safeHex] = c;
      return c;
    }

    function drawKvkCastle(ctx, castle, isAlly, labelName, spriteCanvas) {
      const { x, y, hp, maxHp } = castle, pct = Math.max(0, hp / Math.max(1, maxHp));
      const now = performance.now();
      const dir = isAlly ? 1 : -1;
      const tw = getKvkTowerStats(castle.lv || 1, castle.towerLv || 1);
      const auraR = 680;
      const towerR = tw.range || 402;
      ctx.save();

      // 1. Vòng nét đứt Aura Địa Lợi Thủ Thành (680px — quân phe mình đứng trong vùng hưởng giáp Thủ Thành & +12% Công)
      ctx.save();
      ctx.fillStyle = isAlly ? 'rgba(34, 197, 94, 0.045)' : 'rgba(96, 165, 250, 0.045)';
      ctx.beginPath(); ctx.arc(x, y, auraR, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = isAlly ? 'rgba(74, 222, 128, 0.48)' : 'rgba(96, 165, 250, 0.48)';
      ctx.lineWidth = 3.2; ctx.setLineDash([18, 12]); ctx.lineDashOffset = -(now * 0.018);
      ctx.beginPath(); ctx.arc(x, y, auraR, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      // Nhãn vòng Địa Lợi Thủ Thành ở rìa tiền tuyến
      ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif'; ctx.textAlign = 'center';
      const auraLblX = x + dir * (auraR - 14), auraLblY = y - 165;
      ctx.fillStyle = 'rgba(12, 26, 16, 0.72)';
      ctx.beginPath(); ctx.roundRect(auraLblX - 58, auraLblY - 12, 116, 18, 6); ctx.fill();
      ctx.fillStyle = isAlly ? '#86EFAC' : '#93C5FD';
      ctx.fillText('🛡️ Địa Lợi Thủ', auraLblX, auraLblY + 1);
      ctx.restore();

      // 2. Vòng nét đứt Tầm Bắn Tháp Tiễn (đỏ cam rõ rệt để biết ranh giới bị tháp bắn)
      ctx.save();
      ctx.fillStyle = 'rgba(239, 68, 68, 0.05)';
      ctx.beginPath(); ctx.arc(x, y, towerR, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(248, 113, 113, 0.62)';
      ctx.lineWidth = 3.2; ctx.setLineDash([12, 9]); ctx.lineDashOffset = now * 0.022;
      ctx.beginPath(); ctx.arc(x, y, towerR, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif'; ctx.textAlign = 'center';
      const twLblX = x + dir * (towerR - 12), twLblY = y + 178;
      ctx.fillStyle = 'rgba(42, 10, 10, 0.76)';
      ctx.beginPath(); ctx.roundRect(twLblX - 58, twLblY - 12, 116, 18, 6); ctx.fill();
      ctx.fillStyle = '#FCA5A5';
      ctx.fillText(`🗼 Tầm Tháp ${towerR}`, twLblX, twLblY + 1);
      ctx.restore();

      if (spriteCanvas) ctx.drawImage(spriteCanvas, x - 280, y - 420);

      // Chớp hỏa tiễn phát sáng trên 2 Tháp Tiễn tiền tuyến khi bắn!
      if ((castle.towerFlash || 0) > 0) {
        const tf = Math.min(1, castle.towerFlash / 0.28);
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = tf * 0.92;
        const flareR = 32 + tf * 22;
        const flareSp = getKvkGlowSprite('#FB923C');
        const coreSp = getKvkGlowSprite('#FEF08A');
        [-136, 136].forEach(dy => {
          const fx = x + dir * 124, fy = y + dy - 34;
          ctx.drawImage(flareSp, fx - flareR, fy - flareR, flareR * 2, flareR * 2);
          ctx.drawImage(coreSp, fx - flareR * 0.5, fy - flareR * 0.5, flareR, flareR);
        });
        ctx.restore();
      }

      // Song kỳ hiệu hoàng triều bay phấp phới trên cổng thành
      const drawFlag = (fx, fy, h, w) => {
        const wv1 = Math.sin(now * 0.0065 + fy * 0.02) * 7;
        const wv2 = Math.cos(now * 0.009 + fy * 0.03) * 5;
        ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx, fy - h); ctx.stroke();
        ctx.fillStyle = '#FACC15'; ctx.beginPath(); ctx.arc(fx, fy - h - 2, 3.8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = isAlly ? '#DC2626' : '#6D28D9';
        ctx.beginPath();
        ctx.moveTo(fx, fy - h + 2);
        ctx.quadraticCurveTo(fx + dir * w * 0.55, fy - h + 8 + wv1 * 0.6, fx + dir * w, fy - h + 14 + wv1);
        ctx.quadraticCurveTo(fx + dir * w * 0.55, fy - h + 28 + wv2, fx, fy - h + 32);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 1.4; ctx.stroke();
        ctx.fillStyle = '#FEF08A'; ctx.beginPath(); ctx.arc(fx + dir * w * 0.34, fy - h + 17 + wv1 * 0.3, 4.2, 0, Math.PI * 2); ctx.fill();
      };
      drawFlag(x + dir * 114, y - 122, 74, 58);
      drawFlag(x + dir * 114, y + 114, 66, 52);

      // Đèn lồng & ánh lửa ấm hai bên Ngọ Môn
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const glowG = getKvkGlowSprite(isAlly ? '#F97316' : '#A855F7');
      const pulseL = 22 + Math.sin(now * 0.008) * 4;
      ctx.globalAlpha = 0.55;
      ctx.drawImage(glowG, x + dir * 114 - pulseL, y - 74 - pulseL, pulseL * 2, pulseL * 2);
      ctx.drawImage(glowG, x + dir * 114 - pulseL, y + 74 - pulseL, pulseL * 2, pulseL * 2);
      ctx.restore();

      // Khói & lửa chiến trận đa lớp khi thành bị hư hại
      if (pct < 0.82) {
        const dmgRatio = Math.min(1, (0.82 - pct) / 0.82);
        const fireSpots = [
          [x + dir * 92, y - 42],
          [x + dir * 106, y + 36],
          [x + dir * 24, y - 96]
        ];
        const count = dmgRatio > 0.5 ? 3 : (dmgRatio > 0.25 ? 2 : 1);
        for (let fi = 0; fi < count; fi++) {
          const [fx, fy] = fireSpots[fi];
          const fl = Math.sin(now * 0.015 + fi * 2.1) * 6;
          ctx.fillStyle = `rgba(38, 28, 24, ${0.26 + dmgRatio * 0.24})`;
          ctx.beginPath(); ctx.arc(fx - dir * 6, fy - 24 - Math.abs(fl), 22 + dmgRatio * 14, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(fx + dir * 8, fy - 42 - fl * 0.6, 16 + dmgRatio * 10, 0, Math.PI * 2); ctx.fill();
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = 0.72;
          const rFire = 26 + dmgRatio * 18 + fl * 0.4;
          ctx.drawImage(getKvkGlowSprite('#F97316'), fx - rFire, fy - rFire, rFire * 2, rFire * 2);
          ctx.drawImage(getKvkGlowSprite('#FEF08A'), fx - rFire * 0.55, fy - rFire * 0.55 - 4, rFire * 1.1, rFire * 1.1);
          ctx.restore();
        }
      }

      // Thanh máu & Bảng tên Hoàng Thành
      const bw = 188, bh = 14;
      ctx.fillStyle = 'rgba(18,8,8,0.90)'; ctx.fillRect(x - bw / 2, y - 382, bw, bh);
      const hpG = ctx.createLinearGradient(x - bw / 2, 0, x + bw / 2, 0);
      if (isAlly) { hpG.addColorStop(0, '#16A34A'); hpG.addColorStop(1, '#4ADE80'); }
      else { hpG.addColorStop(0, '#DC2626'); hpG.addColorStop(1, '#F87171'); }
      ctx.fillStyle = hpG; ctx.fillRect(x - bw / 2 + 1.5, y - 380.5, (bw - 3) * pct, bh - 3);
      ctx.strokeStyle = '#F2D16B'; ctx.lineWidth = 1.6; ctx.strokeRect(x - bw / 2, y - 382, bw, bh);
      ctx.font = 'bold 17px "Be Vietnam Pro", sans-serif'; ctx.textAlign = 'center';
      ctx.fillStyle = '#180808'; ctx.fillText(labelName.slice(0, 22), x + 1.5, y - 404.5);
      ctx.fillStyle = '#FFFDF5'; ctx.fillText(labelName.slice(0, 22), x, y - 406);
      ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif';
      ctx.fillStyle = '#FEF08A'; ctx.fillText(`🧱Tường C${castle.wallLv || 1} • 🗼Tháp C${castle.towerLv || 1}`, x, y - 390);
      ctx.restore();
    }

    function drawKvkBridgeOutposts(ctx, b) {
      if (!b || !Array.isArray(b.bridgesState)) return;
      const { bridges } = getKvkObstacles();
      const now = performance.now();
      b.bridgesState.forEach((bs, idx) => {
        const br = bridges[idx];
        if (!br) return;
        const ownerCol = bs.owner === 'ally' ? '#22C55E' : (bs.owner === 'enemy' ? '#A855F7' : '#FACC15');
        const ringCol = bs.contested ? '#F59E0B' : ownerCol;
        const absProg = Math.min(1, Math.abs(bs.prog || 0));
        const progCol = (bs.prog || 0) >= 0 ? '#4ADE80' : '#C084FC';
        const pulse = 0.55 + Math.sin(now * 0.006 + idx * 1.4) * 0.25;

        ctx.save();
        // Vòng chiếm đóng quanh Đồn Trấn Cầu (bán kính 185px)
        ctx.fillStyle = bs.owner === 'ally' ? 'rgba(34, 197, 94, 0.09)' : (bs.owner === 'enemy' ? 'rgba(168, 85, 247, 0.09)' : 'rgba(250, 204, 21, 0.05)');
        ctx.beginPath(); ctx.arc(br.x, br.y, 185, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = ringCol; ctx.globalAlpha = bs.contested ? pulse : 0.58;
        ctx.lineWidth = 3.2; ctx.setLineDash([14, 10]); ctx.lineDashOffset = -(now * 0.02);
        ctx.beginPath(); ctx.arc(br.x, br.y, 185, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]); ctx.globalAlpha = 1;

        // Vòng cung tiến độ chiếm cầu 5 giây
        if (absProg > 0.02) {
          ctx.strokeStyle = progCol; ctx.lineWidth = 6.0; ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(br.x, br.y, 178, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * absProg);
          ctx.stroke();
        }

        // Cột cờ Đồn Trấn Cầu phấp phới trên đầu cầu
        const fx = br.x, fy = br.y - br.h * 0.5 - 6;
        const wave = Math.sin(now * 0.0075 + idx * 2.0) * 6;
        ctx.fillStyle = '#44403C'; ctx.beginPath(); ctx.ellipse(fx, fy + 2, 11, 5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 3.4;
        ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx, fy - 62); ctx.stroke();
        ctx.fillStyle = '#FACC15'; ctx.beginPath(); ctx.arc(fx, fy - 64, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = bs.owner === 'ally' ? '#16A34A' : (bs.owner === 'enemy' ? '#7C3AED' : '#64748B');
        ctx.beginPath();
        ctx.moveTo(fx, fy - 60);
        ctx.quadraticCurveTo(fx + 24, fy - 56 + wave * 0.5, fx + 48, fy - 50 + wave);
        ctx.quadraticCurveTo(fx + 24, fy - 38 + wave * 0.4, fx, fy - 34);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 1.4; ctx.stroke();

        // Biển Đồn Chiến Thuật + Thanh tiến độ chiếm đóng gọn sắc nét (đọc rõ trên màn hình dọc)
        const lbl = bs.contested ? `⚔️ ${bs.name} • Tranh chấp!` : `${bs.name} • ${bs.buffShort}`;
        ctx.font = 'bold 15px "Be Vietnam Pro", sans-serif'; ctx.textAlign = 'center';
        const tw = Math.max(176, ctx.measureText(lbl).width + 26);
        const bx = br.x - tw / 2, by = fy - 104;
        ctx.fillStyle = bs.owner === 'ally' ? 'rgba(14, 52, 28, 0.94)' : (bs.owner === 'enemy' ? 'rgba(46, 16, 72, 0.94)' : 'rgba(24, 16, 12, 0.90)');
        ctx.strokeStyle = ringCol; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.roundRect(bx, by, tw, 34, 8); ctx.fill(); ctx.stroke();
        ctx.fillStyle = bs.contested ? '#FDE68A' : (bs.owner === 'ally' ? '#86EFAC' : (bs.owner === 'enemy' ? '#E9D5FF' : '#FEF08A'));
        ctx.fillText(lbl, br.x, by + 17);
        // Thanh tiến độ chiếm cầu
        const barW = tw - 18, barX = br.x - barW / 2, barY = by + 23;
        ctx.fillStyle = 'rgba(0,0,0,0.58)'; ctx.fillRect(barX, barY, barW, 6);
        if (absProg > 0.01) {
          ctx.fillStyle = progCol; ctx.fillRect(barX, barY, barW * absProg, 6);
        }
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.55)'; ctx.lineWidth = 1; ctx.strokeRect(barX, barY, barW, 6);
        ctx.restore();
      });
    }

    function drawKvkGrandSkillEffect(ctx, se) {
      const prog = 1 - (se.life / se.maxLife);
      const alpha = Math.max(0, Math.min(1, se.life / (se.maxLife * 0.42)));
      const glowSprite = getKvkGlowSprite(se.cPrimary);
      const glowSec = getKvkGlowSprite(se.cSecondary);
      ctx.save();
      ctx.translate(se.x, se.y);

      // Lớp cộng sáng hào quang bán trong suốt (Additive pass)
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // 1. Quầng sáng nhoè mặt đất lan tỏa bán trong suốt
      const groundR = 68 + prog * se.radius * 0.88;
      ctx.globalAlpha = Math.max(0, (1 - prog * 0.85) * 0.36);
      ctx.drawImage(glowSec, -groundR, -groundR * 0.60, groundR * 2, groundR * 1.20);
      ctx.globalAlpha = Math.max(0, (1 - prog) * 0.30);
      ctx.drawImage(glowSprite, -groundR * 0.62, -groundR * 0.40, groundR * 1.24, groundR * 0.80);

      // 2. Bát Quái / Long Trận xoay 2 vòng bán trong suốt
      ctx.save();
      ctx.globalAlpha = alpha * 0.66;
      ctx.scale(1, 0.58);
      const rRing = 44 + prog * (se.radius * 0.78);
      ctx.save(); ctx.rotate(prog * 2.8);
      ctx.strokeStyle = se.cPrimary; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.arc(0, 0, rRing, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ctx.strokeStyle = i % 2 === 0 ? se.cGlow : se.cPrimary;
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * rRing * 0.36, Math.sin(a) * rRing * 0.36);
        ctx.lineTo(Math.cos(a) * rRing, Math.sin(a) * rRing);
        ctx.stroke();
      }
      ctx.restore();
      ctx.save(); ctx.rotate(-prog * 3.6);
      ctx.strokeStyle = se.cSecondary; ctx.lineWidth = 2.4; ctx.setLineDash([14, 10]);
      ctx.beginPath(); ctx.arc(0, 0, rRing * 0.72, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
      ctx.restore();

      // 3. Cột thiên quang mềm bán trong suốt (mờ dần 2 bên biên, không chói trắng khi chồng nhiều chiêu)
      if (prog < 0.68) {
        const pFade = 1 - prog / 0.68;
        const beamW = (44 + (1 - pFade) * 26) * pFade;
        const hg = ctx.createLinearGradient(-beamW, 0, beamW, 0);
        hg.addColorStop(0, se.cPrimary + '00');
        hg.addColorStop(0.28, se.cPrimary + '88');
        hg.addColorStop(0.5, '#FFFDF0');
        hg.addColorStop(0.72, se.cPrimary + '88');
        hg.addColorStop(1, se.cPrimary + '00');
        ctx.globalAlpha = pFade * 0.36;
        ctx.fillStyle = hg;
        ctx.beginPath();
        ctx.moveTo(-beamW * 0.45, -310);
        ctx.lineTo(beamW * 0.45, -310);
        ctx.lineTo(beamW, 18);
        ctx.lineTo(-beamW, 18);
        ctx.closePath();
        ctx.fill();
      }

      // 4. Hiệu ứng đặc trưng theo từng binh chủng (Tia sét / Sóng đao / Mưa tên / Long quang)
      const bolts = se.bolts || [];
      if (prog < 0.85) {
        const bFade = 1 - prog / 0.85;
        ctx.globalAlpha = bFade * 0.74;
        if (se.unitKey === 'archers') {
          for (let i = 0; i < 10; i++) {
            const ang = (i * Math.PI * 2) / 10 + prog * 0.4;
            const dist = 36 + ((i * 29) % 145) + prog * 52;
            const tx = Math.cos(ang) * dist, ty = Math.sin(ang) * dist * 0.62;
            const fall = Math.max(0, 1 - prog * 1.45) * 185;
            ctx.strokeStyle = se.cGlow; ctx.lineWidth = 2.8;
            ctx.beginPath(); ctx.moveTo(tx - 24, ty - 68 - fall); ctx.lineTo(tx, ty - fall); ctx.stroke();
            ctx.drawImage(glowSprite, tx - 13, ty - fall - 13, 26, 26);
          }
        } else if (se.unitKey === 'cavalry' || se.unitKey === 'royalGuard') {
          for (let s = 0; s < 2; s++) {
            const arcR = 48 + prog * (se.radius * (0.68 + s * 0.22));
            const rot = prog * (s === 0 ? 5.2 : -4.4) + s * Math.PI;
            ctx.strokeStyle = s === 0 ? se.cGlow : se.cSecondary;
            ctx.lineWidth = (8.5 - s * 2.5) * bFade; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.arc(0, 0, arcR, rot, rot + 2.0); ctx.stroke();
            ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.2 * bFade;
            ctx.beginPath(); ctx.arc(0, 0, arcR, rot + 0.2, rot + 1.8); ctx.stroke();
          }
        } else {
          bolts.forEach(bt => {
            const reach = 40 + prog * se.radius * 0.90;
            const x1 = Math.cos(bt.a + bt.j1) * reach * 0.45, y1 = Math.sin(bt.a + bt.j1) * reach * 0.30;
            const x2 = Math.cos(bt.a + bt.j2) * reach * 0.78, y2 = Math.sin(bt.a + bt.j2) * reach * 0.50;
            const x3 = Math.cos(bt.a) * reach, y3 = Math.sin(bt.a) * reach * 0.64;
            ctx.strokeStyle = se.cPrimary; ctx.lineWidth = 4.4 * bFade;
            ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.stroke();
            ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.6 * bFade;
            ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.stroke();
            ctx.drawImage(glowSprite, x3 - 15, y3 - 15, 30, 30);
          });
        }
      }

      // 5. Quả cầu tia sáng nhoè bay xoắn quanh tâm
      for (let k = 0; k < 6; k++) {
        const oa = prog * 4.5 + (k * Math.PI) / 3;
        const orad = 36 + prog * se.radius * 0.75;
        const ox = Math.cos(oa) * orad, oy = Math.sin(oa) * orad * 0.60 - prog * 34;
        const os = 16 * (1 - prog * 0.55);
        ctx.globalAlpha = alpha * 0.66;
        ctx.drawImage(k % 2 === 0 ? glowSprite : glowSec, ox - os, oy - os, os * 2, os * 2);
      }

      // Sóng xung kích viền ngoài bán trong suốt
      ctx.globalAlpha = Math.max(0, (1 - prog) * 0.68);
      ctx.strokeStyle = se.cPrimary; ctx.lineWidth = 4.5 * (1 - prog * 0.55);
      ctx.beginPath(); ctx.arc(0, 0, 28 + prog * se.radius, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      // 6. Biểu ngữ Tuyệt Kỹ viền vàng sang trọng
      ctx.globalAlpha = alpha;
      const by = -114 - prog * 32;
      ctx.font = 'bold 16px "Playfair Display", Georgia, serif';
      const tw = ctx.measureText(se.label).width + 32;
      ctx.fillStyle = se.side === 'ally' ? 'rgba(72, 10, 10, 0.94)' : 'rgba(34, 12, 62, 0.94)';
      ctx.strokeStyle = se.cPrimary; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.roundRect(-tw / 2, by - 17, tw, 28, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FEF08A'; ctx.textAlign = 'center'; ctx.fillText(se.label, 0, by + 2);
      ctx.restore();
    }

    function drawKvkMiniSoldier(ctx, sx, sy, f, sq, phase, isFlash) {
      const isAlly = sq.side === 'ally';
      const isReinf = Boolean(sq.isAllyReinf);
      const isMove = Boolean(sq.moving);
      const isFight = Boolean(sq.inCombat || (sq.attackAnim || 0) > 0.05);
      const u = sq.unitKey || 'infantry';

      // Đã sửa triệt để lỗi đóng băng animation (dùng sq.moving / sq.inCombat / sq.attackAnim thay vì sq.state!)
      const bob = isMove ? Math.abs(Math.sin(phase * 1.15)) * -2.6 : (isFight ? Math.sin(phase * 1.35) * 1.0 : Math.sin(phase * 0.45) * 0.45);
      const stride = isMove ? Math.sin(phase * 1.15) * 3.4 : (isFight ? Math.sin(phase * 1.2) * 1.2 : 0);
      const swing = isFight ? (Math.sin(phase * 1.85) * 0.72 + (sq.attackAnim || 0) * 0.42) : Math.sin(phase * 0.4) * 0.05;
      const flutter = Math.sin(phase * 1.1 + sx * 0.2) * 1.8;

      const armorMain = isFlash ? '#FFFFFF' : (isReinf ? '#0369A1' : (isAlly ? '#B91C1C' : '#312E81'));
      const armorDark = isFlash ? '#E2E8F0' : (isReinf ? '#0C4A6E' : (isAlly ? '#7F1D1D' : '#1E1B4B'));
      const trimCol = isAlly ? '#FACC15' : '#93C5FD';
      const plumeCol = isReinf ? '#38BDF8' : (isAlly ? '#EF4444' : '#A855F7');

      ctx.save();
      ctx.translate(sx, sy + bob);

      // Bóng mềm dưới chân
      ctx.fillStyle = 'rgba(0,0,0,0.32)';
      ctx.beginPath(); ctx.ellipse(0, u === 'cavalry' ? 8.2 : 7.0, u === 'cavalry' ? 9.8 : 6.4, u === 'cavalry' ? 3.5 : 2.6, 0, 0, Math.PI * 2); ctx.fill();

      if (u === 'cavalry') {
        // --- KỴ BINH: Chiến mã có 4 chân phi, đuôi bay, giáp ngựa thêu viền vàng ---
        const horseBody = isReinf ? '#E2E8F0' : (isAlly ? '#6B3410' : '#262024');
        const horseShade = isReinf ? '#94A3B8' : (isAlly ? '#451E08' : '#141014');
        // 4 chân ngựa phi nhịp nhàng
        ctx.strokeStyle = horseShade; ctx.lineWidth = 1.9; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-4.5, 3.2); ctx.lineTo(-5.2 - stride * 1.1, 7.8);
        ctx.moveTo(-2.2, 3.5); ctx.lineTo(-1.8 + stride * 0.9, 8.0);
        ctx.moveTo(3.2, 3.2); ctx.lineTo(4.2 + stride * 1.15, 7.8);
        ctx.moveTo(5.0, 3.0); ctx.lineTo(5.5 - stride * 0.85, 7.6);
        ctx.stroke();
        // Đuôi ngựa tung bay
        ctx.strokeStyle = isReinf ? '#64748B' : '#1C1917'; ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.moveTo(-f * 7.8, 1.0); ctx.quadraticCurveTo(-f * 11.5, 2.2 + flutter * 0.6, -f * 12.8, 5.2 + flutter); ctx.stroke();
        // Thân ngựa & giáp yếm ngựa (barding)
        ctx.fillStyle = horseBody;
        ctx.beginPath(); ctx.ellipse(0, 2.2, 8.6, 4.2, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = armorMain;
        ctx.beginPath(); ctx.roundRect(-5.2, -0.8, 10.4, 4.4, 1.5); ctx.fill();
        ctx.strokeStyle = trimCol; ctx.lineWidth = 0.85; ctx.stroke();
        // Cổ, bờm & đầu ngựa hướng tiến công
        ctx.fillStyle = horseBody;
        ctx.beginPath(); ctx.moveTo(f * 4.6, 1.6); ctx.lineTo(f * 8.6, -4.4 + bob * 0.25); ctx.lineTo(f * 12.0, -2.5 + bob * 0.25); ctx.lineTo(f * 7.4, 3.0); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = trimCol; ctx.lineWidth = 0.9;
        ctx.beginPath(); ctx.moveTo(f * 8.2, -3.4); ctx.lineTo(f * 11.2, -2.2); ctx.stroke();

        // Kỵ sĩ ngồi trên yên (khăn choàng, giáp lá, mũ chóp, trường thương tua đỏ)
        ctx.fillStyle = armorDark;
        ctx.beginPath(); ctx.moveTo(-f * 2.5, -5.5); ctx.lineTo(-f * 9.5, -1.8 + flutter * 0.7); ctx.lineTo(-f * 3.0, 0.2); ctx.closePath(); ctx.fill();
        ctx.fillStyle = armorMain;
        ctx.beginPath(); ctx.roundRect(-3.6, -7.2, 7.2, 7.0, 2); ctx.fill();
        ctx.strokeStyle = trimCol; ctx.lineWidth = 0.9; ctx.stroke();
        ctx.fillStyle = '#FDE68A'; ctx.beginPath(); ctx.arc(0, -9.8, 2.7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = armorDark; ctx.beginPath(); ctx.arc(0, -10.6, 3.1, Math.PI, 0); ctx.fill();
        ctx.fillStyle = trimCol; ctx.fillRect(-1.0, -14.8, 2.0, 2.8);
        ctx.strokeStyle = plumeCol; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(0, -14.5); ctx.quadraticCurveTo(-f * 3.5, -16.2 + flutter * 0.5, -f * 6.5, -13.5 + flutter); ctx.stroke();
        // Trường thương kỵ binh có tua đỏ
        ctx.save(); ctx.translate(f * 3.2, -3.8); ctx.rotate(swing * f * 0.65);
        ctx.strokeStyle = '#78350F'; ctx.lineWidth = 1.7;
        ctx.beginPath(); ctx.moveTo(-f * 5.0, 2.5); ctx.lineTo(f * 13.5, -4.8); ctx.stroke();
        ctx.fillStyle = '#F8FAFC';
        ctx.beginPath(); ctx.moveTo(f * 12.2, -4.2); ctx.lineTo(f * 16.5, -6.2); ctx.lineTo(f * 13.4, -2.6); ctx.closePath(); ctx.fill();
        ctx.fillStyle = plumeCol; ctx.beginPath(); ctx.arc(f * 12.2, -4.1, 1.6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } else {
        // --- BỘ BINH / THƯƠNG BINH / CUNG THỦ / CẤM VỆ QUÂN ---
        // Áo choàng cho Cấm Vệ Quân (royalGuard)
        if (u === 'royalGuard') {
          ctx.fillStyle = isAlly ? '#991B1B' : '#4C1D95';
          ctx.beginPath(); ctx.moveTo(-f * 2.5, -6.0); ctx.lineTo(-f * 9.5, 4.8 + flutter * 0.6); ctx.lineTo(-f * 1.2, 4.8); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 0.7; ctx.stroke();
        }
        // Đôi chân bọc xà cạp / ủng giáp
        ctx.strokeStyle = '#1E1B18'; ctx.lineWidth = 2.0; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-2.1, 1.8); ctx.lineTo(-2.4 + stride, 6.6);
        ctx.moveTo(2.1, 1.8); ctx.lineTo(2.4 - stride, 6.6);
        ctx.stroke();
        // Tà giáp dưới hông
        ctx.fillStyle = armorDark;
        ctx.beginPath(); ctx.moveTo(-4.4, -0.2); ctx.lineTo(4.4, -0.2); ctx.lineTo(5.0, 3.2); ctx.lineTo(-5.0, 3.2); ctx.closePath(); ctx.fill();

        // Thân giáp phân tầng theo binh chủng
        const bodyFill = isFlash ? '#FFFFFF' : (u === 'royalGuard' ? (isAlly ? '#D97706' : '#5B21B6') : armorMain);
        ctx.fillStyle = bodyFill;
        ctx.beginPath(); ctx.roundRect(-4.3, -6.4, 8.6, 7.6, 2.2); ctx.fill();
        ctx.strokeStyle = u === 'royalGuard' ? '#FEF08A' : trimCol; ctx.lineWidth = u === 'royalGuard' ? 1.2 : 0.9; ctx.stroke();
        // Hộ tâm kính sáng trước ngực & cầu vai
        ctx.fillStyle = u === 'royalGuard' ? '#FEF08A' : (isAlly ? '#FDE047' : '#CBD5E1');
        ctx.beginPath(); ctx.arc(f * 0.6, -2.8, 1.6, 0, Math.PI * 2); ctx.fill();
        if (u === 'infantry' || u === 'royalGuard' || u === 'spearmen') {
          ctx.fillStyle = u === 'royalGuard' ? '#FACC15' : armorDark;
          ctx.beginPath(); ctx.arc(-4.5, -5.2, 2.0, 0, Math.PI * 2); ctx.arc(4.5, -5.2, 2.0, 0, Math.PI * 2); ctx.fill();
        }

        // Ống tên đeo lưng cho Cung Thủ
        if (u === 'archers' || u === 'archer') {
          ctx.fillStyle = '#78350F';
          ctx.save(); ctx.translate(-f * 4.0, -4.2); ctx.rotate(-f * 0.35);
          ctx.fillRect(-1.4, -3.5, 2.8, 6.2);
          ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 0.8;
          ctx.beginPath(); ctx.moveTo(-0.8, -3.5); ctx.lineTo(-1.2, -5.6); ctx.moveTo(0.8, -3.5); ctx.lineTo(1.2, -5.6); ctx.stroke();
          ctx.restore();
        }

        // Khiên chiến (Bộ binh khiên lớn có đinh vàng, Thương binh khiên tay gọn)
        if (u === 'infantry') {
          ctx.fillStyle = isAlly ? '#7C2D12' : '#1E293B';
          ctx.beginPath(); ctx.ellipse(-f * 3.8, -1.6, 3.2, 4.4, 0, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 0.95; ctx.stroke();
          ctx.fillStyle = '#FEF08A'; ctx.beginPath(); ctx.arc(-f * 3.8, -1.6, 1.1, 0, Math.PI * 2); ctx.fill();
        } else if (u === 'spearmen') {
          ctx.fillStyle = isAlly ? '#92400E' : '#334155';
          ctx.beginPath(); ctx.arc(-f * 3.2, -1.8, 2.5, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = trimCol; ctx.lineWidth = 0.7; ctx.stroke();
        }

        // Đầu & Mũ giáp chi tiết theo từng binh chủng
        ctx.fillStyle = '#FDE68A'; ctx.beginPath(); ctx.arc(0, -8.8, 2.8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = u === 'royalGuard' ? '#B45309' : armorDark;
        ctx.beginPath(); ctx.arc(0, -9.6, 3.3, Math.PI, 0); ctx.fill();
        if (u === 'royalGuard') {
          // Mũ cánh phượng hoàng kim
          ctx.fillStyle = '#FACC15';
          ctx.beginPath(); ctx.moveTo(-3.4, -10.5); ctx.lineTo(-5.8, -13.8); ctx.lineTo(-1.8, -11.8); ctx.closePath(); ctx.fill();
          ctx.beginPath(); ctx.moveTo(3.4, -10.5); ctx.lineTo(5.8, -13.8); ctx.lineTo(1.8, -11.8); ctx.closePath(); ctx.fill();
          ctx.fillRect(-1.1, -15.4, 2.2, 3.6);
        } else if (u === 'spearmen') {
          // Mũ nón chóp sắt + tua bay
          ctx.fillStyle = '#CBD5E1';
          ctx.beginPath(); ctx.moveTo(-4.0, -9.6); ctx.lineTo(0, -13.2); ctx.lineTo(4.0, -9.6); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = plumeCol; ctx.lineWidth = 1.3;
          ctx.beginPath(); ctx.moveTo(0, -13.2); ctx.quadraticCurveTo(-f * 2.5, -14.8, -f * 5.2, -12.2 + flutter * 0.6); ctx.stroke();
        } else {
          ctx.fillStyle = trimCol; ctx.fillRect(-0.9, -14.0, 1.8, 2.8);
          ctx.strokeStyle = plumeCol; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(0, -13.8); ctx.lineTo(-f * 4.2, -12.4 + flutter * 0.5); ctx.stroke();
        }

        // Vũ khí tinh xảo + nhịp vung chiến đấu
        ctx.save();
        ctx.translate(f * 3.8, -2.6);
        ctx.rotate(swing * f);
        if (u === 'archers' || u === 'archer') {
          // Cung phản khúc + dây cung + mũi tên lấp lánh
          ctx.strokeStyle = '#92400E'; ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.arc(f * 1.4, 0, 5.6, -Math.PI * 0.46, Math.PI * 0.46, f < 0); ctx.stroke();
          ctx.strokeStyle = '#FEF3C7'; ctx.lineWidth = 0.7;
          ctx.beginPath(); ctx.moveTo(f * 1.6, -5.4); ctx.lineTo(f * (isFight ? -1.4 : 0.6), 0); ctx.lineTo(f * 1.6, 5.4); ctx.stroke();
          ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 1.1;
          ctx.beginPath(); ctx.moveTo(f * (isFight ? -1.4 : 0.6), 0); ctx.lineTo(f * 7.8, 0); ctx.stroke();
        } else if (u === 'spearmen' || u === 'royalGuard') {
          // Trường Kích / Phương Thiên Họa Kích có lưỡi trăng khuyết & tua đỏ
          ctx.strokeStyle = u === 'royalGuard' ? '#FACC15' : '#92400E'; ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.moveTo(-f * 3.5, 4.2); ctx.lineTo(f * 12.8, -7.8); ctx.stroke();
          ctx.fillStyle = u === 'royalGuard' ? '#FEF08A' : '#F8FAFC';
          ctx.beginPath(); ctx.moveTo(f * 11.4, -6.8); ctx.lineTo(f * 16.0, -10.2); ctx.lineTo(f * 13.2, -5.0); ctx.closePath(); ctx.fill();
          // Lưỡi bán nguyệt bên thân kích
          ctx.strokeStyle = u === 'royalGuard' ? '#FEF08A' : '#E2E8F0'; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.arc(f * 11.6, -6.2, 3.0, -0.4, 1.5); ctx.stroke();
          ctx.fillStyle = plumeCol; ctx.beginPath(); ctx.arc(f * 10.6, -5.8, 1.6, 0, Math.PI * 2); ctx.fill();
        } else {
          // Bảo đao lưỡi cong sáng ánh thép
          ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(0, 0.8);
          ctx.quadraticCurveTo(f * 6.5, -2.0, f * 10.8, -7.4);
          ctx.quadraticCurveTo(f * 7.8, -5.2, f * 0.6, -1.0);
          ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#FACC15'; ctx.fillRect(-1.2, -1.2, 2.4, 2.4);
        }
        ctx.restore();
      }
      ctx.restore();
    }

    const _kvkSoldierSpriteCache = {};
    const KVK_SOLDIER_SP_SIZE = 80;
    const KVK_SOLDIER_SP_CX = 40;
    const KVK_SOLDIER_SP_CY = 48;
    const KVK_SOLDIER_SCALE = 1.45;

    function getKvkSoldierSprite(unitKey, side, isReinf, facing, isFlash, animMode, frameIdx) {
      const f = facing >= 0 ? 1 : -1;
      const u = unitKey || 'infantry';
      const key = isFlash
        ? `fl|${u}|${f}`
        : `${u}|${side}|${isReinf ? 1 : 0}|${f}|${animMode}|${frameIdx}`;
      if (_kvkSoldierSpriteCache[key]) return _kvkSoldierSpriteCache[key];
      const c = document.createElement('canvas');
      c.width = KVK_SOLDIER_SP_SIZE;
      c.height = KVK_SOLDIER_SP_SIZE;
      const sctx = c.getContext('2d');
      sctx.save();
      sctx.translate(KVK_SOLDIER_SP_CX, KVK_SOLDIER_SP_CY);
      sctx.scale(KVK_SOLDIER_SCALE, KVK_SOLDIER_SCALE);
      const frameCount = animMode === 0 ? 2 : 4;
      const phase = (frameIdx / frameCount) * Math.PI * 2;
      const mockSq = {
        side, isAllyReinf: Boolean(isReinf), unitKey: u,
        moving: animMode === 1, inCombat: animMode === 2,
        attackAnim: animMode === 2 ? (frameIdx % 2 === 0 ? 0.72 : 0.25) : 0
      };
      drawKvkMiniSoldier(sctx, 0, 0, f, mockSq, phase, Boolean(isFlash));
      sctx.restore();
      _kvkSoldierSpriteCache[key] = c;
      return c;
    }

    const _kvkLegionBlockCache = {};
    const KVK_LEGION_W = 240;
    const KVK_LEGION_H = 216;
    const KVK_LEGION_CY = 112;
    function getKvkLegionBlockSprite(unitKey, side, isReinf, facing, isFlash, animMode, frameIdx, tier) {
      const f = facing >= 0 ? 1 : -1;
      const u = unitKey || 'infantry';
      const key = isFlash
        ? `lfl|${u}|${f}|${tier}`
        : `lb|${u}|${side}|${isReinf ? 1 : 0}|${f}|${animMode}|${frameIdx}|${tier}`;
      if (_kvkLegionBlockCache[key]) return _kvkLegionBlockCache[key];
      const c = document.createElement('canvas');
      c.width = KVK_LEGION_W;
      c.height = KVK_LEGION_H;
      const lctx = c.getContext('2d');
      const cx = f >= 0 ? 184 : (KVK_LEGION_W - 184);
      const slots = createKvkFormationSlots(u);
      const tierFrac = tier >= 3 ? 1.0 : (tier === 2 ? 0.72 : (tier === 1 ? 0.46 : 0.22));
      const visCount = Math.max(4, Math.min(slots.length, Math.ceil(slots.length * tierFrac)));
      const frameCnt = animMode === 0 ? 2 : 4;
      for (let i = 0; i < visCount; i++) {
        const sl = slots[i];
        const fIdx = isFlash ? 0 : Math.floor(((frameIdx + sl.p * 0.64) % frameCnt + frameCnt) % frameCnt);
        const sp = getKvkSoldierSprite(u, side, isReinf, f, isFlash, animMode, fIdx);
        lctx.drawImage(sp, cx + sl.dx * f - KVK_SOLDIER_SP_CX, KVK_LEGION_CY + sl.dy - KVK_SOLDIER_SP_CY);
      }
      _kvkLegionBlockCache[key] = c;
      return c;
    }

    function drawKvkRankBanner(ctx, bx, by, f, isAlly, isReinf, uCol, wave, tall = false) {
      const h = tall ? 46 : 36;
      const w = tall ? 28 : 22;
      const baseFill = isReinf ? '#0284C7' : (isAlly ? '#991B1B' : '#3B0764');
      ctx.save();
      ctx.translate(bx, by);
      // Bóng chân cột cờ
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.beginPath(); ctx.ellipse(0, 6, 5.5, 2.2, 0, 0, Math.PI * 2); ctx.fill();
      // Cán giáo cờ bằng gỗ bọc sắt + chóp vàng
      ctx.strokeStyle = '#5C3A1E'; ctx.lineWidth = tall ? 2.6 : 2.1;
      ctx.beginPath(); ctx.moveTo(0, 5); ctx.lineTo(0, -h); ctx.stroke();
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath(); ctx.moveTo(0, -h - 6); ctx.lineTo(-2.6, -h); ctx.lineTo(2.6, -h); ctx.closePath(); ctx.fill();
      // Lá cờ đuôi nheo bay phấp phới (màu phe + dải màu binh chủng sắc nét)
      ctx.fillStyle = baseFill;
      ctx.beginPath();
      ctx.moveTo(0, -h + 2);
      ctx.quadraticCurveTo(-f * w * 0.55, -h + 5 + wave * 0.45, -f * w, -h + 8 + wave);
      ctx.lineTo(-f * w * 0.74, -h + 13 + wave * 0.75);
      ctx.lineTo(-f * w, -h + 18 + wave);
      ctx.quadraticCurveTo(-f * w * 0.5, -h + 20 + wave * 0.4, 0, -h + 19);
      ctx.closePath(); ctx.fill();
      // Dải màu binh chủng giữa cờ
      ctx.fillStyle = uCol;
      ctx.beginPath();
      ctx.moveTo(0, -h + 7.5);
      ctx.quadraticCurveTo(-f * w * 0.52, -h + 9.5 + wave * 0.45, -f * w * 0.82, -h + 12.5 + wave * 0.8);
      ctx.quadraticCurveTo(-f * w * 0.48, -h + 14.5 + wave * 0.4, 0, -h + 14);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(0, -h + 2);
      ctx.quadraticCurveTo(-f * w * 0.55, -h + 5 + wave * 0.45, -f * w, -h + 8 + wave);
      ctx.stroke();
      ctx.restore();
    }

    function drawKvkCommander(ctx, gx, gy, f, sq, isFlash) {
      const isAlly = sq.side === 'ally';
      const isReinf = Boolean(sq.isAllyReinf);
      const now = performance.now() || 0;
      const isMove = Boolean(sq.moving);
      const isFight = Boolean(sq.inCombat || (sq.attackAnim || 0) > 0.05);
      const phase = sq.animPhase || (now * 0.006);
      const pulse = Math.sin(now * 0.008) * 1.8;
      const gallop = isMove ? Math.abs(Math.sin(phase * 1.15)) * -3.8 : Math.sin(now * 0.005) * 0.8;
      const legSwing = isMove ? Math.sin(phase * 1.15) * 5.2 : 0;
      const wave = Math.sin(now * 0.009 + gx * 0.1) * 3.2;
      const atkRot = isFight ? (Math.sin(phase * 1.85) * 0.58 + (sq.attackAnim || 0) * 0.65) : Math.sin(now * 0.004) * 0.06;

      ctx.save();
      ctx.translate(gx, gy + gallop);
      ctx.scale(1.36, 1.36);

      // 1. Hào quang Tướng Soái 2 vòng bán trong suốt (bừng sáng khi tung Tuyệt Kỹ)
      const auraColor = isReinf ? '#38BDF8' : (isAlly ? '#FACC15' : '#C084FC');
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = sq.skillFlash > 0 ? 0.72 : 0.34;
      const auraR = (sq.skillFlash > 0 ? 34 : 24) + pulse;
      ctx.drawImage(getKvkGlowSprite(auraColor), -auraR, 10 - auraR * 0.48, auraR * 2, auraR * 0.96);
      ctx.restore();
      ctx.strokeStyle = isReinf ? 'rgba(56, 189, 248, 0.82)' : (isAlly ? 'rgba(250, 204, 21, 0.84)' : 'rgba(192, 132, 252, 0.84)');
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.ellipse(0, 12, 21 + pulse, 9.2, 0, 0, Math.PI * 2); ctx.stroke();

      // Bóng chiến mã
      ctx.fillStyle = 'rgba(0,0,0,0.38)';
      ctx.beginPath(); ctx.ellipse(0, 12.5, 16.5, 5.8, 0, 0, Math.PI * 2); ctx.fill();

      // 2. Chiến mã hoàng gia (Bạch Mã cho Phe Ta, Hắc Long Mã cho Địch)
      const steedMain = isAlly ? (isReinf ? '#E0F2FE' : '#F8FAFC') : '#292033';
      const steedShade = isAlly ? '#CBD5E1' : '#120C1A';
      const capMain = isReinf ? '#0284C7' : (isAlly ? '#B91C1C' : '#5B21B6');
      const capGold = isAlly ? '#FACC15' : '#C4B5FD';

      // 4 chân chiến mã phi mạnh mẽ
      ctx.strokeStyle = steedShade; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-7.5, 5); ctx.lineTo(-9.0 - legSwing, 12.2);
      ctx.moveTo(-4.0, 5.5); ctx.lineTo(-3.2 + legSwing * 0.85, 12.6);
      ctx.moveTo(5.5, 5); ctx.lineTo(7.4 + legSwing, 12.2);
      ctx.moveTo(8.2, 4.6); ctx.lineTo(9.2 - legSwing * 0.85, 11.8);
      ctx.stroke();
      // Đuôi chiến mã tung bay
      ctx.strokeStyle = isAlly ? '#E2E8F0' : '#4C1D95'; ctx.lineWidth = 3.0;
      ctx.beginPath(); ctx.moveTo(-f * 12, 2); ctx.quadraticCurveTo(-f * 18, 4 + wave * 0.6, -f * 21, 9 + wave); ctx.stroke();
      // Thân chiến mã & Giáp long bào phủ yên
      ctx.fillStyle = steedMain;
      ctx.beginPath(); ctx.ellipse(0, 3.2, 13.5, 6.2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = capMain;
      ctx.beginPath(); ctx.roundRect(-8.5, -1.6, 17, 7.6, 2.5); ctx.fill();
      ctx.strokeStyle = capGold; ctx.lineWidth = 1.3; ctx.stroke();
      // Cổ, bờm & giáp đầu chiến mã
      ctx.fillStyle = steedMain;
      ctx.beginPath(); ctx.moveTo(f * 7.5, 2.5); ctx.lineTo(f * 13.2, -7.2); ctx.lineTo(f * 18.6, -4.4); ctx.lineTo(f * 11.8, 4.4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = capGold;
      ctx.beginPath(); ctx.moveTo(f * 12.2, -6.5); ctx.lineTo(f * 17.6, -4.5); ctx.lineTo(f * 14.5, -2.5); ctx.closePath(); ctx.fill();

      // 3. Soái Kỳ (Cờ Hiệu Đại Tướng) gắn màu binh chủng rõ rệt (Bộ Vàng, Kỵ Đỏ, Thương Xanh dương, Cung Xanh lá, Cấm Vệ Tím)
      const unitFlagCol = KVK_UNIT_FLAG_COLORS[sq.unitKey] || sq.unitColor || '#FACC15';
      ctx.strokeStyle = '#78350F'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-f * 9.5, 4); ctx.lineTo(-f * 9.5, -38); ctx.stroke();
      ctx.fillStyle = '#FACC15'; ctx.beginPath(); ctx.arc(-f * 9.5, -39.2, 2.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = isReinf ? '#0284C7' : (isAlly ? '#991B1B' : '#3B0764');
      ctx.beginPath();
      ctx.moveTo(-f * 9.5, -37.5);
      ctx.quadraticCurveTo(-f * 21, -34.5 + wave * 0.5, -f * 32, -30 + wave);
      ctx.quadraticCurveTo(-f * 21, -22 + wave * 0.4, -f * 9.5, -19);
      ctx.closePath(); ctx.fill();
      // Dải màu binh chủng nổi bật giữa lá Soái Kỳ & viền cờ
      ctx.fillStyle = unitFlagCol;
      ctx.beginPath();
      ctx.moveTo(-f * 9.5, -31.5);
      ctx.quadraticCurveTo(-f * 20, -29.5 + wave * 0.5, -f * 29.5, -28.5 + wave);
      ctx.quadraticCurveTo(-f * 20, -25 + wave * 0.4, -f * 9.5, -24);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = unitFlagCol; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-f * 9.5, -37.5);
      ctx.quadraticCurveTo(-f * 21, -34.5 + wave * 0.5, -f * 32, -30 + wave);
      ctx.quadraticCurveTo(-f * 21, -22 + wave * 0.4, -f * 9.5, -19);
      ctx.closePath(); ctx.stroke();
      ctx.fillStyle = '#FFFDF5'; ctx.beginPath(); ctx.arc(-f * 16.5, -28 + wave * 0.35, 2.6, 0, Math.PI * 2); ctx.fill();

      // 4. Chiến bào / Áo choàng lụa đôi tung bay
      ctx.fillStyle = isAlly ? '#991B1B' : '#3B0764';
      ctx.beginPath();
      ctx.moveTo(-f * 3, -11);
      ctx.quadraticCurveTo(-f * 15, -3 + wave * 0.5, -f * 19, 6 + wave * 0.8);
      ctx.lineTo(-f * 2, 5);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = capGold; ctx.lineWidth = 0.9; ctx.stroke();

      // 5. Minh Quang Giáp hoàng kim của Chủ Tướng + Cầu vai Đầu Rồng
      ctx.fillStyle = isFlash ? '#FFFFFF' : (isAlly ? '#B45309' : '#334155');
      ctx.beginPath(); ctx.roundRect(-7.2, -13.5, 14.4, 14.5, 3.2); ctx.fill();
      ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 1.5; ctx.stroke();
      // Hộ tâm kính & đai lưng ngọc
      ctx.fillStyle = '#FEF08A'; ctx.beginPath(); ctx.arc(f * 1.0, -7.5, 2.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = capMain; ctx.fillRect(-7.0, -2.5, 14.0, 2.6);
      // Cầu vai rồng nổi bật
      ctx.fillStyle = isAlly ? '#FACC15' : '#94A3B8';
      ctx.beginPath(); ctx.arc(-8.2, -11.2, 4.4, 0, Math.PI * 2); ctx.arc(8.2, -11.2, 4.4, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#78350F'; ctx.lineWidth = 0.9; ctx.stroke();

      // 6. Đầu, Kim Khôi (Mũ Tướng) & Song Linh Tử (2 lông trĩ dài mềm mại)
      ctx.fillStyle = '#FDE68A'; ctx.beginPath(); ctx.arc(0, -18.8, 5.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = isAlly ? '#7F1D1D' : '#0F172A';
      ctx.beginPath(); ctx.arc(0, -20.4, 5.8, Math.PI, 0); ctx.fill();
      ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.fillStyle = '#FACC15';
      ctx.beginPath(); ctx.moveTo(-3.2, -25.2); ctx.lineTo(0, -32.2); ctx.lineTo(3.2, -25.2); ctx.closePath(); ctx.fill();
      // Song Linh Tử uốn lượn theo gió
      ctx.strokeStyle = isAlly ? '#EF4444' : '#C084FC'; ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0, -30.5); ctx.quadraticCurveTo(-f * 9, -37 + wave * 0.5, -f * 18, -30 + wave);
      ctx.moveTo(0, -30.5); ctx.quadraticCurveTo(-f * 6, -40 - wave * 0.4, -f * 15, -36 + wave * 0.7);
      ctx.stroke();

      // 7. Thần Binh Tướng Soái (Đại Đao / Họa Kích / Cung Hoàng Kim) có ánh quang khi ra chiêu
      ctx.save();
      ctx.translate(f * 5.8, -6.5);
      ctx.rotate(atkRot * f);
      if (sq.unitKey === 'archers') {
        ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(f * 2.5, 0, 9.5, -Math.PI * 0.48, Math.PI * 0.48, f < 0); ctx.stroke();
        ctx.strokeStyle = '#FEF9C3'; ctx.lineWidth = 1.0;
        ctx.beginPath(); ctx.moveTo(f * 2.8, -9.2); ctx.lineTo(f * -1.2, 0); ctx.lineTo(f * 2.8, 9.2); ctx.stroke();
      } else {
        ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.moveTo(-f * 4.5, 7.5); ctx.lineTo(f * 19.5, -18.5); ctx.stroke();
        // Lưỡi Thanh Long Đao / Họa Kích sáng loáng
        ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(f * 15.2, -14.0);
        ctx.quadraticCurveTo(f * 25.5, -24.5, f * 26.8, -16.5);
        ctx.quadraticCurveTo(f * 22.5, -11.0, f * 17.8, -11.5);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = isAlly ? '#EF4444' : '#A855F7';
        ctx.beginPath(); ctx.arc(f * 15.6, -14.2, 2.6, 0, Math.PI * 2); ctx.fill();
      }
      if (sq.skillFlash > 0 || (sq.attackAnim || 0) > 0.45) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.82;
        ctx.drawImage(getKvkGlowSprite(auraColor), f * 19 - 14, -18 - 14, 28, 28);
      }
      ctx.restore();
      ctx.restore();
    }

    function drawKvkSquad(ctx, sq, isSelected) {
      const isAlly = sq.side === 'ally', f = sq.facing >= 0 ? 1 : -1, isFlash = sq.hitFlash > 0, hpPct = Math.max(0, sq.hp / Math.max(1, sq.maxHp));
      const uCol = KVK_UNIT_FLAG_COLORS[sq.unitKey] || sq.unitColor || '#FACC15';
      const now = performance.now();
      const wave = Math.sin(now * 0.0085 + sq.x * 0.025 + sq.y * 0.015) * 3.8;
      const bodyCx = -f * 46;
      const animMode = (sq.inCombat || (sq.attackAnim || 0) > 0.05) ? 2 : (sq.moving ? 1 : 0);
      const frameCnt = animMode === 0 ? 2 : 4;
      const frameIdx = Math.floor((((sq.animPhase || (now * 0.003)) * 0.64) % frameCnt + frameCnt) % frameCnt);
      const tier = hpPct > 0.75 ? 3 : (hpPct > 0.5 ? 2 : (hpPct > 0.25 ? 1 : 0));

      ctx.save(); ctx.translate(sq.x, sq.y);

      // Bóng nền đại quân đoàn + vòng viền phân biệt binh chủng rõ rệt (Bộ vàng, Kỵ đỏ, Thương xanh dương, Cung xanh lá, Cấm Vệ tím)
      ctx.fillStyle = 'rgba(8, 20, 10, 0.22)';
      ctx.beginPath(); ctx.ellipse(bodyCx, 10, 96, 56, 0, 0, Math.PI * 2); ctx.fill();
      ctx.save();
      ctx.globalAlpha = isSelected ? 0.46 : 0.28;
      ctx.strokeStyle = uCol; ctx.lineWidth = isSelected ? 3.4 : 2.5;
      ctx.beginPath(); ctx.ellipse(bodyCx, 8, 92, 52, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      if (isSelected) {
        const pulse = 0.72 + Math.sin(now * 0.008) * 0.28;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.42 * pulse;
        ctx.drawImage(getKvkGlowSprite('#FACC15'), bodyCx - 118, -62, 236, 136);
        ctx.restore();
        ctx.fillStyle = `rgba(254, 240, 138, ${0.16 * pulse})`;
        ctx.beginPath(); ctx.ellipse(bodyCx, 6, 108, 64, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 4.0; ctx.setLineDash([14, 7]); ctx.lineDashOffset = -(now * 0.068);
        ctx.beginPath(); ctx.ellipse(bodyCx, 6, 108, 64, 0, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      }

      // Cờ hiệu cánh Bắc phấp phới trong đội hình
      if (hpPct > 0.25) drawKvkRankBanner(ctx, -f * 40, -56, f, isAlly, sq.isAllyReinf, uCol, wave, false);

      // Vẽ trọn khối 36 Kỵ binh / 56 chiến binh bằng 1 lệnh drawImage duy nhất (nhanh gấp 50 lần!) + Chủ Tướng cưỡi chiến mã dẫn đầu
      const blockSp = getKvkLegionBlockSprite(sq.unitKey, sq.side, sq.isAllyReinf, f, isFlash, animMode, frameIdx, tier);
      const blockCx = f >= 0 ? 184 : (KVK_LEGION_W - 184);
      ctx.drawImage(blockSp, -blockCx, -KVK_LEGION_CY);
      if (hpPct > 0.5) drawKvkRankBanner(ctx, -f * 112, -8, f, isAlly, sq.isAllyReinf, uCol, wave * 1.15, true);
      drawKvkCommander(ctx, f * 34, 0, f, sq, isFlash);
      if (hpPct > 0.1) drawKvkRankBanner(ctx, -f * 40, 56, f, isAlly, sq.isAllyReinf, uCol, -wave * 0.9, false);

      // Thanh máu & Bảng tên gắn dải màu binh chủng đặt gọn phía trên đầu đại quân đoàn
      const tagCx = -f * 26;
      const bw = 104, bh = 9;
      ctx.fillStyle = 'rgba(18,8,8,0.92)'; ctx.fillRect(tagCx - bw / 2, -84, bw, bh);
      ctx.fillStyle = sq.isAllyReinf ? '#38BDF8' : (isAlly ? '#22C55E' : '#EF4444');
      ctx.fillRect(tagCx - bw / 2 + 1, -83, (bw - 2) * hpPct, bh - 2);
      ctx.strokeStyle = isSelected ? '#FEF08A' : uCol; ctx.lineWidth = isSelected ? 1.6 : 1.25; ctx.strokeRect(tagCx - bw / 2, -84, bw, bh);

      ctx.font = 'bold 12.5px "Be Vietnam Pro", sans-serif'; ctx.textAlign = 'center';
      if (sq._cachedSoldiers !== sq.soldiers) {
        sq._cachedSoldiers = sq.soldiers;
        sq._tagText = `${sq.unitIcon} ${sq.generalName} • ${sq.soldiers.toLocaleString('vi-VN')}`;
        sq._tagW = ctx.measureText(sq._tagText).width + 24;
      }
      const tagX = tagCx - sq._tagW / 2;
      ctx.fillStyle = isAlly ? 'rgba(46,10,10,0.92)' : 'rgba(30,12,48,0.93)';
      ctx.beginPath(); ctx.roundRect(tagX, -106, sq._tagW, 20, 5); ctx.fill();
      // Vạch màu binh chủng bên trái biển tên
      ctx.fillStyle = uCol;
      ctx.beginPath(); ctx.roundRect(tagX + 1, -105, 5.5, 18, [3.5, 0, 0, 3.5]); ctx.fill();
      ctx.strokeStyle = isSelected ? '#FEF08A' : uCol; ctx.lineWidth = isSelected ? 2.1 : 1.3;
      ctx.beginPath(); ctx.roundRect(tagX, -106, sq._tagW, 20, 5); ctx.stroke();
      ctx.fillStyle = sq.isAllyReinf ? '#BAE6FD' : (isAlly ? '#FEF08A' : '#FECACA');
      ctx.fillText(sq._tagText, tagCx + 2.5, -91.5);
      if (isAlly && sq.skillCd <= 0) {
        ctx.fillStyle = '#FACC15'; ctx.beginPath(); ctx.arc(tagX + sq._tagW - 6, -102, 3.8, 0, Math.PI * 2); ctx.fill();
      }

      // Mũi tên vàng nhấp nhô định vị đạo quân đang chọn giữa đám đông!
      if (isSelected) {
        const bob = Math.sin(now * 0.01) * 6;
        const ay = -116 + bob;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.72;
        ctx.drawImage(getKvkGlowSprite('#FACC15'), tagCx - 24, ay - 28, 48, 48);
        ctx.restore();
        ctx.fillStyle = '#FEF08A'; ctx.strokeStyle = '#7A1212'; ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(tagCx, ay);
        ctx.lineTo(tagCx - 13, ay - 17);
        ctx.lineTo(tagCx - 5, ay - 17);
        ctx.lineTo(tagCx - 5, ay - 28);
        ctx.lineTo(tagCx + 5, ay - 28);
        ctx.lineTo(tagCx + 5, ay - 17);
        ctx.lineTo(tagCx + 13, ay - 17);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    function renderKvkMinimap(b, vw, vh) {
      const mini = document.getElementById('kvk-minimap');
      if (!mini || !b) return;
      const z = b.camera.zoom || 0.48;
      const fitZ = getKvkFitZoom(Math.max(240, vw), Math.max(180, vh));
      const isOverview = z <= fitZ * 1.15;
      // Tự ẩn Minimap khi ở chế độ Toàn cảnh; tự đổi nhãn nút giữa Toàn cảnh <-> Mặt trận
      const resetBtn = document.getElementById('kvk-cam-reset');
      if (resetBtn) {
        const nextLbl = isOverview ? '🎯 Mặt trận' : '🔍 Toàn cảnh';
        if (resetBtn.textContent !== nextLbl) resetBtn.textContent = nextLbl;
      }
      if (isOverview) {
        if (mini.style.display !== 'none') mini.style.display = 'none';
        return;
      }
      if (mini.style.display === 'none') mini.style.display = 'block';

      const mctx = mini.getContext('2d');
      const mw = mini.width, mh = mini.height;
      const sx = mw / KVK_MAP_W, sy = mh / KVK_MAP_H;
      if (!b.minimapBg && b.bgCanvas) {
        const mc = document.createElement('canvas'); mc.width = mw; mc.height = mh;
        mc.getContext('2d').drawImage(b.bgCanvas, 0, 0, mw, mh);
        b.minimapBg = mc;
      }
      if (b.minimapBg) mctx.drawImage(b.minimapBg, 0, 0);
      else { mctx.fillStyle = '#254222'; mctx.fillRect(0, 0, mw, mh); }

      // Thành trì 2 bên trên bản đồ thu nhỏ
      mctx.fillStyle = '#22C55E'; mctx.strokeStyle = '#FEF08A'; mctx.lineWidth = 1;
      mctx.fillRect(b.myCastle.x * sx - 3.5, b.myCastle.y * sy - 6.5, 7, 13);
      mctx.strokeRect(b.myCastle.x * sx - 3.5, b.myCastle.y * sy - 6.5, 7, 13);
      mctx.fillStyle = '#EF4444';
      mctx.fillRect(b.enemyCastle.x * sx - 3.5, b.enemyCastle.y * sy - 6.5, 7, 13);
      mctx.strokeRect(b.enemyCastle.x * sx - 3.5, b.enemyCastle.y * sy - 6.5, 7, 13);

      // Trạng thái 3 Đồn Trấn Cầu trên minimap
      if (Array.isArray(b.bridgesState)) {
        const { bridges } = getKvkObstacles();
        b.bridgesState.forEach((bs, idx) => {
          const br = bridges[idx];
          if (!br) return;
          mctx.fillStyle = bs.contested ? '#F59E0B' : (bs.owner === 'ally' ? '#22C55E' : (bs.owner === 'enemy' ? '#C084FC' : '#FACC15'));
          mctx.strokeStyle = '#0F172A'; mctx.lineWidth = 1;
          mctx.beginPath(); mctx.arc(br.x * sx, br.y * sy, 3.6, 0, Math.PI * 2); mctx.fill(); mctx.stroke();
        });
      }

      // Chấm đạo quân trực tiếp (tô vàng sáng đạo/nhóm đang chọn!)
      b.squads.forEach(sq => {
        if (!sq.alive) return;
        const sel = sq.id === b.selectedSquadId || (sq.side === 'ally' && b.selectedUnitGroup && sq.unitKey === b.selectedUnitGroup);
        mctx.fillStyle = sel ? '#FEF08A' : (sq.isAllyReinf ? '#38BDF8' : (sq.side === 'ally' ? '#4ADE80' : '#F87171'));
        mctx.beginPath(); mctx.arc(sq.x * sx, sq.y * sy, sel ? 3.2 : 2.1, 0, Math.PI * 2); mctx.fill();
      });
      // Hiệu ứng Tuyệt Kỹ đang nổ trên radar
      b.skillEffects.forEach(se => {
        mctx.strokeStyle = se.cPrimary; mctx.lineWidth = 1.4;
        mctx.beginPath(); mctx.arc(se.x * sx, se.y * sy, 5.2, 0, Math.PI * 2); mctx.stroke();
      });

      // Khung tầm nhìn camera hiện tại
      const vx = Math.max(0, (-b.camera.x / z) * sx);
      const vy = Math.max(0, (-b.camera.y / z) * sy);
      const vrw = Math.min(mw, (vw / z) * sx);
      const vrh = Math.min(mh, (vh / z) * sy);
      mctx.strokeStyle = '#FEF08A'; mctx.lineWidth = 1.4;
      mctx.strokeRect(vx + 0.5, vy + 0.5, Math.max(8, vrw - 1), Math.max(6, vrh - 1));
    }

    function renderKvkCanvas() {
      const canvas = document.getElementById('kvk-canvas'), b = kvkBattle; if (!canvas || !b) return;
      const rect = canvas.getBoundingClientRect(), dpr = Math.min(perfSettings.ultraSmooth ? 1.35 : 2.0, window.devicePixelRatio || 1);
      const wPx = Math.max(300, Math.round(rect.width * dpr)), hPx = Math.max(200, Math.round(rect.height * dpr));
      if (canvas.width !== wPx || canvas.height !== hPx) { canvas.width = wPx; canvas.height = hPx; }

      // Lướt camera mượt tới tướng/nhóm vừa chọn
      if (b.camera && b.camera.targetX != null && b.camera.targetY != null) {
        const kCam = 0.18;
        if (b.camera.targetZoom != null) b.camera.zoom += (b.camera.targetZoom - b.camera.zoom) * kCam;
        b.camera.x += (b.camera.targetX - b.camera.x) * kCam;
        b.camera.y += (b.camera.targetY - b.camera.y) * kCam;
        clampKvkCamera(rect.width, rect.height);
        if (Math.hypot(b.camera.targetX - b.camera.x, b.camera.targetY - b.camera.y) < 1.8 && (b.camera.targetZoom == null || Math.abs(b.camera.targetZoom - b.camera.zoom) < 0.004)) {
          cancelKvkCameraAutoPan();
        }
      }

      const ctx = canvas.getContext('2d'); ctx.save(); ctx.scale(dpr, dpr);
      ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'medium';
      ctx.fillStyle = '#254222'; ctx.fillRect(0, 0, rect.width, rect.height);

      const shake = (b.camera && b.camera.shake > 0.2) ? b.camera.shake : 0;
      const shx = shake ? (Math.random() - 0.5) * shake : 0;
      const shy = shake ? (Math.random() - 0.5) * shake : 0;
      const z = b.camera.zoom || 0.48;
      ctx.translate(b.camera.x + shx, b.camera.y + shy);
      ctx.scale(z, z);

      if (!b.bgCanvas) b.bgCanvas = buildKvkStaticBgCanvas(b);
      ctx.drawImage(b.bgCanvas, 0, 0);

      // Sóng sông gợn nhẹ đa lớp & ánh lửa đuốc trên 3 Đại Cầu
      const now = performance.now();
      const tAnim = now * 0.0024;
      ctx.strokeStyle = 'rgba(224, 247, 255, 0.40)'; ctx.lineWidth = 2.4;
      for (let ry = 40; ry < KVK_MAP_H - 40; ry += 50) {
        const rx = getKvkRiverCenterX(ry) + Math.sin(tAnim + ry * 0.036) * 8;
        ctx.beginPath(); ctx.moveTo(rx - 30, ry); ctx.quadraticCurveTo(rx, ry - 5, rx + 30, ry); ctx.stroke();
        ctx.strokeStyle = 'rgba(186, 230, 253, 0.26)';
        ctx.beginPath(); ctx.moveTo(rx - 44, ry + 18); ctx.quadraticCurveTo(rx - 22, ry + 14.5, rx - 4, ry + 18); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(rx + 18, ry + 22); ctx.quadraticCurveTo(rx + 38, ry + 19, rx + 56, ry + 22); ctx.stroke();
        ctx.strokeStyle = 'rgba(224, 247, 255, 0.40)';
      }
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const brGlow = getKvkGlowSprite('#F97316');
      const { bridges } = getKvkObstacles();
      bridges.forEach((br, bi) => {
        const fl = 24 + Math.sin(now * 0.009 + bi * 1.7) * 4;
        ctx.globalAlpha = 0.52;
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => {
          const bx = br.x + sx * (br.w * 0.48), by = br.y + sy * (br.h * 0.48);
          ctx.drawImage(brGlow, bx - fl, by - fl, fl * 2, fl * 2);
        });
      });
      ctx.restore();

      if (!b.myCastleSprite) b.myCastleSprite = buildKvkCastleSprite(true, b.myCastle.lv || 1, b.myCastle.towerLv || 1);
      if (!b.enemyCastleSprite) b.enemyCastleSprite = buildKvkCastleSprite(false, b.enemyCastle.lv || 1, b.enemyCastle.towerLv || 1);
      drawKvkCastle(ctx, b.myCastle, true, b.myName, b.myCastleSprite);
      drawKvkCastle(ctx, b.enemyCastle, false, b.oppName, b.enemyCastleSprite);

      // Vẽ 3 Đồn Trấn Cầu Chiến Thuật có cờ chiếm đóng & thanh tiến độ
      drawKvkBridgeOutposts(ctx, b);

      // Đường kéo lệnh trực quan (hỗ trợ cả 1 đạo lẫn kéo theo nhóm binh chủng)
      let dragCounterInfo = null;
      if (b.dragging) {
        const leadSq = b.squads.find(s => s.id === b.dragging.squadId && s.alive);
        const dragUnits = b.dragging.isGroup
          ? b.squads.filter(s => s.side === 'ally' && s.alive && s.unitKey === b.dragging.unitKey)
          : (leadSq ? [leadSq] : []);
        if (dragUnits.length && leadSq) {
          const foe = b.dragging.hoverEnemyId ? b.squads.find(s => s.id === b.dragging.hoverEnemyId && s.alive) : null;
          let lineCol = b.dragging.hoverCastle ? '#FB923C' : '#FEF08A';
          if (foe) {
            const mult = getKvkUnitCounterMult(leadSq.unitKey, foe.unitKey);
            const pctDiff = Math.round((mult - 1) * 100);
            if (mult > 1.02) {
              lineCol = '#4ADE80';
              dragCounterInfo = { x: foe.x, y: foe.y, bg: 'rgba(20, 83, 45, 0.96)', border: '#86EFAC', fg: '#ECFDF5', ring: '#4ADE80', text: `▲ Khắc (+${pctDiff}%)` };
            } else if (mult < 0.98) {
              lineCol = '#F87171';
              dragCounterInfo = { x: foe.x, y: foe.y, bg: 'rgba(153, 27, 27, 0.96)', border: '#FCA5A5', fg: '#FEF2F2', ring: '#EF4444', text: `▼ Bị khắc (${pctDiff}%)` };
            } else {
              lineCol = '#FACC15';
              dragCounterInfo = { x: foe.x, y: foe.y, bg: 'rgba(120, 53, 15, 0.95)', border: '#FDE68A', fg: '#FEF9C3', ring: '#FACC15', text: '⚔️ Ngang tài' };
            }
          }
          ctx.save();
          ctx.setLineDash([16, 10]); ctx.lineDashOffset = -(now * 0.06);
          ctx.strokeStyle = lineCol; ctx.lineWidth = dragUnits.length > 1 ? 4.2 : 5.5;
          dragUnits.forEach(du => {
            ctx.beginPath(); ctx.moveTo(du.x, du.y); ctx.lineTo(b.dragging.cx, b.dragging.cy); ctx.stroke();
          });
          ctx.setLineDash([]);
          ctx.fillStyle = dragCounterInfo ? `${dragCounterInfo.ring}44` : (b.dragging.hoverCastle ? 'rgba(239, 68, 68, 0.35)' : 'rgba(250, 204, 21, 0.28)');
          ctx.beginPath(); ctx.arc(b.dragging.cx, b.dragging.cy, (foe || b.dragging.hoverCastle) ? 40 : 24, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = lineCol; ctx.lineWidth = 3.2; ctx.stroke();
          ctx.restore();
        }
      }

      // Đạo quân sắp xếp theo chiều sâu Y + Frustum Culling cắt gọn ngoài khung nhìn -> vẽ 2.500+ lính vẫn mượt 60 FPS!
      const padW = 280;
      const minWx = (-b.camera.x) / z - padW;
      const maxWx = (rect.width - b.camera.x) / z + padW;
      const minWy = (-b.camera.y) / z - padW;
      const maxWy = (rect.height - b.camera.y) / z + padW;
      b.squads
        .filter(s => s.alive && s.x >= minWx && s.x <= maxWx && s.y >= minWy && s.y <= maxWy)
        .sort((a, c) => a.y - c.y)
        .forEach(sq => {
          const isSel = sq.id === b.selectedSquadId || (sq.side === 'ally' && Boolean(b.selectedUnitGroup) && sq.unitKey === b.selectedUnitGroup);
          drawKvkSquad(ctx, sq, isSel);
        });

      // Ký hiệu khắc chế ▲ Khắc (+35%) / ▼ Bị khắc (-22%) vẽ nổi trên đầu mục tiêu địch khi kéo thả!
      if (dragCounterInfo) {
        ctx.save();
        ctx.strokeStyle = dragCounterInfo.ring; ctx.lineWidth = 4.2;
        ctx.beginPath(); ctx.ellipse(dragCounterInfo.x, dragCounterInfo.y + 6, 92, 54, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.font = 'bold 16.5px "Be Vietnam Pro", sans-serif'; ctx.textAlign = 'center';
        const tw = ctx.measureText(dragCounterInfo.text).width + 28;
        const px = dragCounterInfo.x - tw / 2, py = dragCounterInfo.y - 136;
        ctx.fillStyle = dragCounterInfo.bg;
        ctx.strokeStyle = dragCounterInfo.border; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.roundRect(px, py, tw, 31, 9); ctx.fill(); ctx.stroke();
        ctx.fillStyle = dragCounterInfo.fg;
        ctx.fillText(dragCounterInfo.text, dragCounterInfo.x, py + 21);
        ctx.restore();
      }

      // Bụi đất mờ (normal blend)
      b.particles.forEach(p => {
        if (p.kind === 'spark') return;
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life / Math.max(0.01, p.maxLife))) * 0.55;
        ctx.fillStyle = p.color || p.c || 'rgba(226, 206, 168, 0.44)';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      });

      // Tuyệt Kỹ Đại Chiêu (tự quản lý additive pass bên trong)
      b.skillEffects.forEach(se => drawKvkGrandSkillEffect(ctx, se));

      // Lớp hiệu ứng chiến đấu phát sáng & bán trong suốt (Additive pass: Sóng xung kích, Mưa tên lửa, Đao khí, Tia lửa nhoè)
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // Sóng xung kích bán trong suốt đa lớp
      b.effects.forEach(ef => {
        const fade = Math.max(0, Math.min(1, ef.life / Math.max(0.18, ef.maxLife || 0.45)));
        if (ef.fill) {
          ctx.globalAlpha = fade * 0.24;
          ctx.fillStyle = ef.color;
          ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = fade * 0.85;
        ctx.strokeStyle = ef.color; ctx.lineWidth = 4.5 * fade + 1.5;
        ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r, 0, Math.PI * 2); ctx.stroke();
        ctx.globalAlpha = fade * 0.55;
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r * 0.88, 0, Math.PI * 2); ctx.stroke();
      });

      // Tên bay & Hỏa tiễn có đuôi ánh sáng nhoè
      b.arrows.forEach(ar => {
        const p = 1 - ar.life / Math.max(0.01, ar.maxLife);
        const pTail = Math.max(0, p - 0.16);
        const ax = ar.x + (ar.tx - ar.x) * p, ay = ar.y + (ar.ty - ar.y) * p - Math.sin(p * Math.PI) * 86;
        const bx = ar.x + (ar.tx - ar.x) * pTail, by = ar.y + (ar.ty - ar.y) * pTail - Math.sin(pTail * Math.PI) * 86;
        ctx.globalAlpha = ar.fire ? 0.52 : 0.38;
        ctx.strokeStyle = ar.fire ? '#F97316' : (ar.color || '#FEF08A');
        ctx.lineWidth = ar.fire ? 8.5 : 5.2; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
        ctx.globalAlpha = 0.96;
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = ar.fire ? 2.6 : 1.9;
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
        if (ar.fire) {
          ctx.globalAlpha = 0.85;
          ctx.drawImage(getKvkGlowSprite('#F97316'), ax - 11, ay - 11, 22, 22);
        }
      });

      // Đao khí / Thương ảnh bán trong suốt 3 lớp (ngoài nhoè + thân màu + lõi trắng sắc)
      b.slashes.forEach(sl => {
        const prog = 1 - (sl.life / Math.max(0.01, sl.maxLife));
        const fade = Math.max(0, 1 - prog);
        const rad = sl.radius * (0.72 + prog * 0.52);
        const a0 = sl.dir >= 0 ? -1.18 : Math.PI - 1.18;
        const a1 = sl.dir >= 0 ? 1.18 : Math.PI + 1.18;
        ctx.save(); ctx.translate(sl.x, sl.y); ctx.rotate(sl.angle || 0);
        ctx.lineCap = 'round';
        ctx.globalAlpha = fade * 0.36;
        ctx.strokeStyle = sl.glowColor || sl.color || '#FACC15'; ctx.lineWidth = sl.big ? 22 : 14;
        ctx.beginPath(); ctx.arc(0, 0, rad, a0, a1); ctx.stroke();
        ctx.globalAlpha = fade * 0.88;
        ctx.strokeStyle = sl.color || '#FEF08A'; ctx.lineWidth = sl.big ? 9.5 : 6.0;
        ctx.beginPath(); ctx.arc(0, 0, rad, a0 + 0.06, a1 - 0.06); ctx.stroke();
        ctx.globalAlpha = fade;
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = sl.big ? 3.4 : 2.2;
        ctx.beginPath(); ctx.arc(0, 0, rad, a0 + 0.16, a1 - 0.16); ctx.stroke();
        ctx.restore();
      });

      // Tia lửa nhoè phát sáng (Blurred Glowing Sparks + vệt sáng chuyển động)
      b.particles.forEach(p => {
        if (p.kind !== 'spark') return;
        const fade = Math.max(0, Math.min(1, p.life / Math.max(0.01, p.maxLife)));
        const halo = (p.halo || p.r * 3.4) * (0.65 + fade * 0.55);
        ctx.globalAlpha = fade * 0.82;
        ctx.drawImage(getKvkGlowSprite(p.haloColor || p.color || '#F97316'), p.x - halo, p.y - halo, halo * 2, halo * 2);
        if (typeof p.prevX === 'number') {
          ctx.globalAlpha = fade * 0.92;
          ctx.strokeStyle = p.color || '#FEF08A';
          ctx.lineWidth = Math.max(1.4, p.r * 0.95); ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(p.prevX, p.prevY); ctx.lineTo(p.x, p.y); ctx.stroke();
        }
        ctx.globalAlpha = fade;
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(1.1, p.r * 0.52), 0, Math.PI * 2); ctx.fill();
      });

      // Tàn lửa bay trong không khí (embers)
      if (Array.isArray(b.ambients)) {
        const emberGlow = getKvkGlowSprite('#FB923C');
        b.ambients.forEach(a => {
          if (a.kind !== 'ember') return;
          ctx.globalAlpha = 0.42 + Math.sin(a.phase * 2) * 0.25;
          const es = a.size * 3.4;
          ctx.drawImage(emberGlow, a.x - es, a.y - es, es * 2, es * 2);
        });
      }
      ctx.restore();

      // Cánh hoa đào / mai rơi nhẹ khắp chiến trường
      if (Array.isArray(b.ambients)) {
        b.ambients.forEach(a => {
          if (a.kind === 'ember') return;
          ctx.save(); ctx.translate(a.x, a.y); ctx.rotate(a.phase);
          ctx.globalAlpha = 0.72;
          ctx.fillStyle = a.color;
          ctx.beginPath(); ctx.ellipse(0, 0, a.size * 1.35, a.size * 0.65, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        });
      }

      // Chỉ số sát thương nổi bật
      ctx.globalAlpha = 1; ctx.font = 'bold 17px "Be Vietnam Pro", sans-serif'; ctx.textAlign = 'center';
      b.floatTexts.forEach(ft => {
        ctx.globalAlpha = Math.max(0, Math.min(1, ft.life));
        ctx.fillStyle = '#180808'; ctx.fillText(ft.text, ft.x + 1.6, ft.y + 1.6);
        ctx.fillStyle = ft.color || '#FEF08A'; ctx.fillText(ft.text, ft.x, ft.y);
      });
      ctx.restore();

      // Cập nhật bản đồ chiến thuật thu nhỏ góc phải
      renderKvkMinimap(b, rect.width, rect.height);
    }

    function kvkBattleLoop(nowTs) {
      if (!kvkBattle || kvkBattle.ended) return;
      const elapsedMs = nowTs - kvkLastFrameTs;
      const minStepMs = getTargetFrameIntervalMs() * 0.92;
      if (elapsedMs >= minStepMs) {
        const dt = Math.min(0.05, Math.max(0.001, elapsedMs / 1000));
        kvkLastFrameTs = nowTs;
        updateKvkSimulation(dt);
        renderKvkCanvas();
      }
      if (kvkBattle && !kvkBattle.ended) kvkRafId = requestAnimationFrame(kvkBattleLoop);
    }
    function cleanupKvkBattleOverlay() { if (kvkRafId) { cancelAnimationFrame(kvkRafId); kvkRafId = null; } if (activeKvkReinfRef) { try { activeKvkReinfRef.off(); } catch (e) {} activeKvkReinfRef = null; } if (activeKvkBattleRef) { try { activeKvkBattleRef.off(); } catch (e) {} activeKvkBattleRef = null; } if (activeKvkStateRef) { try { activeKvkStateRef.off(); } catch (e) {} activeKvkStateRef = null; } const ov = document.getElementById('kvk-battle-overlay'); if (ov) { ov.classList.remove('open'); ov.innerHTML = ''; } }

    function finishKvkBattle(outcome, syncedReport = null) {
      if (!kvkBattle || kvkBattle.ended) return;
      const b = kvkBattle; b.ended = true;
      if (b.id && kvkSeenResultIds) kvkSeenResultIds.add(b.id);
      cleanupKvkBattleOverlay(); kvkBattle = null;
      const k = ensureKvkState();
      const myOwnerKey = (cloudAccount && cloudAccount.userKey) || 'local_player';
      const myOwnSquads = b.squads.filter(s => s.side === 'ally' && !s.isAllyReinf && s.ownerKey !== 'remote_opp');
      const lostByUnit = { infantry: 0, cavalry: 0, spearmen: 0, archers: 0, royalGuard: 0 };
      let lostSoldiers = 0;
      myOwnSquads.forEach(sq => { const lost = Math.max(0, sq.maxSoldiers - sq.soldiers); if (lost > 0) { lostByUnit[sq.unitKey] = (lostByUnit[sq.unitKey] || 0) + lost; lostSoldiers += lost; k.troops[sq.unitKey] = Math.max(0, (k.troops[sq.unitKey] || 0) - lost); } });
      const woundedByUnit = {}; let woundedTotal = 0;
      if (lostSoldiers > 0) {
        const ratio = outcome === 'retreat' ? 0.65 : (outcome === 'win' ? 0.60 : 0.45);
        KVK_UNIT_TYPES.forEach(u => { const w = Math.floor((lostByUnit[u.key] || 0) * ratio); if (w > 0) { woundedByUnit[u.key] = w; woundedTotal += w; } });
        if (woundedTotal > 0) k.woundedPool.unshift({ id: uid('w'), ownerKey: myOwnerKey, year: (state && state.year) || 1, oppName: b.oppName, troops: woundedByUnit, createdAt: Date.now(), expiresAt: Date.now() + 24 * 60 * 60 * 1000 });
      }
      const _enemyKills = b.squads.filter(s => s.side === 'enemy').reduce((acc, sq) => acc + Math.max(0, (sq.maxSoldiers || 0) - (sq.soldiers || 0)), 0);
      const _meritGain = (outcome === 'win' ? 100 : (outcome === 'retreat' ? 10 : 30)) + Math.floor(_enemyKills / 100);
      k.meritPoints = (k.meritPoints || 0) + _meritGain;
      k.totalKills = (k.totalKills || 0) + _enemyKills;
      if (typeof recordKvkMerit === 'function') recordKvkMerit(_meritGain, outcome === 'win' ? 1 : 0, _enemyKills);
      persistKvkBackup(k);
      if (outcome === 'retreat') { addPlayerXpAndRankOnKvk(false, true); saveGame(); syncMyProfileToCloud(false); renderAll(); showToast(`🏳️ Rút quân! ${woundedTotal.toLocaleString('vi-VN')} thương binh chờ cứu chữa.`, true); return; }
      if (outcome === 'win') {
        k.wins = (k.wins || 0) + 1;
        const isDefenderWin = !b.isHost;
        const rep = isDefenderWin
          ? { lootGold: 0, isJackpot: false, lootBlocked: false, becameVassal: false, lootNote: (syncedReport && syncedReport.reason) || 'Thủ thành xuất sắc — bảo vệ trọn vẹn ngân khố & chủ quyền!' }
          : (syncedReport || computeKvkVictoryReport(b, k));
        const lootGold = Math.max(0, Math.floor(Number(rep.lootGold) || 0));
        if (lootGold > 0) {
          state.treasury += lootGold;
        } else if (!isDefenderWin && rep.lootBlocked) {
          state.treasury += 35; // Tiền thưởng khích lệ từ triều đình khi không phá được Mật Khố địch
        }
        state.military = clamp((state.military || 70) + 4); state.prestige = clamp((state.prestige || 70) + 8);
        const freedIndependence = Boolean(k.vassalOf && (b.isRevolt || k.vassalOf.key === b.opp.userKey));
        const formerOverlordName = k.vassalOf ? k.vassalOf.name : b.oppName;
        if (freedIndependence) {
          k.freedFromKey = (k.vassalOf && k.vassalOf.key) || b.opp.userKey || '';
          k.lastIndependenceAt = Date.now();
          k.vassalOf = null;
          state.prestige = clamp((state.prestige || 70) + 10);
        }
        if (!isDefenderWin && !freedIndependence && rep.becameVassal && !k.vassals.some(v => v.key === b.opp.userKey)) {
          k.vassals.unshift({ key: b.opp.userKey, name: b.oppName, eraLabel: b.opp.eraLabel || '', sinceYear: state.year || 1, sinceTs: Date.now(), lastTributeYear: 0 });
        }
        if (freedIndependence) {
          k.history.unshift(`Năm ${state.year}: 🗽 Khởi nghĩa đại thắng ${formerOverlordName}! Chính thức giành lại Độc Lập Tự Chủ!`);
          addLog(`🗽 Khởi nghĩa đại thắng ${formerOverlordName}! Hoàng triều chính thức giành lại độc lập tự chủ!`);
        } else if (isDefenderWin) {
          k.defenseLogs.unshift(`Năm ${state.year}: 🛡️ Thủ thành thành công trước ${b.oppName}!`);
          k.history.unshift(`Năm ${state.year}: 🛡️ Thủ thành đại thắng trước ${b.oppName}!`);
        } else {
          k.history.unshift(`Năm ${state.year}: Đại thắng ${b.oppName}${lootGold > 0 ? `, cướp +${lootGold}💰` : ' (chặn cướp/hết lượt)'}${rep.becameVassal ? ' • Thu phục Chư Hầu' : ''}!`);
        }
        addPlayerXpAndRankOnKvk(true, false);
        if (b.isHost && !b.opp.isNpc && cloudDb && cloudAccount) {
          cloudDb.ref(`kvk_results/${b.opp.userKey}/${b.id}`).set({
            battleId: b.id, winnerSide: 'ally', winnerKey: cloudAccount.userKey, winnerName: b.myName,
            winnerEra: isVN() ? getVnDynastyName() : getTqDynastyName(),
            lootGold, isJackpot: Boolean(rep.isJackpot), lootBlocked: Boolean(rep.lootBlocked),
            becameVassal: Boolean(!freedIndependence && rep.becameVassal),
            isRevoltWin: freedIndependence,
            freedVassalKey: freedIndependence ? cloudAccount.userKey : '',
            reason: freedIndependence ? `${b.myName} khởi nghĩa thành công giành độc lập!` : (rep.reason || ''),
            ts: Date.now()
          }).catch(() => {});
        }
        persistKvkBackup(k); saveGame(); syncMyProfileToCloud(true); renderAll();
        openModal(
          freedIndependence ? '🗽 Khởi Nghĩa Thành Công — Độc Lập Tự Chủ!' : (isDefenderWin ? '🛡️ Thủ Thành Đại Thắng!' : '🏆 Đại Thắng Công Thành!'),
          `<div class="space-y-3 text-center"><div class="ceremony-banner"><div class="font-royal text-xl font-extrabold">${freedIndependence ? `Đánh Bại ${escapeCloudHtml(formerOverlordName)} — Giành Độc Lập!` : (isDefenderWin ? `Đẩy Lui ${escapeCloudHtml(b.oppName)}!` : `${escapeCloudHtml(b.oppName)} Thất Thủ!`)}</div></div><div class="ceremony-scroll text-xs text-left space-y-1">${freedIndependence ? '<div class="font-extrabold text-emerald-800">🗽 Chính thức thoát khỏi thân phận Chư Hầu, khôi phục chủ quyền hoàn toàn (+10 Uy vọng)!</div>' : ''}<div>💰 ${escapeCloudHtml(rep.lootNote || (lootGold > 0 ? `+${lootGold.toLocaleString('vi-VN')} lượng` : '0 lượng'))}${!isDefenderWin && rep.lootBlocked ? ' <em>(+35💰 thưởng khích lệ)</em>' : ''}</div>${!isDefenderWin && !freedIndependence ? `<div>👑 Chư Hầu: <strong>${rep.becameVassal ? 'Đã khuất phục làm Chư Hầu!' : 'Địch thủ thành kiên cường — chưa xưng thần!'}</strong></div>` : ''}<div>🩺 Thương binh quân ta (hạn 24 giờ): <strong>${woundedTotal.toLocaleString('vi-VN')}</strong></div><div>📈 +140 LV EXP • +85 Điểm bậc</div></div><div class="grid grid-cols-2 gap-2"><button id="kvk-win-hospital" type="button" class="btn-gold py-2.5 rounded-xl text-xs">🏥 Quân Y</button><button id="kvk-win-close" type="button" class="btn-primary py-2.5 rounded-xl text-xs">👑 Hồi Triều</button></div></div>`,
          'kvk_result'
        );
        document.getElementById('kvk-win-hospital')?.addEventListener('click', () => { closeModal('kvk_result'); openKvkHubModal('hospital'); });
        document.getElementById('kvk-win-close')?.addEventListener('click', () => closeModal('kvk_result'));
        return;
      }
      applyKvkDefeatVassalAndPlunder(b.opp.userKey, b.oppName, b.opp.eraLabel || '', lostSoldiers, woundedTotal, syncedReport, b.isHost);
    }

    function addPlayerXpAndRankOnKvk(won, isRetreat = false) {
      try { ensurePlayerProfile(); if (won) { addPlayerXp(140, 'KvK', true); addPlayerRankPoints(85, true, true); } else if (isRetreat) { addPlayerXp(35, 'KvK', true); addPlayerRankPoints(15, true, true); } else { addPlayerXp(60, 'KvK', true); addPlayerRankPoints(25, true, true); } } catch (e) {}
    }

    function applyKvkDefeatVassalAndPlunder(winnerKey, winnerName, winnerEra, lostSoldiers = 0, woundedTotal = 0, syncedReport = null, wasAttacker = false) {
      if (!state) return;
      const k = ensureKvkState(); k.losses = (k.losses || 0) + 1;
      const vp = getKvkVaultProtection(k.vaultLv || 1);
      const beforeTreasury = Math.max(0, Math.floor(Number(state.treasury) || 0));
      const maxLossAllowed = Math.max(0, beforeTreasury - vp.floorGold);
      let plundered = 0;
      let becameVassal = false;

      if (wasAttacker) {
        // Bên đi công thành bị địch thủ thành đánh bại -> không mất ngân khố cướp & không bị làm Chư Hầu!
        plundered = 0;
        becameVassal = false;
      } else if (syncedReport && typeof syncedReport.lootGold === 'number') {
        plundered = Math.min(maxLossAllowed, Math.max(0, Math.floor(syncedReport.lootGold)));
        becameVassal = Boolean(syncedReport.becameVassal);
      } else {
        plundered = Math.min(maxLossAllowed, Math.floor(maxLossAllowed * (0.5 / 3) * (1 - vp.lootReduction)));
        becameVassal = Math.random() < Math.max(0.08, 0.44 - ((k.wallLv || 1) + (k.vaultLv || 1)) * 0.022);
      }

      if (syncedReport && (syncedReport.isRevoltWin || syncedReport.freedVassalKey)) {
        const fk = syncedReport.freedVassalKey || winnerKey;
        if (Array.isArray(k.vassals)) {
          k.vassals = k.vassals.filter(v => v.key !== fk);
        }
        k.defenseLogs.unshift(`Năm ${state.year}: ⚡ Chư hầu ${winnerName} đã khởi nghĩa thành công và tuyên bố độc lập!`);
      }
      if (becameVassal) {
        k.vassalOf = { key: winnerKey, name: winnerName, eraLabel: winnerEra, sinceYear: state.year || 1, sinceTs: Date.now() };
      }
      state.treasury = Math.max(0, beforeTreasury - plundered);
      state.prestige = clamp((state.prestige || 70) - 6);
      state.military = clamp((state.military || 70) - 3);
      // Tự động cấp Khiên Miễn Chiến 30 phút cho bên vừa bị thất thủ để không bị đánh cướp liên tục!
      if (!wasAttacker) {
        k.peaceShieldUntil = Math.max(k.peaceShieldUntil || 0, Date.now() + 30 * 60 * 1000);
        k.defenseLogs.unshift(`Năm ${state.year}: Thất thủ trước ${winnerName} (mất ${plundered}💰${becameVassal ? ', tạm xưng Chư Hầu' : ', giữ vững chủ quyền'}) • Nhận Khiên 30p.`);
      }
      k.history.unshift(`Năm ${state.year}: ${wasAttacker ? `Công thành ${winnerName} bất thành` : `Thất thủ trước ${winnerName}, mất ${plundered}💰`}.`);
      addPlayerXpAndRankOnKvk(false, false); persistKvkBackup(k); saveGame(); syncMyProfileToCloud(true); renderAll();
      openKvkDefeatRescueModal(winnerName, plundered, lostSoldiers, woundedTotal, becameVassal, wasAttacker, syncedReport && syncedReport.reason);
    }

    function openKvkDefeatRescueModal(winnerName, plundered, lostSoldiers, woundedTotal = 0, becameVassal = false, wasAttacker = false, reason = '') {
      ensurePlayerProfile();
      const personalBal = Math.max(0, Math.floor(Number(playerProfile.personalTreasury) || 0));
      openModal(
        wasAttacker ? '🛡️ Công Thành Bất Thành' : '💔 Thất Thủ Cửa Cung',
        `<div class="space-y-3 text-center"><div class="ceremony-scroll text-xs text-left space-y-1">${reason ? `<div class="font-bold text-[#8B1E1E]">📜 ${escapeCloudHtml(reason)}</div>` : ''}<div>💰 ${plundered > 0 ? `Mất -${plundered.toLocaleString('vi-VN')} lượng (Mật Khố đã bảo vệ phần còn lại)` : '0 lượng bị cướp (Mật Khố & Thủ Thành bảo vệ thành công!)'}</div>${!wasAttacker ? `<div>👑 Địa vị: <strong>${becameVassal ? `Bị buộc làm Chư Hầu của ${escapeCloudHtml(winnerName)}` : '✨ Giữ vững độc lập, không bị làm Chư Hầu!'}</strong></div><div>🔰 Đã tự động kích hoạt <strong>Khiên Miễn Chiến 30 phút</strong>!</div>` : ''}<div>🪖 Tổn thất: ${lostSoldiers.toLocaleString('vi-VN')} • 🩺 Thương binh: <strong>${woundedTotal.toLocaleString('vi-VN')}</strong></div><div>📈 +60 LV EXP • +25 Điểm bậc</div></div><div class="flex justify-between items-center text-xs bg-[#FFF8EB] p-2.5 rounded-xl border border-[#C9A24B]"><span>🪪 Quỹ Riêng: <strong>${personalBal.toLocaleString('vi-VN')}💰</strong></span><button id="kvk-defeat-hospital" type="button" class="btn-gold px-3 py-1.5 rounded-lg text-[11px]">🏥 Quân Y</button></div><button id="kvk-defeat-close" type="button" class="btn-primary w-full py-2.5 rounded-xl text-xs">Xác nhận</button></div>`,
        'kvk_defeat'
      );
      document.getElementById('kvk-defeat-hospital')?.addEventListener('click', () => { closeModal('kvk_defeat'); openKvkHubModal('hospital'); });
      document.getElementById('kvk-defeat-close')?.addEventListener('click', () => { closeModal('kvk_defeat'); checkImperialTreasuryCrisis(`Thất thủ trước ${winnerName}`); });
    }

    function sendKvkLiveChallenge(opp) {
      if (!cloudDb || !cloudAccount || !opp || opp.isNpc) return;
      const battleId = `kvklive_${Date.now()}_${Math.floor(Math.random() * 9999)}`;
      cloudDb.ref(`kvk_invites/${opp.userKey}/${battleId}`).set({
        battleId, type: 'live_challenge', fromKey: cloudAccount.userKey, fromName: getMyDisplayName(),
        fromEra: isVN() ? getVnDynastyName() : getTqDynastyName(), fromTroops: getKvkTotalTroops(), ts: Date.now()
      }).catch(() => {});
      showToast(`📨 Đã gửi chiến thư tới ${opp.displayName}!`, true);
      startKvkBattleSession(opp, { mode: 'live', battleId, isHost: true, skipAlert: true });
    }

    function showKvkSosAlertBanner(sos) {
      const box = document.getElementById('dm-notif-container'); if (!box || !sos) return;
      const card = document.createElement('div'); card.className = 'kvk-sos-banner space-y-2';
      card.innerHTML = `<div class="flex items-start justify-between gap-2"><div class="text-xs font-extrabold text-[#FEF08A]">📯 Cầu Cứu Viện Binh!</div><button type="button" class="text-[#FFEBA8] font-bold text-sm leading-none kvk-sos-dismiss">×</button></div><div class="text-[11px] leading-snug"><strong>${escapeCloudHtml(sos.fromName || 'Bằng hữu')}</strong> đang thủ Cửa Cung trước <strong>${escapeCloudHtml(sos.oppName || 'Địch quốc')}</strong> (Thành còn ${sos.castlePct ?? 50}%)!</div><div class="grid grid-cols-2 gap-1.5"><button type="button" class="btn-gold py-1.5 rounded-lg text-[10.5px] kvk-sos-help">🛡️ Gửi Quân Viện Trợ</button><button type="button" class="btn-soft py-1.5 rounded-lg text-[10.5px] kvk-sos-dismiss">Để họ tự thủ</button></div>`;
      box.appendChild(card);
      const dismiss = () => { if (cloudDb && cloudAccount) cloudDb.ref(`kvk_sos/${cloudAccount.userKey}/${sos.battleId}`).remove().catch(() => {}); if (card.parentNode === box) box.removeChild(card); };
      card.querySelectorAll('.kvk-sos-dismiss').forEach(b => b.addEventListener('click', dismiss));
      card.querySelector('.kvk-sos-help').addEventListener('click', () => {
        if (cloudDb && cloudAccount) {
          const sendSoldiers = Math.max(800, Math.min(4000, Math.round(getKvkTotalTroops() * 0.35)));
          cloudDb.ref(`kvk_battles/${sos.battleId}/reinforcements`).push({ fromKey: cloudAccount.userKey, fromName: getMyDisplayName(), soldiers: sendSoldiers, targetSide: sos.targetSide || 'ally', ts: Date.now() }).catch(() => {});
          showToast(`🛡️ Đã gửi ${sendSoldiers.toLocaleString('vi-VN')} quân viện trợ cho ${sos.fromName}!`, true);
        }
        dismiss();
      });
      setTimeout(() => { if (card.parentNode === box) box.removeChild(card); }, 25000);
    }

    function showKvkChallengeInviteBanner(inv) {
      const box = document.getElementById('dm-notif-container'); if (!box || !inv) return;
      const isUnderAttack = inv.type === 'under_attack';
      const card = document.createElement('div'); card.className = 'kvk-sos-banner space-y-2';
      card.innerHTML = `<div class="flex items-start justify-between gap-2"><div class="text-xs font-extrabold text-[#FEF08A]">${isUnderAttack ? '🚨 Địch Đang Kéo Quân Đánh Thành!' : '⚔️ Chiến Thư KvK 1v1!'}</div><button type="button" class="text-[#FFEBA8] font-bold text-sm leading-none kvk-inv-no">×</button></div><div class="text-[11px] leading-snug"><strong>${escapeCloudHtml(inv.fromName || 'Người chơi')}</strong> (${escapeCloudHtml(inv.fromEra || '')}) đang kéo <strong>${(inv.fromTroops || 2000).toLocaleString('vi-VN')} quân</strong> đánh Cửa Cung của bạn!</div><div class="grid grid-cols-2 gap-1.5"><button type="button" class="btn-gold py-1.5 rounded-lg text-[10.5px] kvk-inv-yes">🛡️ Vào Thủ &amp; Đánh Trả</button><button type="button" class="btn-soft py-1.5 rounded-lg text-[10.5px] kvk-inv-no">Để quân tự thủ</button></div>`;
      box.appendChild(card);
      const clean = () => { if (cloudDb && cloudAccount) cloudDb.ref(`kvk_invites/${cloudAccount.userKey}/${inv.battleId}`).remove().catch(() => {}); if (card.parentNode === box) box.removeChild(card); };
      card.querySelectorAll('.kvk-inv-no').forEach(b => b.addEventListener('click', clean));
      card.querySelector('.kvk-inv-yes').addEventListener('click', async () => { clean(); await fetchCloudProfile(inv.fromKey, true); const opp = buildOpponentKvkProfile(inv.fromKey); if (opp) startKvkBattleSession(opp, { mode: 'live', battleId: inv.battleId, isHost: false }); });
      setTimeout(() => { if (card.parentNode === box) box.removeChild(card); }, 35000);
    }

    function bindKvkCloudListeners() {
      if (myKvkInvitesRef) { try { myKvkInvitesRef.off(); } catch (e) {} myKvkInvitesRef = null; }
      if (myKvkSosRef) { try { myKvkSosRef.off(); } catch (e) {} myKvkSosRef = null; }
      if (myKvkResultRef) { try { myKvkResultRef.off(); } catch (e) {} myKvkResultRef = null; }
      if (!cloudDb || !cloudAccount) return;
      const nowMs = Date.now();
      myKvkSosRef = cloudDb.ref('kvk_sos/' + cloudAccount.userKey);
      myKvkSosRef.on('child_added', s => { const v = s.val(); if (!v || !v.battleId || kvkSeenSosIds.has(v.battleId)) return; kvkSeenSosIds.add(v.battleId); if (nowMs - (Number(v.ts) || 0) > 120000) { cloudDb.ref(`kvk_sos/${cloudAccount.userKey}/${v.battleId}`).remove().catch(() => {}); return; } showKvkSosAlertBanner(v); });
      myKvkInvitesRef = cloudDb.ref('kvk_invites/' + cloudAccount.userKey);
      myKvkInvitesRef.on('child_added', s => { const v = s.val(); if (!v || !v.battleId || kvkSeenInviteIds.has(v.battleId)) return; kvkSeenInviteIds.add(v.battleId); if (nowMs - (Number(v.ts) || 0) > 120000) { cloudDb.ref(`kvk_invites/${cloudAccount.userKey}/${v.battleId}`).remove().catch(() => {}); return; } showKvkChallengeInviteBanner(v); });
      myKvkResultRef = cloudDb.ref('kvk_results/' + cloudAccount.userKey);
      myKvkResultRef.on('child_added', s => {
        const v = s.val();
        if (!v || !v.battleId || kvkSeenResultIds.has(v.battleId)) return;
        kvkSeenResultIds.add(v.battleId);
        cloudDb.ref(`kvk_results/${cloudAccount.userKey}/${v.battleId}`).remove().catch(() => {});
        // Bảo đảm 100% Guest tự thoát khỏi trận nếu đang ở đúng trận đó!
        if (kvkBattle && !kvkBattle.ended && kvkBattle.id === v.battleId) {
          finishKvkBattle(v.winnerSide === 'enemy' ? 'win' : 'lose', v);
        } else if (!isKvkBattleOpen() && state) {
          if (v.winnerSide === 'enemy') {
            const k = ensureKvkState();
            k.wins = (k.wins || 0) + 1;
            const note = v.reason || 'Thủ thành thành công trước đợt công kích!';
            k.defenseLogs.unshift(`Năm ${state.year}: 🛡️ ${note}`);
            k.history.unshift(`Năm ${state.year}: 🛡️ Thủ thành đại thắng (${note}).`);
            addPlayerXpAndRankOnKvk(true, false);
            persistKvkBackup(k); saveGame(); syncMyProfileToCloud(true); renderAll();
            showToast(`🛡️ Thủ thành đại thắng! ${note}`, true);
          } else {
            applyKvkDefeatVassalAndPlunder(v.winnerKey, v.winnerName || 'Địch Quốc', v.winnerEra || '', 0, 0, v, false);
          }
        }
      });
    }

// ============================================================================
// HỆ THỐNG MỞ RỘNG: ĐIỂN CHẾ & QUY TẮC HẬU CUNG (HTGP_EXT v3.2 — ĐỒNG BỘ 10 TRIỀU ĐẠI)
// Đồng bộ hoàn toàn giao diện cung đình, bản đồ Hành Cung rộng, hỗ trợ Auto từng mục.
// ============================================================================
(function () {
  'use strict';

  const B = () => window.HTGP_BRIDGE || {};

  const BANNERS_UPPER = ['Tương Hoàng Kỳ', 'Chính Hoàng Kỳ', 'Chính Bạch Kỳ'];
  const BANNERS_LOWER = ['Chính Hồng Kỳ', 'Tương Bạch Kỳ', 'Tương Hồng Kỳ', 'Chính Lam Kỳ', 'Tương Lam Kỳ'];
  const BANNERS_BAOYI = ['Bao Y Chính Hoàng Kỳ', 'Bao Y Tương Hoàng Kỳ', 'Bao Y Chính Bạch Kỳ'];

  const CLANS_UPPER = ['Nhất Phẩm Thế Gia', 'Quốc Công Thế Tộc', 'Hoàng Thân Quốc Thích'];
  const CLANS_LOWER = ['Danh Môn Vọng Tộc', 'Quan Gia Thế Phiệt', 'Thế Gia Bản Xứ'];
  const CLANS_LOW   = ['Thứ Tộc Xuất Thân', 'Nội Đình Cung Tịch'];

  const DEFAULT_SUMMER_SPOTS = [
    { id: 'chengde_main', x: 310, y: 270, icon: '🏯', name: 'Chính Cung Hành Cung', sub: 'Chính Điện Ngự Giá',   bonus: 'Uy vọng & Sủng ái' },
    { id: 'yanyu_lou',    x: 610, y: 235, icon: '🌸', name: 'Thủy Tạ Hồ Sen',       sub: 'Du thuyền thưởng hoa', bonus: 'Sủng ái & Hòa khí' },
    { id: 'jinshan',      x: 895, y: 280, icon: '⛰️', name: 'Thượng Đỉnh Non Cao',  sub: 'Ngắm mây thưởng trà',  bonus: 'Thánh tâm & Phúc khí' },
    { id: 'mulan_camp',   x: 455, y: 505, icon: '🏹', name: 'Bãi Săn Hoàng Gia',    sub: 'Thu điền duyệt võ',    bonus: 'Quân sự & Kỵ xạ' },
    { id: 'hot_spring',   x: 825, y: 515, icon: '♨️', name: 'Suối Khoáng Hành Cung',sub: 'Dưỡng nhan tĩnh tâm',  bonus: 'Sức khỏe & Nhan sắc' }
  ];

  function getLore() {
    const b = B();
    const l = (b.getDynastyLore && b.getDynastyLore()) || null;
    if (l) return l;
    return {
      vn: false, key: 'qing', palaceName: 'Dưỡng Tâm Điện', empressPalace: 'Khôn Ninh Cung',
      capitalShort: 'KINH ĐÔ', officeName: 'Kính Sự Phòng', officeShort: 'Kính Sự Phòng',
      bannerTab: '🚩 Đài Kỳ', bannerTitle: 'BÁT KỲ CỜ HIỆU • ĐÀI KỲ THƯỢNG TAM KỲ',
      bannerElevateLabel: 'Hạ Chỉ Đài Kỳ', upperBannerLabel: 'Thượng Tam Kỳ',
      summerTab: '🏕️ Thừa Đức', summerTitle: 'BẢN ĐỒ TỴ THỬ SƠN TRANG & BÃI SĂN MỘC LAN',
      summerSpots: DEFAULT_SUMMER_SPOTS, weddingTitle: 'Đại Hôn Khôn Ninh Cung', weddingGate: 'Đại Thanh Môn'
    };
  }
  function isQingDyn(lore) {
    const l = lore || getLore();
    return !l.vn && l.key === 'qing';
  }
  function getSummerSpots(lore) {
    const l = lore || getLore();
    return (Array.isArray(l.summerSpots) && l.summerSpots.length === 5) ? l.summerSpots : DEFAULT_SUMMER_SPOTS;
  }

  let extMapState = { s: 0.62, x: 0, y: 0 };
  let extMapCtrl = null;
  let extSelectedSpotId = 'chengde_main';
  let extSelectedTripIds = [];

  function ensureExtState() {
    const b = B();
    const st = b.getState ? b.getState() : null;
    if (!st) return null;
    const lore = getLore();
    const qing = isQingDyn(lore);
    if (!st.qingExt || typeof st.qingExt !== 'object') {
      st.qingExt = {
        maids: [],
        lastSummerYear: 0,
        lastSilkRiteYear: 0,
        kunningWeddingDoneByReign: {},
        dualDowagerHarmony: 65,
        logs: []
      };
    }
    const ext = st.qingExt;
    if (!Array.isArray(ext.maids)) ext.maids = [];
    if (!ext.kunningWeddingDoneByReign || typeof ext.kunningWeddingDoneByReign !== 'object') ext.kunningWeddingDoneByReign = {};
    if (!Array.isArray(ext.logs)) ext.logs = [];
    if (typeof ext.dualDowagerHarmony !== 'number') ext.dualDowagerHarmony = 65;

    const upPool = qing ? BANNERS_UPPER : CLANS_UPPER;
    const loPool = qing ? BANNERS_LOWER : CLANS_LOWER;
    const byPool = qing ? BANNERS_BAOYI : CLANS_LOW;

    const consorts = b.getConsorts ? b.getConsorts(true) : [];
    consorts.forEach((c) => {
      if (!c.bannerTier) {
        const pw = c.power || 60;
        c.bannerTier = pw >= 82 ? 'upper' : (pw >= 62 ? 'lower' : 'baoyi');
      }
      const isQingBanner = BANNERS_UPPER.includes(c.bannerName) || BANNERS_LOWER.includes(c.bannerName) || BANNERS_BAOYI.includes(c.bannerName);
      if (!c.bannerName || (!qing && isQingBanner)) {
        if (c.bannerTier === 'upper') c.bannerName = b.rand(upPool);
        else if (c.bannerTier === 'lower') c.bannerName = b.rand(loPool);
        else c.bannerName = b.rand(byPool);
      }
    });

    if (ext.maids.length < 4) {
      const need = 5 - ext.maids.length;
      for (let i = 0; i < need; i++) ext.maids.push(createPalaceMaid());
    }
    return ext;
  }

  function createPalaceMaid() {
    const b = B();
    const lore = getLore();
    const qing = isQingDyn(lore);
    const names = (b.getFemaleNames && b.getFemaleNames()) || ['Xuân Đào', 'Thu Thủy', 'Thanh Mai', 'Bích Ngọc', 'Hương Lan'];
    const given = b.rand ? b.rand(names) : 'Thanh Mai';
    const clan = lore.vn ? b.rand(['Nguyễn Thị', 'Trần Thị', 'Lê Thị', 'Phạm Thị', 'Vũ Thị']) : b.rand(['Ngụy Thị', 'Lý Thị', 'Trần Thị', 'Lưu Thị', 'Vương Thị', 'Tô Thị']);
    const traits = (b.getTraits && b.getTraits()) || ['Ôn nhu', 'Hiền thục', 'Túc trí', 'Vô tư'];
    const beauty = b.randInt ? b.randInt(66, 92) : 78;
    return {
      id: b.uid ? b.uid('maid') : ('maid_' + Date.now() + '_' + Math.floor(Math.random() * 9999)),
      clan, given,
      name: b.fmtFemale ? b.fmtFemale(clan, given) : `${clan} (${given})`,
      gender: 'female', role: 'maid', rank: 'Cung nữ',
      age: b.randInt ? b.randInt(16, 24) : 18,
      trait: b.rand ? b.rand(traits) : 'Ôn nhu',
      beauty, peakBeauty: beauty,
      power: b.randInt ? b.randInt(38, 56) : 45,
      bannerTier: 'baoyi',
      bannerName: b.rand ? b.rand(qing ? BANNERS_BAOYI : CLANS_LOW) : (qing ? 'Bao Y Chính Hoàng Kỳ' : 'Nội Đình Cung Tịch'),
      headpieceVariant: Math.floor(Math.random() * 100000),
      outfitVariant: Math.floor(Math.random() * 100000),
      jewelVariant: Math.floor(Math.random() * 100000),
      alive: true
    };
  }

  function addExtLog(text) {
    const b = B();
    const st = b.getState ? b.getState() : null;
    const ext = ensureExtState();
    if (ext && st) {
      ext.logs.unshift({ year: st.year || 1, text });
      if (ext.logs.length > 40) ext.logs.length = 40;
    }
    if (b.addLog) b.addLog(text);
  }

  function getRankIdx(c) {
    const b = B();
    const ranks = (b.getConsortRanks && b.getConsortRanks()) || [];
    return c ? ranks.indexOf(c.rank) : -1;
  }

  function isLowRankMother(c) {
    const idx = getRankIdx(c);
    return idx >= 0 && idx <= 2;
  }

  function isCardSuspended(c) {
    const b = B();
    const st = b.getState ? b.getState() : null;
    if (!c || !st) return false;
    return Boolean(c.cardSuspendedUntilYear && st.year < c.cardSuspendedUntilYear);
  }

  function getEligibleFosterMothers(excludeId) {
    const b = B();
    const dowagers = (b.getDowagers ? b.getDowagers() : []).filter(d => d.alive && d.id !== excludeId);
    const highConsorts = (b.getConsorts ? b.getConsorts(true) : []).filter(c => {
      if (!c.alive || c.confined || c.inPrison || c.id === excludeId) return false;
      return getRankIdx(c) >= 4;
    });
    return [...highConsorts, ...dowagers];
  }

  function elevateClanName(clan, lore) {
    const qing = isQingDyn(lore);
    const raw = String(clan || '').trim();
    if (!qing) {
      if (!raw) return 'Quận Công Phủ';
      return raw.startsWith('Quận Công ') ? raw : raw;
    }
    if (!raw) return 'Tương Hoàng Giai Thị';
    if (/Giai\s+Thị$/i.test(raw) || /Giai$/i.test(raw)) return raw;
    if (/Thị$/i.test(raw)) return raw.replace(/\s*Thị$/i, ' Giai Thị');
    return `${raw} Giai Thị`;
  }

  function onChildBorn(child, mother) {
    const b = B();
    const st = b.getState ? b.getState() : null;
    if (!child || !mother || !st) return;
    if (!isLowRankMother(mother)) return;

    const fosterPool = getEligibleFosterMothers(mother.id);
    if (!fosterPool.length) return;
    const foster = fosterPool[0];
    child.fosterMotherId = foster.id;
    child.fosterAssignedYear = st.year || 1;
    if (b.ensureHistory) { b.ensureHistory(child); b.ensureHistory(mother); b.ensureHistory(foster); }
    child.history.push(`Năm ${st.year}: Theo lệ hậu cung (sinh mẫu ${mother.rank} bậc thấp), được gửi nuôi dưới danh nghĩa ${foster.rank} ${foster.name}.`);
    mother.history.push(`Năm ${st.year}: Vì vị phân thấp (${mother.rank}), phải giao ${child.rank} ${child.given} cho ${foster.rank} ${foster.name} dưỡng dục.`);
    foster.history.push(`Năm ${st.year}: Nhận dưỡng dục ${child.rank} ${child.name} (con ruột của ${mother.name}).`);
    foster.prestige = b.clamp ? b.clamp((foster.prestige || 60) + 6) : 66;
    addExtLog(`👶 Luật Ký Dưỡng: Sinh mẫu ${mother.rank} ${mother.given} bậc thấp, giao ${child.rank} ${child.given} cho ${foster.rank} ${foster.name} dưỡng dục!`);
  }

  function onEmperorAscend(newEmp, oldEmp) {
    const b = B();
    const st = b.getState ? b.getState() : null;
    if (!newEmp || !st) return;
    const fosterMom = newEmp.fosterMotherId && b.getChar ? b.getChar(newEmp.fosterMotherId) : null;
    const birthMom = newEmp.motherId && b.getChar ? b.getChar(newEmp.motherId) : null;

    if (fosterMom && fosterMom.alive && birthMom && birthMom.alive && fosterMom.id !== birthMom.id) {
      [fosterMom, birthMom].forEach(m => {
        if (m.role !== 'dowager') { m.role = 'dowager'; m.rank = 'Hoàng Thái Hậu'; m.confined = false; m.coldPalace = false; }
      });
      fosterMom.dowagerType = 'Mẫu Hậu Hoàng Thái Hậu (Đông Cung • Dưỡng Mẫu)';
      birthMom.dowagerType = 'Thánh Mẫu Hoàng Thái Hậu (Tây Cung • Sinh Mẫu)';
      const ext = ensureExtState();
      if (ext) ext.dualDowagerHarmony = 62;
      addExtLog(`👑 Lưỡng Cung Thái Hậu! Tôn Dưỡng mẫu ${fosterMom.name} làm Mẫu Hậu Hoàng Thái Hậu & Sinh mẫu ${birthMom.name} làm Thánh Mẫu Hoàng Thái Hậu!`);
    } else if (fosterMom && fosterMom.alive && fosterMom.role !== 'dowager') {
      fosterMom.role = 'dowager';
      fosterMom.rank = 'Hoàng Thái Hậu';
      fosterMom.dowagerType = 'Mẫu Hậu Hoàng Thái Hậu (Dưỡng Mẫu)';
      addExtLog(`👑 Tôn Dưỡng mẫu ${fosterMom.name} làm Mẫu Hậu Hoàng Thái Hậu!`);
    }
  }

  function onNextYear(isAuto) {
    const b = B();
    const st = b.getState ? b.getState() : null;
    const ext = ensureExtState();
    if (!st || !ext) return;
    const lore = getLore();
    const qing = isQingDyn(lore);
    const spots = getSummerSpots(lore);

    const autoOn = (key) => Boolean(b.isAutoFeatureOn && b.isAutoFeatureOn(key));
    const consorts = b.getConsorts ? b.getConsorts(true) : [];
    const dowagers = b.getDowagers ? b.getDowagers() : [];
    const empress = b.getEmpress ? b.getEmpress() : null;

    consorts.forEach(c => {
      if (c.cardSuspendedUntilYear && st.year >= c.cardSuspendedUntilYear) {
        c.cardSuspendedUntilYear = 0;
        addExtLog(`🎴 Đã hết hạn triệt bài, khôi phục thẻ bài ${lore.officeName} cho ${c.rank} ${c.name}.`);
      }
    });
    if (isAuto && autoOn('autoKinhSuRules')) {
      const suspOld = consorts.find(c => isCardSuspended(c) && (c.favor || 0) >= 65);
      if (suspOld) {
        suspOld.cardSuspendedUntilYear = 0;
        addExtLog(`🎴 Tự quản ${lore.officeName}: Khai ân khôi phục thẻ bài cho ${suspOld.rank} ${suspOld.given}.`);
      }
    }

    consorts.forEach(c => {
      const _rLen = ((b.getConsortRanks && b.getConsortRanks()) || []).length;
      if (c.rank === 'Hoàng hậu' || getRankIdx(c) >= Math.max(5, _rLen - 2)) { c.nvpCut = false; return; }
      if ((c.favor || 0) < 38 || c.confined) {
        if (!c.nvpCut && Math.random() < 0.42) {
          c.nvpCut = true;
          addExtLog(`🥶 Nội Vụ Phủ thấy ${c.rank} ${c.given} thất sủng, lén cắt xén than sưởi và bổng lộc tháng!`);
        }
        if (c.nvpCut) {
          c.favor = b.clamp((c.favor || 30) - 2);
          if (Math.random() < 0.14 && !c.ill) {
            c.ill = true;
            addExtLog(`🤒 Do bị Nội Vụ Phủ cắt than sưởi giữa đông, ${c.rank} ${c.name} nhiễm phong hàn!`);
          }
        }
      } else if (c.nvpCut && (c.favor || 0) >= 60) {
        c.nvpCut = false;
      }
    });

    if (Math.random() < 0.24) {
      const low = consorts.filter(c => getRankIdx(c) <= 3 && !c.confined && !c.colorViolation);
      if (low.length) {
        const offender = b.rand(low);
        offender.colorViolation = offender.trait === 'Kiêu ngạo' || offender.trait === 'Tham vọng' ? 'Minh Hoàng' : 'Kim Hoàng';
        addExtLog(`👘 Tấu báo Nội Quy: ${offender.rank} ${offender.given} bị bắt gặp mặc y phục vượt màu ${offender.colorViolation}!`);
      }
    }

    ext.maids.forEach(m => { m.age = (m.age || 18) + 1; });
    if (isAuto && autoOn('autoNvpDiscipline')) {
      consorts.forEach(c => {
        if (c.nvpCut) {
          c.nvpCut = false;
          c.favor = b.clamp((c.favor || 35) + 5);
          addExtLog(`⚖️ Tự chấn chỉnh Nội Vụ Phủ: Khôi phục đầy đủ than sưởi cho ${c.rank} ${c.given}.`);
        }
        if (c.colorViolation) {
          const col = c.colorViolation;
          c.colorViolation = '';
          c.favor = b.clamp((c.favor || 50) - 6);
          st.prestige = b.clamp((st.prestige || 70) + 2);
          addExtLog(`⚖️ Tự xử Phạm Chế: Quở trách ${c.rank} ${c.given} mặc vượt màu ${col} (+2 Uy vọng).`);
        }
      });
      const due = ext.maids.filter(m => m.age >= 25);
      if (due.length) {
        ext.maids = ext.maids.filter(m => m.age < 25);
        st.morale = b.clamp((st.morale || 70) + due.length * 3);
        addExtLog(`🕊️ Tự phóng cung xuất giá: ${due.length} cung nữ đủ 25 tuổi hồi hương (+${due.length * 3} Dân tâm).`);
        while (ext.maids.length < 5) ext.maids.push(createPalaceMaid());
      }
    }

    if (isAuto && autoOn('autoFosterChild')) {
      if (dowagers.length >= 2 && (ext.dualDowagerHarmony || 65) < 75 && (st.treasury || 0) >= 120) {
        st.treasury -= 35;
        ext.dualDowagerHarmony = b.clamp((ext.dualDowagerHarmony || 65) + 12);
        st.prestige = b.clamp((st.prestige || 70) + 4);
        addExtLog(`🍵 Tự dâng trà hòa giải Lưỡng Cung Thái Hậu (Hòa khí ${ext.dualDowagerHarmony}%, +4 Uy vọng).`);
      }
    }

    if (isAuto && autoOn('autoBannerElevate')) {
      if ((st.treasury || 0) >= 220) {
        const cand = consorts.find(c => c.bannerTier !== 'upper' && ((c.favor || 0) >= 82 || getRankIdx(c) >= 4));
        if (cand) {
          st.treasury -= 60;
          const newClan = elevateClanName(cand.clan, lore);
          const newBanner = b.rand(qing ? BANNERS_UPPER : CLANS_UPPER);
          cand.clan = newClan;
          cand.name = b.fmtFemale ? b.fmtFemale(newClan, cand.given) : `${newClan} (${cand.given})`;
          cand.bannerTier = 'upper';
          cand.bannerName = newBanner;
          cand.power = b.clamp((cand.power || 60) + 18);
          cand.prestige = b.clamp((cand.prestige || 60) + 10);
          addExtLog(`🚩 Tự ${lore.bannerElevateLabel}! Nâng ${cand.name} lên ${newBanner} (+18 Thế lực).`);
        }
      }
      if ((st.treasury || 0) >= 180) {
        const visitCand = consorts.find(c => getRankIdx(c) >= 4 && c.lastHomeVisitYear !== st.year && (c.favor || 0) >= 70);
        if (visitCand) {
          st.treasury -= 45;
          visitCand.lastHomeVisitYear = st.year;
          visitCand.favor = b.clamp((visitCand.favor || 60) + 10);
          visitCand.prestige = b.clamp((visitCand.prestige || 60) + 8);
          addExtLog(`🏡 Tự ban Tỉnh Thân cho ${visitCand.rank} ${visitCand.given} đón mẫu thân vào cung thăm (+10 Sủng ái).`);
        }
      }
    }

    if (isAuto && autoOn('autoSummerResort')) {
      if (empress && ext.lastSilkRiteYear !== st.year) {
        ext.lastSilkRiteYear = st.year;
        st.treasury = (st.treasury || 0) + 90;
        empress.prestige = b.clamp((empress.prestige || 75) + 8);
        st.haremTension = b.clamp((st.haremTension || 30) - 6);
        addExtLog(`🌿 Tự cử Lễ Thân Tàm: Hoàng hậu ${empress.given} dẫn lục cung hái dâu (+90💰, +8 Uy vọng).`);
      }
      if (ext.lastSummerYear !== st.year && (st.treasury || 0) >= 180) {
        const elig = consorts.filter(c => !c.confined && !c.inPrison).sort((a, c) => (c.favor || 0) - (a.favor || 0)).slice(0, 3);
        if (elig.length) {
          st.treasury -= 55;
          ext.lastSummerYear = st.year;
          const spot = b.rand(spots);
          elig.forEach(c => { c.favor = b.clamp((c.favor || 60) + 10); });
          st.prestige = b.clamp((st.prestige || 70) + 5);
          addExtLog(`🏕️ Tự khởi giá ${spot.name} cùng ${elig.map(x => x.given).join(', ')} (+10 Sủng ái, +5 Uy vọng).`);
        }
      }
    }
  }

  function buildSummerResortSvg(lore) {
    const b = B();
    const l = lore || getLore();
    const spots = getSummerSpots(l);
    const pine = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
      <ellipse cx="2" cy="11" rx="11" ry="3.5" fill="#14532D" opacity="0.22"/>
      <rect x="-2.2" y="1" width="4.4" height="10" fill="#5C3A21"/>
      <polygon points="0,-26 -13,-6 13,-6" fill="#166534"/>
      <polygon points="0,-17 -15,2 15,2" fill="#228B4E"/>
      <polygon points="0,-8 -17,8 17,8" fill="#14532D"/>
    </g>`;
    const blossom = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
      <ellipse cx="2" cy="12" rx="12" ry="4" fill="#14532D" opacity="0.2"/>
      <rect x="-2" y="0" width="4" height="12" fill="#6B3E26"/>
      <circle cx="-9" cy="-7" r="10" fill="#F472B6"/><circle cx="9" cy="-6" r="9.5" fill="#FB7185"/>
      <circle cx="0" cy="-14" r="11" fill="#FBCFE8"/>
    </g>`;
    const pavilion = (x, y, title, scale = 1) => `<g transform="translate(${x},${y}) scale(${scale})">
      <ellipse cx="0" cy="28" rx="52" ry="14" fill="#1E293B" opacity="0.2"/>
      <rect x="-42" y="12" width="84" height="14" rx="3" fill="#E7D8B6" stroke="#8C6B48" stroke-width="1.5"/>
      <rect x="-34" y="-8" width="68" height="24" rx="3" fill="#991B1B" stroke="#FACC15" stroke-width="2"/>
      <rect x="-22" y="-1" width="10" height="11" rx="1" fill="#FEF08A"/>
      <rect x="12" y="-1" width="10" height="11" rx="1" fill="#FEF08A"/>
      <rect x="-5" y="1" width="10" height="15" rx="1" fill="#450A0A"/>
      <path d="M-48,-5 Q0,-38 48,-5 L42,-2 L-42,-2 Z" fill="#C98A1A" stroke="#FEF08A" stroke-width="2"/>
      <path d="M-32,-20 Q0,-45 32,-20 Z" fill="#A16207" stroke="#FEF08A" stroke-width="1.6"/>
      <circle cx="0" cy="-35" r="3" fill="#FEF08A"/>
      <text x="0" y="42" text-anchor="middle" font-family="Georgia,serif" font-size="11" font-weight="800" fill="#5C1010">${b.escapeCloudHtml(title)}</text>
    </g>`;

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1180 680" width="1180" height="680" style="position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;">
      <defs>
        <linearGradient id="srSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#D2EED6"/>
          <stop offset="48%" stop-color="#B7DDA9"/>
          <stop offset="100%" stop-color="#8EC07C"/>
        </linearGradient>
        <linearGradient id="srLake" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#7DD3FC"/>
          <stop offset="50%" stop-color="#0EA5E9"/>
          <stop offset="100%" stop-color="#0369A1"/>
        </linearGradient>
        <radialGradient id="srSpring" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#E0F2FE"/>
          <stop offset="55%" stop-color="#38BDF8"/>
          <stop offset="100%" stop-color="#0284C7"/>
        </radialGradient>
      </defs>
      <rect width="1180" height="680" fill="url(#srSky)"/>
      <!-- Dãy núi xanh trùng điệp nhiều lớp -->
      <path d="M0,185 Q135,34 295,148 T620,108 T935,142 T1180,86 L1180,0 L0,0 Z" fill="#467A56" opacity="0.62"/>
      <path d="M0,218 Q205,98 420,174 T840,144 T1180,164 L1180,228 L0,228 Z" fill="#5E9A68" opacity="0.52"/>
      <path d="M0,235 Q310,168 590,210 T1180,192 L1180,255 L0,255 Z" fill="#7FB57E" opacity="0.35"/>

      <!-- Hồ Sen Hoàng Gia + Đảo nhỏ + Cầu gỗ đỏ + Hoa sen -->
      <path d="M462,188 C535,134 745,140 822,212 C885,270 854,360 760,388 C652,418 494,392 448,318 C418,268 422,218 462,188 Z" fill="#D5C49F" opacity="0.6"/>
      <path d="M470,192 C540,142 740,146 815,215 C875,270 845,355 755,380 C650,410 500,385 455,315 C425,268 430,220 470,192 Z" fill="url(#srLake)" stroke="#E0F2FE" stroke-width="4.5"/>
      <g stroke="#E0F2FE" stroke-width="1.6" fill="none" opacity="0.5">
        <path d="M510,270 q15,-5 30,0 t30,0"/><path d="M685,332 q15,-5 30,0 t30,0"/>
      </g>
      <g>
        <circle cx="554" cy="290" r="12" fill="#15803D" opacity="0.85"/><circle cx="558" cy="285" r="6" fill="#F472B6" stroke="#FDF2F8" stroke-width="1"/>
        <circle cx="660" cy="322" r="13" fill="#16A34A" opacity="0.85"/><circle cx="664" cy="316" r="6.5" fill="#FB7185" stroke="#FDF2F8" stroke-width="1"/>
        <circle cx="746" cy="276" r="11" fill="#15803D" opacity="0.85"/><circle cx="749" cy="272" r="5.5" fill="#F9A8D4" stroke="#FDF2F8" stroke-width="1"/>
      </g>
      <!-- Cầu gỗ đỏ nối bờ sang Thủy Tạ -->
      <path d="M446,274 Q518,244 576,246" fill="none" stroke="#991B1B" stroke-width="11" stroke-linecap="round"/>
      <path d="M446,274 Q518,244 576,246" fill="none" stroke="#F5E4C3" stroke-width="6" stroke-linecap="round"/>

      <!-- Bãi Săn Hoàng Gia: Thảo nguyên + Lều Ngự Doanh + Bia Bắn + Hươu Trắng -->
      <ellipse cx="445" cy="512" rx="242" ry="114" fill="#B5D882" stroke="#7BA649" stroke-width="3" stroke-dasharray="10 6"/>
      <!-- Lều Ngự Doanh mái đỏ viền vàng -->
      <g transform="translate(334,504)">
        <ellipse cx="0" cy="18" rx="36" ry="10" fill="#1E293B" opacity="0.2"/>
        <path d="M-28,16 L-24,-6 Q0,-28 24,-6 L28,16 Z" fill="#FFF8EB" stroke="#991B1B" stroke-width="2"/>
        <path d="M-30,-4 Q0,-34 30,-4 Z" fill="#991B1B" stroke="#FACC15" stroke-width="2"/>
        <rect x="-8" y="0" width="16" height="16" rx="2" fill="#7F1D1D"/>
        <line x1="0" y1="-34" x2="0" y2="-48" stroke="#FACC15" stroke-width="2"/>
        <polygon points="0,-48 16,-43 0,-38" fill="#EF4444"/>
      </g>
      <!-- Bia bắn cung + Bạch Lộc -->
      <g transform="translate(566,536)">
        <line x1="-10" y1="12" x2="-4" y2="-10" stroke="#78350F" stroke-width="2.5"/><line x1="10" y1="12" x2="4" y2="-10" stroke="#78350F" stroke-width="2.5"/>
        <circle cx="0" cy="-6" r="14" fill="#FFFDF8" stroke="#991B1B" stroke-width="2"/>
        <circle cx="0" cy="-6" r="8.5" fill="#DC2626"/><circle cx="0" cy="-6" r="3.5" fill="#FACC15"/>
      </g>
      <g transform="translate(598,468)">
        <ellipse cx="0" cy="6" rx="12" ry="6" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1"/>
        <circle cx="10" cy="-2" r="5" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1"/>
        <path d="M10,-7 L14,-14 M11,-9 L16,-11" stroke="#D97706" stroke-width="1.4" stroke-linecap="round"/>
      </g>

      <!-- Suối Khoáng Nóng Hành Cung: Đá suối + Hơi nước bay lên -->
      <g transform="translate(835,518)">
        <ellipse cx="0" cy="0" rx="122" ry="68" fill="#94A3B8" opacity="0.5"/>
        <ellipse cx="0" cy="0" rx="112" ry="60" fill="url(#srSpring)" stroke="#BAE6FD" stroke-width="4"/>
        <ellipse cx="-82" cy="-34" rx="20" ry="12" fill="#64748B"/><ellipse cx="86" cy="-26" rx="22" ry="13" fill="#64748B"/>
        <ellipse cx="76" cy="40" rx="20" ry="11" fill="#475569"/><ellipse cx="-70" cy="44" rx="18" ry="10" fill="#475569"/>
        <path class="bh-smoke" d="M-24,-8 Q-34,-32 -16,-54" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="0.62"/>
        <path class="bh-smoke" style="animation-delay:1.2s" d="M18,-6 Q28,-30 12,-52" fill="none" stroke="#E0F2FE" stroke-width="2.6" opacity="0.58"/>
      </g>

      <!-- Lối đi lát đá kết nối 5 danh thắng -->
      <path d="M310,285 Q460,260 610,250 T895,285 M310,285 Q380,400 455,505 M610,250 Q730,390 825,515" fill="none" stroke="#E7D5B4" stroke-width="16" stroke-linecap="round" opacity="0.9"/>
      <path d="M310,285 Q460,260 610,250 T895,285 M310,285 Q380,400 455,505 M610,250 Q730,390 825,515" fill="none" stroke="#B58724" stroke-width="2" stroke-dasharray="8 8" opacity="0.72"/>

      <!-- Kiến trúc 3 danh thắng chính -->
      ${pavilion(310, 244, spots[0].name, 1.08)}
      ${pavilion(610, 214, spots[1].name, 0.96)}
      ${pavilion(895, 254, spots[2].name, 0.96)}

      <!-- Rừng thông & cây đào hoa nở khắp thung lũng -->
      ${pine(110, 215, 1.25)}${pine(162, 268, 1.05)}${pine(120, 424, 1.18)}${pine(184, 558, 1.25)}
      ${pine(1055, 206, 1.25)}${pine(1092, 344, 1.15)}${pine(1042, 496, 1.2)}${pine(992, 594, 1.05)}
      ${pine(360, 146, 0.95)}${pine(782, 128, 1.0)}${pine(550, 412, 0.9)}
      ${blossom(218, 198, 1.05)}${blossom(392, 326, 0.95)}${blossom(740, 444, 1.05)}${blossom(964, 434, 1.0)}

      <!-- Long Thuyền Du Hồ -->
      <g transform="translate(658,282)"><g class="tour-boat-bob">
        <ellipse cx="0" cy="14" rx="28" ry="5" fill="#0369A1" opacity="0.35"/>
        <path d="M-30,4 Q0,16 30,4 L22,14 L-22,14 Z" fill="#991B1B" stroke="#FACC15" stroke-width="1.6"/>
        <rect x="-14" y="-7" width="28" height="11" rx="2" fill="#D97706" stroke="#FEF08A" stroke-width="1.2"/>
        <circle cx="-18" cy="2" r="3" fill="#EF4444" stroke="#FEF08A" stroke-width="0.8"/>
        <circle cx="18" cy="2" r="3" fill="#EF4444" stroke="#FEF08A" stroke-width="0.8"/>
      </g></g>

      <!-- Mây trôi nhẹ & Hoành phi đồng bộ triều đại -->
      <g class="emp-cloud" opacity="0.65"><ellipse cx="205" cy="82" rx="48" ry="13" fill="#FFFDF8"/><ellipse cx="972" cy="76" rx="54" ry="14" fill="#FFFDF8"/></g>
      <rect x="305" y="16" width="570" height="38" rx="19" fill="#5C0E0E" stroke="#FACC15" stroke-width="2.5"/>
      <text x="590" y="40" text-anchor="middle" font-family="Georgia,serif" font-size="13.5" font-weight="800" fill="#FEF08A">🏕️ ${b.escapeCloudHtml(l.summerTitle)}</text>
    </svg>`;
  }

  function openQingRulesHub(initialTab = 'kinhsu') {
    const b = B();
    const st = b.getState ? b.getState() : null;
    const ext = ensureExtState();
    if (!st || !ext) return;

    let curTab = initialTab || 'kinhsu';
    let selectedCardConsortId = '';
    let selectedChildId = '';
    let selectedBannerConsortId = '';

    function renderHub(keepMapPos = false) {
      const lore = getLore();
      const qing = isQingDyn(lore);
      const spots = getSummerSpots(lore);
      const emp = b.getEmperor ? b.getEmperor() : null;
      const empress = b.getEmpress ? b.getEmpress() : null;
      const dowagers = b.getDowagers ? b.getDowagers() : [];
      const consorts = b.getConsorts ? b.getConsorts(true) : [];
      const children = (b.getChildren ? b.getChildren() : []).filter(ch => ch.alive);

      const tabs = [
        { k: 'kinhsu',  l: `🎴 ${lore.officeShort}` },
        { k: 'foster',  l: '👶 Ký Dưỡng' },
        { k: 'banner',  l: lore.bannerTab },
        { k: 'nvp',     l: '🏮 Nội Quy' },
        { k: 'summer',  l: lore.summerTab }
      ];

      let bodyHtml = '';

      if (curTab === 'kinhsu') {
        if (!consorts.some(c => c.id === selectedCardConsortId)) {
          selectedCardConsortId = (consorts[0] && consorts[0].id) || '';
        }
        const curC = consorts.find(c => c.id === selectedCardConsortId) || null;
        const suspended = curC ? isCardSuspended(curC) : false;

        const _ksBannerSvg = `<svg viewBox="0 0 600 94" class="w-full rounded-xl border-2 border-[#C9A24B]" style="display:block;background:linear-gradient(135deg,#5C1010 0%,#330707 100%);">
          <rect x="24" y="48" width="552" height="34" rx="10" fill="#7C2D12" stroke="#FACC15" stroke-width="2"/>
          <g transform="translate(88,44)"><rect x="-15" y="-20" width="30" height="44" rx="4" fill="#FFF7DF" stroke="#15803D" stroke-width="2"/><rect x="-15" y="-20" width="30" height="11" rx="3" fill="#15803D"/><text x="0" y="10" text-anchor="middle" font-size="9.5" font-weight="800" fill="#7F1D1D">THẺ</text></g>
          <g transform="translate(132,44)"><rect x="-15" y="-20" width="30" height="44" rx="4" fill="#FFF7DF" stroke="#15803D" stroke-width="2"/><rect x="-15" y="-20" width="30" height="11" rx="3" fill="#15803D"/><text x="0" y="10" text-anchor="middle" font-size="9.5" font-weight="800" fill="#7F1D1D">THỊ</text></g>
          <g transform="translate(176,44)"><rect x="-15" y="-20" width="30" height="44" rx="4" fill="#FFF7DF" stroke="#15803D" stroke-width="2"/><rect x="-15" y="-20" width="30" height="11" rx="3" fill="#15803D"/><text x="0" y="10" text-anchor="middle" font-size="9.5" font-weight="800" fill="#7F1D1D">TẨM</text></g>
          <text x="395" y="40" text-anchor="middle" font-family="Georgia,serif" font-size="14.5" font-weight="800" fill="#FEF08A">🎴 ${b.escapeCloudHtml(lore.officeName.toUpperCase())}</text>
          <text x="395" y="63" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FDE68A">Khay Thẻ Bài • Lệnh Lưu / Bất Lưu • Triệt Bài</text>
        </svg>`;
        bodyHtml = `
          <div class="space-y-2.5">
            ${_ksBannerSvg}
            <div class="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FFF8EB] border border-[#C9A24B] p-2 text-xs">
              <div class="flex items-center gap-2 min-w-0">
                ${emp ? `<div class="portrait-box emperor-box w-10 h-10 shrink-0">${b.generatePortraitSVG(emp)}</div>` : ''}
                <div class="min-w-0">
                  <div class="font-royal font-extrabold text-[#8B1E1E] truncate">🎴 Khay Thẻ ${b.escapeCloudHtml(lore.officeName)} (${consorts.length} vị)</div>
                  <div class="text-[10px] text-[#5C4634] truncate">Chọn phi tần để thị tẩm hoặc gỡ thẻ bài</div>
                </div>
              </div>
              ${typeof renderAutoPillHtml === 'function' ? renderAutoPillHtml('autoKinhSuRules', 'Tự quản thẻ') : ''}
            </div>
            ${consorts.length === 0 ? '<div class="royal-section-card text-center py-6 text-xs text-[#765840]">Hậu cung chưa có phi tần nào.</div>' : `
              <div data-keep-scroll="qr-grid-consorts" class="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[205px] overflow-y-auto pr-0.5">
                ${consorts.map(c => {
                  const susp = isCardSuspended(c);
                  const isSel = c.id === selectedCardConsortId;
                  return `
                    <button type="button" data-qr-ks-pick="${c.id}" class="flex items-center gap-2 p-2 rounded-xl border text-left transition ${isSel ? 'border-2 border-[#8B1E1E] bg-[#FFF3DA]' : 'border-[#DFCFAF] bg-[#FAF5EB] hover:border-[#8B1E1E]'}">
                      <div class="portrait-box ${c.rank === 'Hoàng hậu' ? 'empress-box' : ''} w-10 h-10 shrink-0">${b.generatePortraitSVG(c)}</div>
                      <div class="min-w-0 flex-1">
                        <div class="text-[11px] font-extrabold text-[#3A2618] truncate">${b.escapeCloudHtml(c.given || c.name)}</div>
                        <div class="text-[9.5px] text-[#765840] truncate">${b.escapeCloudHtml(c.rank)} • ❤️${c.favor ?? 60}</div>
                        <div class="mt-0.5">
                          ${susp
                            ? `<span class="px-1.5 py-0.5 rounded-full bg-red-100 text-red-800 border border-red-300 text-[8.5px] font-extrabold">🚫 Gỡ đến N${c.cardSuspendedUntilYear}</span>`
                            : (c.confined ? `<span class="px-1.5 py-0.5 rounded-full bg-slate-200 text-slate-700 text-[8.5px] font-bold">🔒 Cấm túc</span>` : `<span class="px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 text-[8.5px] font-bold">🟢 Sẵn sàng</span>`)}
                        </div>
                      </div>
                    </button>
                  `;
                }).join('')}
              </div>

              ${curC ? `
                <div class="royal-section-card border-[#C9A24B] space-y-2.5">
                  <div class="flex items-center gap-3">
                    <div class="portrait-box ${curC.rank === 'Hoàng hậu' ? 'empress-box' : ''} w-14 h-14 shrink-0">${b.generatePortraitSVG(curC)}</div>
                    <div class="min-w-0 flex-1 space-y-0.5">
                      <div class="font-royal font-extrabold text-sm text-[#8B1E1E] truncate">${b.escapeCloudHtml(curC.rank)} ${b.escapeCloudHtml(curC.name)}</div>
                      <div class="text-[11px] text-[#5C4634]">Gia tộc ${b.escapeCloudHtml(curC.clan)} • ❤️ <strong>${curC.favor ?? 60}</strong>${curC.pregnant ? ' • 🤰 Long thai' : ''}</div>
                      <div class="text-[10px] text-[#765840]">${curC.rank === 'Hoàng hậu' ? `👑 Đặc quyền Trung Cung tại ${b.escapeCloudHtml(lore.palaceName)}.` : `🌙 Rời ${b.escapeCloudHtml(lore.palaceName)} trước canh năm.`}</div>
                    </div>
                  </div>
                  <div class="grid grid-cols-2 gap-2">
                    <button type="button" id="qr-btn-bed-keep" class="btn-primary py-2 px-2 rounded-xl text-[11px]" ${suspended || curC.confined ? 'disabled style="opacity:0.45"' : ''}>🟢 Thị Tẩm • Lệnh Lưu</button>
                    <button type="button" id="qr-btn-bed-nokeep" class="btn-gold py-2 px-2 rounded-xl text-[11px]" ${suspended || curC.confined ? 'disabled style="opacity:0.45"' : ''}>🔴 Thị Tẩm • Bất Lưu</button>
                  </div>
                  <div class="pt-2 border-t border-[#E8DAC0] flex flex-wrap items-center justify-between gap-2">
                    <span class="text-[11px] font-bold text-[#7A1818]">🚫 Triệt Thẻ Bài:</span>
                    <div class="flex flex-wrap gap-1.5">
                      ${suspended
                        ? `<button type="button" id="qr-btn-card-restore" class="px-3 py-1 rounded-lg text-[10.5px] font-bold bg-[#DCFCE7] text-[#166534] border border-[#86EFAC]">✅ Khôi phục thẻ</button>`
                        : `
                          <button type="button" data-qr-susp="1" class="btn-danger px-2.5 py-1 rounded-lg text-[10.5px]">Gỡ 1 năm</button>
                          <button type="button" data-qr-susp="2" class="btn-danger px-2.5 py-1 rounded-lg text-[10.5px]">Gỡ 2 năm</button>
                          <button type="button" data-qr-susp="3" class="btn-danger px-2.5 py-1 rounded-lg text-[10.5px]">Gỡ 3 năm</button>
                        `}
                    </div>
                  </div>
                </div>
              ` : ''}
            `}
          </div>
        `;
      } else if (curTab === 'foster') {
        const youngKids = children.filter(ch => (ch.age || 0) < 16);
        if (!youngKids.some(x => x.id === selectedChildId)) selectedChildId = (youngKids[0] && youngKids[0].id) || '';
        const curKid = youngKids.find(x => x.id === selectedChildId) || null;
        const fosterPool = curKid ? getEligibleFosterMothers(curKid.motherId) : [];

        bodyHtml = `
          <div class="space-y-2.5">
            <div class="royal-section-card border-[#C9A24B] space-y-2">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2 min-w-0">
                  ${emp ? `<div class="portrait-box emperor-box w-9 h-9 shrink-0">${b.generatePortraitSVG(emp)}</div>` : ''}
                  <span class="font-royal font-extrabold text-xs sm:text-sm text-[#8B1E1E]">👑 Lưỡng Cung Thái Hậu (${dowagers.length})</span>
                </div>
                <div class="flex items-center gap-1.5">
                  ${typeof renderAutoPillHtml === 'function' ? renderAutoPillHtml('autoFosterChild', 'Tự hòa giải') : ''}
                  ${dowagers.length >= 2 ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EFE3CE] text-[#7A1818] border border-[#C9A24B]">Hòa khí: ${ext.dualDowagerHarmony}%</span>` : ''}
                </div>
              </div>
              ${dowagers.length === 0 ? '<div class="text-[11px] text-[#765840]">Chưa có Hoàng Thái Hậu. Khi Hoàng tử ký dưỡng đăng cơ, Dưỡng mẫu &amp; Sinh mẫu sẽ đồng tôn Lưỡng Cung.</div>' : `
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  ${dowagers.map((d, idx) => `
                    <div class="flex items-center gap-2.5 p-2 rounded-xl bg-[#FAF5EB] border border-[#DFCFAF]">
                      <div class="portrait-box dowager-box w-11 h-11 shrink-0">${b.generatePortraitSVG(d)}</div>
                      <div class="min-w-0">
                        <div class="text-xs font-extrabold text-[#7A1818] truncate">${b.escapeCloudHtml(d.name)}</div>
                        <div class="text-[10px] font-bold text-[#5C4634] truncate">${b.escapeCloudHtml(d.dowagerType || (idx === 0 ? 'Mẫu Hậu Hoàng Thái Hậu' : 'Thánh Mẫu Hoàng Thái Hậu'))}</div>
                      </div>
                    </div>
                  `).join('')}
                </div>
                ${dowagers.length >= 2 ? `<button type="button" id="qr-btn-dual-harmony" class="btn-gold w-full py-1.5 rounded-xl text-[11px]">🍵 Dâng Trà Hòa Giải Lưỡng Cung (-35💰 • +12 Hòa khí)</button>` : ''}
              `}
            </div>

            <div class="royal-section-card space-y-2">
              <div class="royal-sec-head">
                <span class="font-royal font-extrabold text-xs sm:text-sm text-[#8B1E1E]">👶 Ký Dưỡng Hoàng Tử &amp; Công Chúa</span>
                <span class="text-[10px] font-bold text-[#765840]">Phi tần bậc thấp gửi con nuôi dưỡng</span>
              </div>
              ${youngKids.length === 0 ? '<div class="text-center py-4 text-xs text-[#765840]">Chưa có Hoàng tử / Công chúa dưới 16 tuổi.</div>' : `
                <div data-keep-scroll="qr-grid-kids" class="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[165px] overflow-y-auto pr-0.5">
                  ${youngKids.map(ch => {
                    const bm = ch.motherId ? b.getChar(ch.motherId) : null;
                    const fm = ch.fosterMotherId ? b.getChar(ch.fosterMotherId) : null;
                    return `
                      <button type="button" data-qr-kid="${ch.id}" class="flex items-center gap-2 p-2 rounded-xl border text-left ${ch.id === selectedChildId ? 'border-2 border-[#8B1E1E] bg-[#FFF3DA]' : 'border-[#DFCFAF] bg-[#FAF5EB]'}">
                        <div class="portrait-box w-9 h-9 shrink-0">${b.generatePortraitSVG(ch)}</div>
                        <div class="min-w-0">
                          <div class="text-[10.5px] font-extrabold text-[#3A2618] truncate">${b.escapeCloudHtml(ch.given)} (${ch.age}t)</div>
                          <div class="text-[9px] text-[#765840] truncate">Sinh: ${bm ? b.escapeCloudHtml(bm.given) : '—'}</div>
                          <div class="text-[9px] font-bold ${fm ? 'text-[#8B1E1E]' : 'text-emerald-700'} truncate">${fm ? `Dưỡng: ${b.escapeCloudHtml(fm.given)}` : 'Tự nuôi'}</div>
                        </div>
                      </button>
                    `;
                  }).join('')}
                </div>
                ${curKid ? (() => {
                  const fm = curKid.fosterMotherId ? b.getChar(curKid.fosterMotherId) : null;
                  return `
                    <div class="rounded-xl bg-[#FAF5EB] border border-[#DFCFAF] p-2 space-y-2">
                      <div class="flex items-center gap-2 text-xs font-bold text-[#8B1E1E]">
                        <div class="portrait-box w-8 h-8 shrink-0">${b.generatePortraitSVG(curKid)}</div>
                        <span class="truncate">${b.escapeCloudHtml(curKid.rank)} ${b.escapeCloudHtml(curKid.given)} • Dưỡng mẫu: <strong>${fm ? `${b.escapeCloudHtml(fm.rank)} ${b.escapeCloudHtml(fm.given)}` : 'Chưa ký dưỡng'}</strong></span>
                      </div>
                      <div class="flex flex-wrap gap-1.5">
                        ${fosterPool.length ? fosterPool.map(m => `
                          <button type="button" data-qr-set-foster="${m.id}" class="flex items-center gap-1.5 pl-1 pr-2 py-0.5 rounded-lg text-[10px] font-bold border ${curKid.fosterMotherId === m.id ? 'bg-[#8B1E1E] text-[#FFEBA8] border-[#C9A24B]' : 'bg-white text-[#3A2618] border-[#D5BF94] hover:border-[#8B1E1E]'}">
                            <div class="portrait-box w-6 h-6" style="border-width:1px;">${b.generatePortraitSVG(m)}</div>
                            <span>${b.escapeCloudHtml(m.rank)} ${b.escapeCloudHtml(m.given)}</span>
                          </button>
                        `).join('') : '<span class="text-[10.5px] text-[#765840]">Chưa có phi tần bậc cao hoặc Thái Hậu.</span>'}
                      </div>
                      ${fm ? `
                        <div class="grid grid-cols-2 gap-2 pt-1">
                          <button type="button" id="qr-btn-visit-mom" class="btn-gold py-1.5 px-2 rounded-lg text-[10.5px]">💐 Ban Sinh mẫu thăm</button>
                          <button type="button" id="qr-btn-return-mom" class="btn-soft py-1.5 px-2 rounded-lg text-[10.5px]">🕊️ Trả về Sinh mẫu</button>
                        </div>
                      ` : ''}
                    </div>
                  `;
                })() : ''}
              `}
            </div>
          </div>
        `;
      } else if (curTab === 'banner') {
        if (!consorts.some(c => c.id === selectedBannerConsortId)) selectedBannerConsortId = (consorts[0] && consorts[0].id) || '';
        const curB = consorts.find(c => c.id === selectedBannerConsortId) || null;

        const _banColors = ['#EAB308','#FACC15','#F8FAFC','#DC2626','#F8FAFC','#DC2626','#2563EB','#1D4ED8'];
        const _banSvg = `<svg viewBox="0 0 600 92" class="w-full rounded-xl border-2 border-[#C9A24B]" style="display:block;background:linear-gradient(180deg,#4A0B0B 0%,#260606 100%);">
          <text x="300" y="24" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="800" fill="#FEF08A">🚩 ${b.escapeCloudHtml(lore.bannerTitle)}</text>
          ${_banColors.map((col, idx) => `<g transform="translate(${78 + idx * 64},40)"><line x1="0" y1="0" x2="0" y2="38" stroke="#FEF08A" stroke-width="2"/><polygon class="tour-lantern-sway" points="0,2 34,12 0,24" fill="${col}" stroke="${idx===0||idx===4||idx===5||idx===7?'#991B1B':'#FACC15'}" stroke-width="1.6"/></g>`).join('')}
        </svg>`;
        bodyHtml = `
          <div class="space-y-2.5">
            ${_banSvg}
            <div class="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FFF8EB] border border-[#C9A24B] p-2 text-xs">
              <div class="flex items-center gap-2 min-w-0">
                ${emp ? `<div class="portrait-box emperor-box w-10 h-10 shrink-0">${b.generatePortraitSVG(emp)}</div>` : ''}
                <div class="min-w-0">
                  <div class="font-royal font-extrabold text-[#8B1E1E] truncate">${qing ? '🚩 Kỳ Tịch Bát Kỳ & Ngoại Thích' : '🚩 Tộc Tịch Thế Gia & Ngoại Thích'}</div>
                  <div class="text-[10px] text-[#5C4634] truncate">${qing ? 'Thượng Tam Kỳ • Hạ Ngũ Kỳ • Bao Y' : 'Thượng Phẩm Thế Gia • Danh Môn • Cung Tịch'}</div>
                </div>
              </div>
              ${typeof renderAutoPillHtml === 'function' ? renderAutoPillHtml('autoBannerElevate', 'Tự tôn phong') : ''}
            </div>
            ${consorts.length === 0 ? '<div class="royal-section-card text-center py-6 text-xs text-[#765840]">Hậu cung chưa có phi tần nào.</div>' : `
              <div data-keep-scroll="qr-grid-consorts" class="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[200px] overflow-y-auto pr-0.5">
                ${consorts.map(c => {
                  const tierTag = c.bannerTier === 'upper'
                    ? `<span class="px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-400 text-[8.5px] font-extrabold">👑 ${b.escapeCloudHtml(lore.upperBannerLabel)}</span>`
                    : (c.bannerTier === 'baoyi'
                      ? `<span class="px-1.5 py-0.5 rounded-full bg-slate-200 text-slate-700 text-[8.5px] font-bold">${qing ? 'Bao Y' : 'Thứ Tộc'}</span>`
                      : `<span class="px-1.5 py-0.5 rounded-full bg-blue-50 text-blue-800 border border-blue-200 text-[8.5px] font-bold">${qing ? 'Hạ Ngũ Kỳ' : 'Danh Môn'}</span>`);
                  return `
                    <button type="button" data-qr-bn-pick="${c.id}" class="flex items-center gap-2 p-2 rounded-xl border text-left ${c.id === selectedBannerConsortId ? 'border-2 border-[#8B1E1E] bg-[#FFF3DA]' : 'border-[#DFCFAF] bg-[#FAF5EB]'}">
                      <div class="portrait-box w-10 h-10 shrink-0">${b.generatePortraitSVG(c)}</div>
                      <div class="min-w-0 flex-1">
                        <div class="text-[11px] font-extrabold text-[#3A2618] truncate">${b.escapeCloudHtml(c.given || c.name)}</div>
                        <div class="text-[9px] text-[#765840] truncate">${b.escapeCloudHtml(c.clan)}</div>
                        <div class="mt-0.5">${tierTag}</div>
                      </div>
                    </button>
                  `;
                }).join('')}
              </div>

              ${curB ? (() => {
                const canElevate = curB.bannerTier !== 'upper';
                const canVisitHome = getRankIdx(curB) >= 4 || (curB.childrenCount > 0);
                const visitedThisYear = curB.lastHomeVisitYear === st.year;
                return `
                  <div class="royal-section-card border-[#C9A24B] space-y-2.5">
                    <div class="flex items-center gap-3">
                      <div class="portrait-box w-14 h-14 shrink-0">${b.generatePortraitSVG(curB)}</div>
                      <div class="min-w-0 flex-1 space-y-0.5">
                        <div class="font-royal font-extrabold text-sm text-[#8B1E1E] truncate">${b.escapeCloudHtml(curB.rank)} ${b.escapeCloudHtml(curB.name)}</div>
                        <div class="text-[11px] text-[#5C4634]">Xuất thân: <strong>${b.escapeCloudHtml(curB.bannerName || (qing ? 'Chính Lam Kỳ' : 'Danh Môn Vọng Tộc'))}</strong> • Thế lực: <strong>${curB.power ?? 60}</strong></div>
                        ${canElevate ? `<div class="text-[10px] text-[#7A1818]">Nâng lên <strong>${b.escapeCloudHtml(lore.upperBannerLabel)}</strong> (+18 Thế lực, +10 Uy vọng)</div>` : `<div class="text-[10px] text-emerald-700 font-bold">✨ Đã thuộc ${b.escapeCloudHtml(lore.upperBannerLabel)} tôn quý</div>`}
                      </div>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <button type="button" id="qr-btn-elevate-banner" class="btn-primary py-2 px-2.5 rounded-xl text-[11px]" ${!canElevate ? 'disabled style="opacity:0.45"' : ''}>🚩 ${b.escapeCloudHtml(lore.bannerElevateLabel)} (-60💰)</button>
                      <button type="button" id="qr-btn-home-visit" class="btn-gold py-2 px-2.5 rounded-xl text-[11px]" ${(!canVisitHome || visitedThisYear) ? 'disabled style="opacity:0.45"' : ''}>🏡 Tỉnh Thân Đón Mẹ (-45💰)${visitedThisYear ? ' • Đã thăm' : (!canVisitHome ? ' • Cần bậc cao' : '')}</button>
                    </div>
                  </div>
                `;
              })() : ''}
            `}
          </div>
        `;
      } else if (curTab === 'nvp') {
        const cutList = consorts.filter(c => c.nvpCut);
        const vioList = consorts.filter(c => c.colorViolation);

        const _nvpSvg = `<svg viewBox="0 0 600 92" class="w-full rounded-xl border-2 border-[#C9A24B]" style="display:block;background:linear-gradient(180deg,#3F120C 0%,#1F0805 100%);">
          <g transform="translate(88,56)">
            <ellipse cx="0" cy="10" rx="28" ry="10" fill="#78350F" stroke="#FACC15" stroke-width="1.8"/>
            <path class="bh-flame" d="M-14,6 Q-6,-14 0,2 Q8,-18 14,6 Z" fill="#F97316"/>
            <path class="bh-flame" d="M-7,6 Q0,-8 7,6 Z" fill="#FDE047"/>
          </g>
          <text x="335" y="38" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="800" fill="#FEF08A">🏮 NỘI QUY HẬU CUNG • THAN SƯỞI &amp; PHẠM CHẾ</text>
          <text x="335" y="60" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FDE68A">Cắt xén: ${cutList.length} • Phạm chế màu: ${vioList.length} • Cung nữ 25t phóng cung</text>
        </svg>`;
        bodyHtml = `
          <div class="space-y-2.5">
            ${_nvpSvg}
            <div class="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FFF8EB] border border-[#C9A24B] p-2 text-xs">
              <div class="flex items-center gap-2 min-w-0">
                ${(empress || emp) ? `<div class="portrait-box ${empress ? 'empress-box' : 'emperor-box'} w-9 h-9 shrink-0">${b.generatePortraitSVG(empress || emp)}</div>` : ''}
                <span class="font-royal font-extrabold text-[#8B1E1E] truncate">⚖️ Kỷ Luật Nội Đình • ${b.escapeCloudHtml(lore.capitalShort)}</span>
              </div>
              ${typeof renderAutoPillHtml === 'function' ? renderAutoPillHtml('autoNvpDiscipline', 'Tự chấn chỉnh') : ''}
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div class="royal-section-card space-y-2">
                <div class="royal-sec-head"><span class="font-royal font-extrabold text-xs text-[#8B1E1E]">🥶 Bị Cắt Xén Than Sưởi (${cutList.length})</span></div>
                ${cutList.length === 0 ? '<div class="text-[11px] text-emerald-700">✨ Không có phi tần bị cắt xén than sưởi.</div>' : cutList.map(c => `
                  <div class="flex items-center justify-between gap-2 p-1.5 rounded-lg bg-[#FEF2F2] border border-red-200 text-[10.5px]">
                    <div class="flex items-center gap-1.5 min-w-0">
                      <div class="portrait-box w-8 h-8 shrink-0">${b.generatePortraitSVG(c)}</div>
                      <span class="font-bold text-[#7F1D1D] truncate">${b.escapeCloudHtml(c.rank)} ${b.escapeCloudHtml(c.given)}</span>
                    </div>
                    <div class="flex gap-1 shrink-0">
                      <button type="button" data-qr-nvp-fix="${c.id}" class="btn-gold px-2 py-1 rounded text-[9.5px]">⚖️ Chỉnh</button>
                      <button type="button" data-qr-nvp-bribe="${c.id}" class="btn-soft px-2 py-1 rounded text-[9.5px]">💰20</button>
                    </div>
                  </div>
                `).join('')}
              </div>

              <div class="royal-section-card space-y-2">
                <div class="royal-sec-head"><span class="font-royal font-extrabold text-xs text-[#8B1E1E]">👘 Phạm Chế Màu Sắc (${vioList.length})</span></div>
                ${vioList.length === 0 ? '<div class="text-[11px] text-emerald-700">✨ Toàn lục cung tuân thủ quy chế màu sắc.</div>' : vioList.map(c => `
                  <div class="flex items-center justify-between gap-2 p-1.5 rounded-lg bg-[#FFF8EB] border border-amber-300 text-[10.5px]">
                    <div class="flex items-center gap-1.5 min-w-0">
                      <div class="portrait-box w-8 h-8 shrink-0">${b.generatePortraitSVG(c)}</div>
                      <span class="truncate"><strong>${b.escapeCloudHtml(c.given)}</strong> • <em>${b.escapeCloudHtml(c.colorViolation)}</em></span>
                    </div>
                    <div class="flex gap-1 shrink-0">
                      <button type="button" data-qr-vio-punish="${c.id}" class="btn-danger px-2 py-1 rounded text-[9.5px]">⚖️ Phạt</button>
                      <button type="button" data-qr-vio-forgive="${c.id}" class="btn-soft px-2 py-1 rounded text-[9.5px]">🕊️ Tha</button>
                    </div>
                  </div>
                `).join('')}
                <div class="flex flex-wrap gap-1 pt-1 border-t border-[#EFE3CE]">
                  ${(() => { const rk = (b.getConsortRanks && b.getConsortRanks()) || []; const top4 = rk.slice(-4).reverse(); const cols = [{ c: 'Minh Hoàng', h: '#FACC15' }, { c: 'Kim Hoàng', h: '#F59E0B' }, { c: 'Hương Sắc', h: '#D97706' }, { c: 'Chu Sa', h: '#E11D48' }]; return top4.map((rn, idx) => `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FAF4E8] border border-[#D9C9A8] text-[9px] font-semibold"><span style="width:7px;height:7px;border-radius:999px;background:${cols[idx].h};display:inline-block;"></span>${b.escapeCloudHtml(rn)}: ${cols[idx].c}</span>`).join(''); })()}
                </div>
              </div>
            </div>

            <div class="royal-section-card border-[#C9A24B] space-y-2">
              <div class="royal-sec-head">
                <span class="font-royal font-extrabold text-xs sm:text-sm text-[#8B1E1E]">🌸 Cung Nữ Nội Đình • Phóng Cung 25t</span>
                <button type="button" id="qr-btn-refresh-maids" class="btn-soft px-2.5 py-1 rounded-lg text-[10px]">🔄 Tuyển thêm</button>
              </div>
              <div data-keep-scroll="qr-grid-maids" class="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[210px] overflow-y-auto pr-0.5">
                ${ext.maids.map(m => `
                  <div class="flex items-center justify-between gap-2 p-2 rounded-xl bg-[#FAF5EB] border border-[#DFCFAF]">
                    <div class="flex items-center gap-2 min-w-0">
                      <div class="portrait-box w-11 h-11 shrink-0">${b.generatePortraitSVG(m)}</div>
                      <div class="min-w-0">
                        <div class="text-xs font-extrabold text-[#3A2618] truncate">${b.escapeCloudHtml(m.name)}</div>
                        <div class="text-[10px] text-[#765840]">${m.age}t • ${b.escapeCloudHtml(m.trait)} • Nhan ${m.beauty}</div>
                      </div>
                    </div>
                    <div class="flex flex-col gap-1 shrink-0">
                      <button type="button" data-qr-promote-maid="${m.id}" class="btn-primary px-2 py-1 rounded-lg text-[9.5px]">🌸 Nạp Hậu Cung</button>
                      ${m.age >= 25
                        ? `<button type="button" data-qr-release-maid="${m.id}" class="btn-gold px-2 py-1 rounded-lg text-[9.5px]">🕊️ Phóng cung</button>`
                        : `<span class="text-[9px] text-center text-[#765840]">Còn ${25 - m.age} năm</span>`}
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        `;
      } else if (curTab === 'summer') {
        const curSpot = spots.find(s => s.id === extSelectedSpotId) || spots[0];
        const tripEligible = consorts.filter(c => !c.confined && !c.inPrison);
        extSelectedTripIds = extSelectedTripIds.filter(id => tripEligible.some(c => c.id === id));
        if (!extSelectedTripIds.length && tripEligible.length) {
          extSelectedTripIds = tripEligible.slice(0, Math.min(3, tripEligible.length)).map(c => c.id);
        }
        const pickedConsorts = extSelectedTripIds.map(id => b.getChar(id)).filter(Boolean);
        const canSummerThisYear = ext.lastSummerYear !== st.year;
        const canSilkThisYear = ext.lastSilkRiteYear !== st.year;
        const kunningDone = Boolean(ext.kunningWeddingDoneByReign[st.reign]);

        const escortOverlay = (emp || pickedConsorts.length) ? `
          <div style="position:absolute;left:${curSpot.x}px;top:${Math.max(70, curSpot.y - 68)}px;transform:translate(-50%,-50%);z-index:8;pointer-events:none;display:flex;align-items:center;">
            ${emp ? `<div class="portrait-box emperor-box w-10 h-10 shadow-md" style="border-width:2px;">${b.generatePortraitSVG(emp)}</div>` : ''}
            ${pickedConsorts.slice(0, 3).map(pc => `<div class="portrait-box w-8 h-8 -ml-2 shadow" style="border-width:1.6px;">${b.generatePortraitSVG(pc)}</div>`).join('')}
          </div>
        ` : '';

        bodyHtml = `
          <div class="flex flex-wrap items-center justify-between gap-1.5 bg-[#FFF8EB] border border-[#C9A24B] rounded-xl p-1.5 text-xs shrink-0">
            <div class="flex items-center gap-1">
              <button id="qr-sr-zout" type="button" class="btn-soft px-2 py-0.5 rounded-lg text-xs">−</button>
              <span id="qr-sr-zlbl" class="text-[10.5px] font-bold text-[#8B1E1E] min-w-[34px] text-center">62%</span>
              <button id="qr-sr-zin" type="button" class="btn-soft px-2 py-0.5 rounded-lg text-xs">+</button>
              <button id="qr-sr-zrst" type="button" class="btn-gold px-2 py-0.5 rounded-lg text-[10px]">Đặt lại</button>
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              ${typeof renderAutoPillHtml === 'function' ? renderAutoPillHtml('autoSummerResort', 'Tự hành cung') : ''}
              <button type="button" id="qr-btn-go-summer" class="btn-primary px-2.5 py-1 rounded-lg text-[10.5px]" ${(!canSummerThisYear || !extSelectedTripIds.length) ? 'disabled style="opacity:0.45"' : ''}>
                ${canSummerThisYear ? `🐎 Khởi Giá (-55💰)` : '✓ Đã du hành'}
              </button>
            </div>
          </div>

          <div id="qr-sr-vp" class="tree-viewport manor-viewport">
            <div id="qr-sr-cv" class="tour-map-canvas" style="width:1180px;height:680px;">
              ${buildSummerResortSvg(lore)}
              ${escortOverlay}
              ${spots.map(s => `
                <button type="button" class="tour-spot-btn ${s.id === extSelectedSpotId ? 'selected' : ''}" style="left:${s.x}px; top:${s.y}px;" data-qr-spot="${s.id}">
                  <div class="text-base leading-none">${s.icon}</div>
                  <div class="text-[10px] font-extrabold text-[#8B1E1E] whitespace-nowrap">${b.escapeCloudHtml(s.name)}</div>
                  <div class="text-[8.5px] text-[#5C4634] whitespace-nowrap">${b.escapeCloudHtml(s.bonus)}</div>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="rounded-xl border-2 border-[#C9A24B] bg-[#FFF9EC] p-2 shrink-0 space-y-1.5 text-xs">
            <div class="flex items-center justify-between gap-2">
              <span class="font-royal font-extrabold text-[#8B1E1E] truncate">📍 ${b.escapeCloudHtml(curSpot.name)} • <span class="font-normal text-[#5C4634]">${b.escapeCloudHtml(curSpot.sub)}</span></span>
              <span class="text-[10px] font-bold text-[#765840] shrink-0">Theo giá: ${extSelectedTripIds.length}/5</span>
            </div>
            <div data-keep-scroll="qr-trip-chips" class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              ${tripEligible.length ? tripEligible.map(c => {
                const picked = extSelectedTripIds.includes(c.id);
                return `
                  <button type="button" data-qr-trip-pick="${c.id}" class="flex items-center gap-1.5 pl-1 pr-2 py-0.5 rounded-lg text-[10px] font-bold border shrink-0 transition ${picked ? 'bg-[#8B1E1E] text-[#FFEBA8] border-[#C9A24B]' : 'bg-white text-[#3A2618] border-[#DFCFAF]'}">
                    <div class="portrait-box w-6 h-6" style="border-width:1px;">${b.generatePortraitSVG(c)}</div>
                    <span class="whitespace-nowrap">${picked ? '✓ ' : ''}${b.escapeCloudHtml(c.given || c.name)}</span>
                  </button>
                `;
              }).join('') : '<span class="text-[10.5px] text-[#765840] italic">Chưa có phi tần đủ điều kiện theo giá.</span>'}
            </div>
            <div class="grid grid-cols-2 gap-1.5">
              <button type="button" id="qr-btn-silk-rite" class="flex items-center justify-between gap-1.5 px-2 py-1.5 rounded-xl border border-[#C9A24B] bg-[#FFFBF0] text-left hover:bg-[#FFF3DA]" ${(!empress || !canSilkThisYear) ? 'disabled style="opacity:0.5"' : ''}>
                <div class="flex items-center gap-1.5 min-w-0">
                  ${empress ? `<div class="portrait-box empress-box w-7 h-7 shrink-0" style="border-width:1px;">${b.generatePortraitSVG(empress)}</div>` : '<span>🌿</span>'}
                  <div class="min-w-0">
                    <div class="text-[10.5px] font-extrabold text-[#166534] truncate">🌿 Lễ Thân Tàm</div>
                    <div class="text-[9px] text-[#5C4634] truncate">${!empress ? 'Cần Hoàng hậu' : (canSilkThisYear ? '+90💰 • +8👑' : '✓ Đã lễ năm nay')}</div>
                  </div>
                </div>
              </button>
              <button type="button" id="qr-btn-kunning" class="flex items-center justify-between gap-1.5 px-2 py-1.5 rounded-xl border border-[#C9A24B] bg-[#FEF5F5] text-left hover:bg-[#FEE2E2]" ${(!empress || kunningDone) ? 'disabled style="opacity:0.5"' : ''}>
                <div class="flex items-center gap-1.5 min-w-0">
                  ${empress ? `<div class="portrait-box empress-box w-7 h-7 shrink-0" style="border-width:1px;">${b.generatePortraitSVG(empress)}</div>` : '<span>🏮</span>'}
                  <div class="min-w-0">
                    <div class="text-[10.5px] font-extrabold text-[#8B1E1E] truncate">🏮 ${b.escapeCloudHtml(lore.weddingTitle)}</div>
                    <div class="text-[9px] text-[#5C4634] truncate">${!empress ? 'Cần Hoàng hậu' : (kunningDone ? '✓ Đã cử đại hôn' : `-80💰 • ${b.escapeCloudHtml(lore.weddingGate)}`)}</div>
                  </div>
                </div>
              </button>
            </div>
          </div>
        `;
      }

      const isMapMode = curTab === 'summer';
      b.openModal(
        `📜 Điển Chế & Quy Tắc Hậu Cung • ${lore.capitalShort}`,
        `
          <div class="royal-tabbar shrink-0" role="tablist">
            ${tabs.map(t => `<button type="button" data-qr-tab="${t.k}" class="royal-tab ${curTab === t.k ? 'active' : ''}">${t.l}</button>`).join('')}
          </div>
          ${isMapMode ? `<div class="flex-1 min-h-0 flex flex-col gap-1.5 overflow-hidden">${bodyHtml}</div>` : `<div>${bodyHtml}</div>`}
        `,
        'qing_rules_hub'
      );

      const card = document.getElementById('modal-card');
      if (card) {
        card.classList.remove('manor-wide', 'kvk-hub-wide', 'edict-wide');
        card.classList.add(isMapMode ? 'manor-wide' : 'kvk-hub-wide');
      }
      if (typeof bindAutoPillButtons === 'function') bindAutoPillButtons(() => renderHub(true));

      if (curTab === 'summer' && typeof bindGenericPanZoom === 'function') {
        const ctl = bindGenericPanZoom({
          vpId: 'qr-sr-vp', cvId: 'qr-sr-cv', lblId: 'qr-sr-zlbl',
          zinId: 'qr-sr-zin', zoutId: 'qr-sr-zout', zrstId: 'qr-sr-zrst',
          contentW: 1180, contentH: 680,
          getState: () => extMapState,
          setState: (s, x, y) => { extMapState = { s, x, y }; },
          getCtrl: () => extMapCtrl,
          setCtrl: c => { extMapCtrl = c; }
        });
        if (!keepMapPos) setTimeout(() => ctl.center(), 25);
        else ctl.apply();
      }

      document.querySelectorAll('[data-qr-tab]').forEach(btn => {
        btn.addEventListener('click', () => { curTab = btn.dataset.qrTab; renderHub(false); });
      });

      document.querySelectorAll('[data-qr-ks-pick]').forEach(btn => {
        btn.addEventListener('click', () => { selectedCardConsortId = btn.dataset.qrKsPick; renderHub(true); });
      });
      document.getElementById('qr-btn-bed-keep')?.addEventListener('click', () => {
        const c = b.getChar(selectedCardConsortId);
        if (!c || isCardSuspended(c) || c.confined) return;
        if (b.executeBedchamberForConsort) {
          b.executeBedchamberForConsort(c, { mode: `${lore.officeName} • Lệnh Lưu`, blockPregnancy: false });
          b.saveGame(); b.renderAll(); renderHub(true);
        }
      });
      document.getElementById('qr-btn-bed-nokeep')?.addEventListener('click', () => {
        const c = b.getChar(selectedCardConsortId);
        if (!c || isCardSuspended(c) || c.confined) return;
        if (b.executeBedchamberForConsort) {
          b.executeBedchamberForConsort(c, { mode: `${lore.officeName} • Lệnh Bất Lưu`, blockPregnancy: true });
          addExtLog(`🔴 Lệnh Bất Lưu: Tổng quản ${lore.officeName} thi hành tránh thai cho ${c.rank} ${c.given} sau đêm thị tẩm.`);
          b.showToast(`🔴 Thị tẩm ${c.given} (Lệnh Bất Lưu — không giữ long chủng)!`, true);
          b.saveGame(); b.renderAll(); renderHub(true);
        }
      });
      document.querySelectorAll('[data-qr-susp]').forEach(btn => {
        btn.addEventListener('click', async () => {
          const c = b.getChar(selectedCardConsortId);
          const yrs = Number(btn.dataset.qrSusp) || 1;
          if (!c) return;
          const ok = await b.showRoyalConfirmModal({
            icon: '🚫',
            title: 'Triệt Thẻ Bài Thị Tẩm',
            message: `Gỡ thẻ bài của <strong>${b.escapeCloudHtml(c.rank)} ${b.escapeCloudHtml(c.name)}</strong> khỏi khay ${b.escapeCloudHtml(lore.officeName)} trong <strong>${yrs} năm</strong>?`,
            subtext: 'Trong thời gian bị triệt bài, phi tần vẫn đi thỉnh an nhưng không thể được lật thẻ thị tẩm.',
            confirmText: `🚫 Gỡ thẻ ${yrs} năm`,
            cancelText: 'Hủy bỏ',
            danger: true
          });
          if (!ok) return;
          c.cardSuspendedUntilYear = (st.year || 1) + yrs;
          c.favor = b.clamp((c.favor || 50) - 8);
          b.ensureHistory(c);
          c.history.push(`Năm ${st.year}: Bị Hoàng thượng triệt thẻ bài thị tẩm ${yrs} năm.`);
          addExtLog(`🚫 Triệt Thẻ Bài: Gỡ thẻ bài thị tẩm của ${c.rank} ${c.name} trong ${yrs} năm!`);
          b.showToast(`🚫 Đã gỡ thẻ bài của ${c.given} trong ${yrs} năm!`, true);
          b.saveGame(); b.renderAll(); renderHub(true);
        });
      });
      document.getElementById('qr-btn-card-restore')?.addEventListener('click', () => {
        const c = b.getChar(selectedCardConsortId);
        if (!c) return;
        c.cardSuspendedUntilYear = 0;
        addExtLog(`✅ Hoàng thượng khai ân khôi phục thẻ bài ${lore.officeName} cho ${c.rank} ${c.name}.`);
        b.showToast(`✅ Đã khôi phục thẻ bài cho ${c.given}!`, true);
        b.saveGame(); b.renderAll(); renderHub(true);
      });

      document.getElementById('qr-btn-dual-harmony')?.addEventListener('click', () => {
        if ((st.treasury || 0) < 35) return b.showToast('Ngân khố chưa đủ 35 lượng!', true);
        st.treasury -= 35;
        ext.dualDowagerHarmony = b.clamp((ext.dualDowagerHarmony || 60) + 12);
        st.prestige = b.clamp((st.prestige || 70) + 5);
        addExtLog(`🍵 Hoàng thượng tổ chức yến trà hòa giải Lưỡng Cung Thái Hậu (Hòa khí ${ext.dualDowagerHarmony}%, +5 Uy vọng).`);
        b.showToast(`🍵 Hòa khí Lưỡng Cung tăng lên ${ext.dualDowagerHarmony}%!`, true);
        b.saveGame(); b.renderAll(); renderHub(true);
      });
      document.querySelectorAll('[data-qr-kid]').forEach(btn => {
        btn.addEventListener('click', () => { selectedChildId = btn.dataset.qrKid; renderHub(true); });
      });
      document.querySelectorAll('[data-qr-set-foster]').forEach(btn => {
        btn.addEventListener('click', () => {
          const kid = b.getChar(selectedChildId);
          const fm = b.getChar(btn.dataset.qrSetFoster);
          if (!kid || !fm) return;
          kid.fosterMotherId = fm.id;
          kid.fosterAssignedYear = st.year || 1;
          b.ensureHistory(kid); b.ensureHistory(fm);
          kid.history.push(`Năm ${st.year}: Ký dưỡng dưới trướng ${fm.rank} ${fm.name}.`);
          fm.history.push(`Năm ${st.year}: Nhận dưỡng dục ${kid.rank} ${kid.name}.`);
          fm.prestige = b.clamp((fm.prestige || 60) + 6);
          addExtLog(`👶 Hạ chỉ ký dưỡng: Giao ${kid.rank} ${kid.given} cho ${fm.rank} ${fm.name} dưỡng dục!`);
          b.showToast(`👶 Đã giao ${kid.given} cho ${fm.given} dưỡng dục!`, true);
          b.saveGame(); b.renderAll(); renderHub(true);
        });
      });
      document.getElementById('qr-btn-visit-mom')?.addEventListener('click', () => {
        const kid = b.getChar(selectedChildId);
        const bm = kid && kid.motherId ? b.getChar(kid.motherId) : null;
        if (!kid || !bm) return;
        bm.favor = b.clamp((bm.favor || 50) + 6);
        addExtLog(`💐 Hoàng thượng ban đặc ân cho Sinh mẫu ${bm.rank} ${bm.given} được thăm ${kid.rank} ${kid.given} (+6 Sủng ái).`);
        b.showToast(`💐 ${bm.given} mừng rỡ rơi lệ khi được gặp con!`, true);
        b.saveGame(); b.renderAll(); renderHub(true);
      });
      document.getElementById('qr-btn-return-mom')?.addEventListener('click', () => {
        const kid = b.getChar(selectedChildId);
        if (!kid) return;
        kid.fosterMotherId = null;
        addExtLog(`🕊️ Khai ân giao trả ${kid.rank} ${kid.given} về cho Sinh mẫu tự tay chăm sóc.`);
        b.showToast(`🕊️ Đã trả ${kid.given} về cho Sinh mẫu!`, true);
        b.saveGame(); b.renderAll(); renderHub(true);
      });

      document.querySelectorAll('[data-qr-bn-pick]').forEach(btn => {
        btn.addEventListener('click', () => { selectedBannerConsortId = btn.dataset.qrBnPick; renderHub(true); });
      });
      document.getElementById('qr-btn-elevate-banner')?.addEventListener('click', async () => {
        const c = b.getChar(selectedBannerConsortId);
        if (!c || c.bannerTier === 'upper') return;
        if ((st.treasury || 0) < 60) return b.showToast('Ngân khố chưa đủ 60 lượng!', true);
        const newClan = elevateClanName(c.clan, lore);
        const newBanner = b.rand(qing ? BANNERS_UPPER : CLANS_UPPER);
        const ok = await b.showRoyalConfirmModal({
          icon: '🚩',
          title: `${lore.bannerElevateLabel} (${lore.upperBannerLabel})`,
          message: `Nâng gia tộc của <strong>${b.escapeCloudHtml(c.rank)} ${b.escapeCloudHtml(c.name)}</strong> lên <strong>${b.escapeCloudHtml(newBanner)}</strong>${qing ? ` và đổi họ thành <strong>${b.escapeCloudHtml(newClan)}</strong>` : ''}?`,
          subtext: 'Tiêu hao 60💰 • Gia tăng +18 Thế lực, +10 Uy vọng, +8 Sủng ái.',
          confirmText: `🚩 ${lore.bannerElevateLabel}`,
          cancelText: 'Hủy bỏ'
        });
        if (!ok) return;
        st.treasury -= 60;
        c.clan = newClan;
        c.name = b.fmtFemale ? b.fmtFemale(newClan, c.given) : `${newClan} (${c.given})`;
        c.bannerTier = 'upper';
        c.bannerName = newBanner;
        c.power = b.clamp((c.power || 60) + 18);
        c.prestige = b.clamp((c.prestige || 60) + 10);
        c.favor = b.clamp((c.favor || 60) + 8);
        b.ensureHistory(c);
        c.history.push(`Năm ${st.year}: Được Hoàng thượng ${lore.bannerElevateLabel} lên ${newBanner}.`);
        addExtLog(`🚩 Thánh chỉ ${lore.bannerElevateLabel}! Nâng tộc ${c.name} lên ${newBanner} (+18 Thế lực, +10 Uy vọng)!`);
        b.showToast(`🚩 Đã nâng gia tộc ${c.given} lên ${newBanner}!`, true);
        b.saveGame(); b.renderAll(); renderHub(true);
      });
      document.getElementById('qr-btn-home-visit')?.addEventListener('click', () => {
        const c = b.getChar(selectedBannerConsortId);
        if (!c) return;
        if ((st.treasury || 0) < 45) return b.showToast('Ngân khố chưa đủ 45 lượng!', true);
        st.treasury -= 45;
        c.lastHomeVisitYear = st.year;
        c.favor = b.clamp((c.favor || 60) + 12);
        c.prestige = b.clamp((c.prestige || 60) + 10);
        st.haremTension = b.clamp((st.haremTension || 30) - 6);
        b.ensureHistory(c);
        c.history.push(`Năm ${st.year}: Được ban đặc ân Tỉnh Thân đón mẫu thân vào cung hội ngộ.`);
        addExtLog(`🏡 Đặc ân Tỉnh Thân: ${c.rank} ${c.name} được đón mẫu thân vào cung thăm hỏi (+12 Sủng ái, +10 Uy vọng)!`);
        b.showToast(`🏡 Đã ban đặc ân Tỉnh Thân cho ${c.given}!`, true);
        b.saveGame(); b.renderAll(); renderHub(true);
      });

      document.querySelectorAll('[data-qr-nvp-fix]').forEach(btn => {
        btn.addEventListener('click', () => {
          const c = b.getChar(btn.dataset.qrNvpFix);
          if (!c) return;
          c.nvpCut = false;
          c.favor = b.clamp((c.favor || 35) + 8);
          st.prestige = b.clamp((st.prestige || 70) + 3);
          addExtLog(`⚖️ Hoàng thượng chấn chỉnh Nội Vụ Phủ, khôi phục than sưởi đầy đủ cho ${c.rank} ${c.name}.`);
          b.showToast(`⚖️ Đã chấn chỉnh Nội Vụ Phủ cho ${c.given}!`, true);
          b.saveGame(); b.renderAll(); renderHub(true);
        });
      });
      document.querySelectorAll('[data-qr-nvp-bribe]').forEach(btn => {
        btn.addEventListener('click', () => {
          const c = b.getChar(btn.dataset.qrNvpBribe);
          if (!c) return;
          if ((st.treasury || 0) < 20) return b.showToast('Không đủ 20 lượng!', true);
          st.treasury -= 20;
          c.nvpCut = false;
          addExtLog(`💰 ${c.rank} ${c.given} lén đút lót 20 lượng cho tổng quản Nội Vụ Phủ để nhận lại than hồng.`);
          b.showToast(`💰 Đã lo lót Nội Vụ Phủ cho ${c.given}!`, true);
          b.saveGame(); b.renderAll(); renderHub(true);
        });
      });
      document.querySelectorAll('[data-qr-vio-punish]').forEach(btn => {
        btn.addEventListener('click', () => {
          const c = b.getChar(btn.dataset.qrVioPunish);
          if (!c) return;
          const col = c.colorViolation;
          c.colorViolation = '';
          c.favor = b.clamp((c.favor || 50) - 10);
          c.prestige = b.clamp((c.prestige || 50) - 8);
          st.prestige = b.clamp((st.prestige || 70) + 4);
          addExtLog(`⚖️ Quở trách phạm chế: ${c.rank} ${c.name} bị phạt vì mặc vượt màu ${col} (-10 Sủng ái, +4 Uy vọng).`);
          b.showToast(`⚖️ Đã phạt ${c.given} tội phạm chế màu sắc!`, true);
          b.saveGame(); b.renderAll(); renderHub(true);
        });
      });
      document.querySelectorAll('[data-qr-vio-forgive]').forEach(btn => {
        btn.addEventListener('click', () => {
          const c = b.getChar(btn.dataset.qrVioForgive);
          if (!c) return;
          c.colorViolation = '';
          c.favor = b.clamp((c.favor || 50) + 6);
          addExtLog(`🕊️ Hoàng thượng khai ân tha lỗi phạm chế màu sắc cho ${c.rank} ${c.name} (+6 Sủng ái).`);
          b.showToast(`🕊️ Đã khai ân cho ${c.given}!`, true);
          b.saveGame(); b.renderAll(); renderHub(true);
        });
      });
      document.getElementById('qr-btn-refresh-maids')?.addEventListener('click', () => {
        ext.maids.push(createPalaceMaid(), createPalaceMaid());
        if (ext.maids.length > 8) ext.maids = ext.maids.slice(-8);
        b.saveGame(); renderHub(true);
        b.showToast('🌸 Đã tuyển thêm cung nữ vào Nội Đình!', true);
      });
      document.querySelectorAll('[data-qr-promote-maid]').forEach(btn => {
        btn.addEventListener('click', async () => {
          const mid = btn.dataset.qrPromoteMaid;
          const m = ext.maids.find(x => x.id === mid);
          if (!m) return;
          const firstRank = (b.getConsortRanks && b.getConsortRanks()[0]) || 'Đáp ứng';
          const ok = await b.showRoyalConfirmModal({
            icon: '🌸',
            title: 'Đặc Cách Nạp Cung Nữ Vào Hậu Cung',
            message: `Đặc cách nạp cung nữ <strong>${b.escapeCloudHtml(m.name)}</strong> (${m.age} tuổi • Nhan sắc ${m.beauty}) vào Hậu Cung với vị phân <strong>${firstRank}</strong>?`,
            confirmText: '🌸 Nạp vào Hậu Cung',
            cancelText: 'Hủy bỏ'
          });
          if (!ok) return;
          ext.maids = ext.maids.filter(x => x.id !== mid);
          const empNow = b.getEmperor ? b.getEmperor() : null;
          const newConsort = Object.assign({}, m, {
            id: b.uid('cons'), role: 'consort', rank: firstRank,
            favor: 65, prestige: 40, pregnant: false, confined: false,
            emperorId: empNow ? empNow.id : null,
            originalEmperorId: empNow ? empNow.id : null,
            history: [`Năm ${st.year}: Xuất thân cung nữ Nội Đình, được Hoàng thượng đặc cách nâng làm ${firstRank}.`]
          });
          st.characters.push(newConsort);
          addExtLog(`🌸 Nâng cung nữ ${newConsort.name} làm ${firstRank} nhập Lục Cung!`);
          b.showToast(`🌸 Đã nạp ${newConsort.given} làm ${firstRank}!`, true);
          b.saveGame(); b.renderAll(); renderHub(true);
        });
      });
      document.querySelectorAll('[data-qr-release-maid]').forEach(btn => {
        btn.addEventListener('click', () => {
          const mid = btn.dataset.qrReleaseMaid;
          const m = ext.maids.find(x => x.id === mid);
          if (!m) return;
          ext.maids = ext.maids.filter(x => x.id !== mid);
          st.morale = b.clamp((st.morale || 70) + 4);
          addExtLog(`🕊️ Phóng cung xuất giá: Ban bạc hồi hương cho cung nữ ${m.name} (25 tuổi) xuất cung thành thân (+4 Dân tâm).`);
          b.showToast(`🕊️ Đã phóng cung cho ${m.given} (+4 Dân tâm)!`, true);
          b.saveGame(); b.renderAll(); renderHub(true);
        });
      });

      document.querySelectorAll('[data-qr-spot]').forEach(btn => {
        btn.addEventListener('click', (e) => { e.stopPropagation(); extSelectedSpotId = btn.dataset.qrSpot; renderHub(true); });
      });
      document.querySelectorAll('[data-qr-trip-pick]').forEach(btn => {
        btn.addEventListener('click', () => {
          const cid = btn.dataset.qrTripPick;
          if (extSelectedTripIds.includes(cid)) extSelectedTripIds = extSelectedTripIds.filter(x => x !== cid);
          else if (extSelectedTripIds.length < 5) extSelectedTripIds.push(cid);
          else { b.showToast('Tối đa chỉ chọn 5 phi tần đi theo giá!', true); return; }
          renderHub(true);
        });
      });
      document.getElementById('qr-btn-go-summer')?.addEventListener('click', () => {
        if (ext.lastSummerYear === st.year || !extSelectedTripIds.length) return;
        if ((st.treasury || 0) < 55) return b.showToast('Ngân khố chưa đủ 55 lượng!', true);
        st.treasury -= 55;
        ext.lastSummerYear = st.year;
        const spot = spots.find(s => s.id === extSelectedSpotId) || spots[0];
        const picked = extSelectedTripIds.map(id => b.getChar(id)).filter(Boolean);
        picked.forEach(c => {
          c.favor = b.clamp((c.favor || 60) + 12);
          c.prestige = b.clamp((c.prestige || 60) + 8);
          b.ensureHistory(c);
          c.history.push(`Năm ${st.year}: Theo giá Hoàng thượng đến ${spot.name} (+12 Sủng ái).`);
        });
        const leftBehind = consorts.filter(c => !extSelectedTripIds.includes(c.id) && !c.confined);
        if (leftBehind.length) st.haremTension = b.clamp((st.haremTension || 30) + 8);
        if (spot.id === 'mulan_camp') st.military = b.clamp((st.military || 70) + 6);
        else st.prestige = b.clamp((st.prestige || 70) + 6);
        addExtLog(`🏕️ Khởi giá ${spot.name}! Mang theo ${picked.map(x => x.given).join(', ')} (+12 Sủng ái${spot.id === 'mulan_camp' ? ', +6 Quân sự' : ', +6 Uy vọng'}).`);
        b.showToast(`🏕️ Khởi giá ${spot.name} thành công!`, true);
        b.saveGame(); b.renderAll(); renderHub(true);
      });

      document.getElementById('qr-btn-silk-rite')?.addEventListener('click', () => {
        if (!empress || ext.lastSilkRiteYear === st.year) return;
        ext.lastSilkRiteYear = st.year;
        st.treasury = (st.treasury || 0) + 90;
        empress.prestige = b.clamp((empress.prestige || 75) + 8);
        st.haremTension = b.clamp((st.haremTension || 30) - 6);
        b.ensureHistory(empress);
        empress.history.push(`Năm ${st.year}: Chủ trì Lễ Thân Tàm hái dâu tế Tàm Thần (+90💰 Quốc khố).`);
        addExtLog(`🌿 Lễ Thân Tàm mùa xuân: Hoàng hậu ${empress.name} dẫn đầu lục cung hái dâu nuôi tằm (+90💰, +8 Uy vọng)!`);
        b.showToast('🌿 Lễ Thân Tàm đại cát (+90💰)!', true);
        b.saveGame(); b.renderAll(); renderHub(true);
      });

      document.getElementById('qr-btn-kunning')?.addEventListener('click', async () => {
        if (!empress || ext.kunningWeddingDoneByReign[st.reign]) return;
        const ok = await b.showRoyalConfirmModal({
          icon: '🏮',
          title: `${lore.weddingTitle} (Đặc Quyền Nguyên Hậu)`,
          message: `Cử hành Đại Hôn rước kiệu phượng cho Nguyên Hậu <strong>${b.escapeCloudHtml(empress.name)}</strong> đi qua <strong>${b.escapeCloudHtml(lore.weddingGate)}</strong> &amp; hợp cẩn 3 đêm tại <strong>${b.escapeCloudHtml(lore.empressPalace)}</strong>?`,
          subtext: 'Chỉ Nguyên Hậu đầu tiên của mỗi triều mới có đặc quyền này (-80💰 • +20 Uy vọng Hoàng hậu • +15 Uy vọng Triều đình • +10 Dân tâm).',
          confirmText: `🏮 Cử ${lore.weddingTitle}`,
          cancelText: 'Để sau'
        });
        if (!ok) return;
        if ((st.treasury || 0) < 80) return b.showToast('Ngân khố chưa đủ 80 lượng!', true);
        st.treasury -= 80;
        ext.kunningWeddingDoneByReign[st.reign] = { empressId: empress.id, empressName: empress.name, year: st.year };
        empress.isOriginalKunningEmpress = true;
        empress.prestige = b.clamp((empress.prestige || 80) + 20);
        empress.favor = b.clamp((empress.favor || 75) + 15);
        st.prestige = b.clamp((st.prestige || 75) + 15);
        st.morale = b.clamp((st.morale || 70) + 10);
        b.ensureHistory(empress);
        empress.history.push(`Năm ${st.year}: Đặc quyền Nguyên Hậu — rước kiệu qua ${lore.weddingGate}, cử Đại Hôn tại ${lore.empressPalace}.`);
        addExtLog(`🏮 ${lore.weddingTitle}! Nguyên Hậu ${empress.name} rước phượng liễn qua ${lore.weddingGate}, thiên hạ chung vui (+15 Uy vọng, +10 Dân tâm)!`);
        b.showToast(`🏮 ${lore.weddingTitle} của Nguyên Hậu ${empress.given} viên mãn!`, true);
        b.saveGame(); b.renderAll(); renderHub(true);
      });
    }

    renderHub(false);
  }

  function onInit() {
    ensureExtState();
    if (window.HTGP_EMP && typeof window.HTGP_EMP.onInit === 'function') window.HTGP_EMP.onInit();
    const b1 = document.getElementById('btn-qing-rules-court');
    if (b1 && !b1._qrBound) { b1._qrBound = true; b1.addEventListener('click', () => openQingRulesHub('kinhsu')); }
    const b2 = document.getElementById('btn-qing-rules-harem');
    if (b2 && !b2._qrBound) { b2._qrBound = true; b2.addEventListener('click', () => openQingRulesHub('kinhsu')); }
    const e1 = document.getElementById('btn-emperor-hall-court');
    if (e1 && !e1._empBound) { e1._empBound = true; e1.addEventListener('click', () => window.HTGP_EMP && window.HTGP_EMP.openHub('memorials')); }
    const e2 = document.getElementById('btn-emperor-hall-aud');
    if (e2 && !e2._empBound) { e2._empBound = true; e2.addEventListener('click', () => window.HTGP_EMP && window.HTGP_EMP.openHub('memorials')); }
  }

  window.HTGP_EXT = {
    version: '3.2',
    openHub: openQingRulesHub,
    openEmperorHub: (tab) => window.HTGP_EMP && window.HTGP_EMP.openHub(tab),
    getSecretHeir: () => (window.HTGP_EMP && typeof window.HTGP_EMP.getSecretHeir === 'function' ? window.HTGP_EMP.getSecretHeir() : null),
    isCardSuspended,
    onChildBorn,
    onEmperorAscend: (newEmp, oldEmp) => {
      onEmperorAscend(newEmp, oldEmp);
      if (window.HTGP_EMP && typeof window.HTGP_EMP.onEmperorAscend === 'function') window.HTGP_EMP.onEmperorAscend(newEmp, oldEmp);
    },
    onNextYear: (isAuto) => {
      onNextYear(isAuto);
      if (window.HTGP_EMP && typeof window.HTGP_EMP.onNextYear === 'function') window.HTGP_EMP.onNextYear(isAuto);
    },
    onInit
  };

  if (document.readyState !== 'loading') {
    setTimeout(onInit, 0);
  }
})();

// ============================================================================
// HỆ THỐNG ĐẾ VƯƠNG TRỊ QUỐC: CHÍNH ĐIỆN NGỰ PHÊ (HTGP_EMP v3.2 — ĐỒNG BỘ 10 TRIỀU ĐẠI)
// 1. Long Án Ngự Phê • 2. Ty Mật Vụ (Bản Đồ Kinh Thành Đêm) • 3. Long Thể & Phong Cách
// 4. Đại Công Trình Thịnh Thế (Bản Đồ Kỳ Quan) • 5. Lập Trữ Mật (Chính Đại Quang Minh)
// ============================================================================
(function () {
  'use strict';

  const B = () => window.HTGP_BRIDGE || {};

  const DEFAULT_PROJECTS = [
    { id: 'canal',   icon: '🌊', name: 'Kênh Vận Hà',     x: 295, y: 485, steps: 5, costPerStep: 110, buffText: '+65💰/năm vĩnh viễn' },
    { id: 'wall',    icon: '🧱', name: 'Trường Thành',    x: 335, y: 185, steps: 5, costPerStep: 120, buffText: '+4⚔️/năm & vững biên ải' },
    { id: 'library', icon: '📚', name: 'Tứ Khố Toàn Thư', x: 865, y: 215, steps: 4, costPerStep: 95,  buffText: '+6👑/năm & thêm hiền tài' },
    { id: 'garden',  icon: '🏯', name: 'Viên Minh Viên',  x: 885, y: 490, steps: 5, costPerStep: 115, buffText: '+3 Sủng lục cung & -6 Sóng ngầm' }
  ];

  function getLore() {
    const b = B();
    const l = (b.getDynastyLore && b.getDynastyLore()) || null;
    if (l) return l;
    return {
      vn: false, key: 'qing', palaceName: 'Dưỡng Tâm Điện', capitalName: 'Kinh Đô', capitalShort: 'KINH ĐÔ',
      spyAgency: 'Cẩm Y Vệ', prisonShort: 'Thiên Lao',
      grandProjects: DEFAULT_PROJECTS,
      memorialRegions: ['Hà Đạo', 'Giang Nam', 'Tây Bắc', 'Kinh Kỳ', 'Lưỡng Hoài', 'Sơn Đông']
    };
  }
  function getGrandProjects(lore) {
    const l = lore || getLore();
    return (Array.isArray(l.grandProjects) && l.grandProjects.length === 4) ? l.grandProjects : DEFAULT_PROJECTS;
  }

  const MEMORIAL_TEMPLATES = [
    {
      title: 'Tu Sửa Đê Điều Mùa Lũ',
      regIdx: 0,
      isFake: false,
      summary: 'Đê Đông rạn nứt — xin 55💰 gia cố giữ mùa màng.',
      approveFx: { treasury: -55, morale: 10, prestige: 4 },
      rejectFx:  { morale: -8 },
      msgApprove: 'Đê vững mùa bội thu (+10🙏, +4👑)',
      msgReject:  'Ruộng ngập nhẹ (-8🙏)'
    },
    {
      title: 'Báo Được Mùa Xin Giảm Thuế',
      regIdx: 1,
      isFake: true,
      clue: 'Báo được mùa lớn nhưng lại xin giảm 40💰 tiền thuế!',
      summary: 'Khải báo được mùa, xin giữ lại 40💰 phí vận chuyển.',
      approveFx: { treasury: -40, morale: -4 },
      rejectFx:  { prestige: 3 },
      exposeSilver: 145,
      msgApprove: 'Bị quan ăn bớt bạc thuế (-40💰, -4🙏)',
      msgReject:  'Chặn đứng sớ gian (+3👑)'
    },
    {
      title: 'Cấp Quân Lương Biên Ải',
      regIdx: 2,
      isFake: false,
      summary: 'Đông rét — xin 50💰 bổ sung áo bông & lương thảo.',
      approveFx: { treasury: -50, military: 9, prestige: 4 },
      rejectFx:  { military: -6 },
      msgApprove: 'Sĩ khí biên ải tăng cao (+9⚔️, +4👑)',
      msgReject:  'Thiếu quân nhu (-6⚔️)'
    },
    {
      title: 'Đàn Hặc Đồng Liêu Kho Muối',
      regIdx: 3,
      isFake: true,
      clue: 'Không có tang vật, chỉ đòi chiếm quyền giữ kho muối!',
      summary: 'Tố đồng liêu nhận hối lộ, xin giao kho muối cho thần.',
      approveFx: { morale: -5, prestige: -6 },
      rejectFx:  { prestige: 4 },
      exposeSilver: 120,
      msgApprove: 'Xử oan quan thanh liêm (-6👑)',
      msgReject:  'Bác bỏ vu khống (+4👑)'
    },
    {
      title: 'Mở Kho Muối Bình Ổn Giá',
      regIdx: 4,
      isFake: false,
      summary: 'Mở kho dự trữ hạ giá muối & thu thuế phụ +75💰.',
      approveFx: { treasury: 75, morale: 8, prestige: 4 },
      rejectFx:  { morale: -6 },
      msgApprove: 'Giá ổn định, thu +75💰 (+8🙏)',
      msgReject:  'Giá muối tăng cao (-6🙏)'
    },
    {
      title: 'Xây Hành Cung Nghỉ Mát',
      regIdx: 5,
      isFake: true,
      clue: 'Kê giá gỗ đá cao gấp 3 lần thị trường!',
      summary: 'Xin chi 90💰 dựng trạm nghỉ xa hoa đón thánh giá.',
      approveFx: { treasury: -90, morale: -7 },
      rejectFx:  { morale: 5, prestige: 5 },
      exposeSilver: 175,
      msgApprove: 'Hao ngân khố vì đội giá (-90💰, -7🙏)',
      msgReject:  'Dân khen cần kiệm (+5🙏, +5👑)'
    }
  ];

  const EMP_STYLES = [
    { key: 'benevolent', icon: '🌾', name: 'Nhân Quân',   color: '#10B981', buff: '+Dân tâm' },
    { key: 'iron',       icon: '⚔️', name: 'Thiết Huyết', color: '#DC2626', buff: '+Quân sự' },
    { key: 'romantic',   icon: '🌸', name: 'Phong Lưu',   color: '#EC4899', buff: '+Sủng ái' },
    { key: 'daoist',     icon: '🔥', name: 'Tu Đạo',      color: '#F59E0B', buff: '+Long Thể' }
  ];

  const SPY_MAP_SLOTS = [
    { x: 250, y: 185, label: 'Phủ Tây Bắc' },
    { x: 930, y: 185, label: 'Phủ Đông Bắc' },
    { x: 185, y: 375, label: 'Phủ Tây Môn' },
    { x: 995, y: 375, label: 'Phủ Đông Môn' },
    { x: 270, y: 550, label: 'Phủ Nam Thành' },
    { x: 910, y: 550, label: 'Phủ Chu Tước' }
  ];

  let monMapState = { s: 0.62, x: 0, y: 0 };
  let monMapCtrl = null;
  let spyMapState = { s: 0.62, x: 0, y: 0 };
  let spyMapCtrl = null;
  let lastCultMode = 'archery';
  let lastFundedId = '';

  function ensureEmpState() {
    const b = B();
    const st = b.getState ? b.getState() : null;
    if (!st) return null;
    const lore = getLore();
    const projects = getGrandProjects(lore);
    const regions = Array.isArray(lore.memorialRegions) ? lore.memorialRegions : ['Hà Đạo', 'Giang Nam', 'Tây Bắc', 'Kinh Kỳ', 'Lưỡng Hoài', 'Sơn Đông'];
    if (!st.emperorExt || typeof st.emperorExt !== 'object') {
      st.emperorExt = {
        memorialsYear: 0, memorials: [], spyData: {},
        styleXp: { benevolent: 15, iron: 15, romantic: 10, daoist: 5 },
        health: 88, alchemyCount: 0, lastCultivateYear: 0,
        projects: {}, goldenAgeUnlocked: false,
        secretHeirId: null, secretHeirReign: '', secretTrialYear: 0
      };
    }
    const e = st.emperorExt;
    if (!Array.isArray(e.memorials)) e.memorials = [];
    if (!e.spyData || typeof e.spyData !== 'object') e.spyData = {};
    if (!e.styleXp || typeof e.styleXp !== 'object') e.styleXp = { benevolent: 15, iron: 15, romantic: 10, daoist: 5 };
    if (typeof e.health !== 'number') e.health = 88;
    if (typeof e.alchemyCount !== 'number') e.alchemyCount = 0;
    if (!e.projects || typeof e.projects !== 'object') e.projects = {};
    projects.forEach(gp => {
      if (!e.projects[gp.id]) e.projects[gp.id] = { progress: 0, done: false, doneYear: 0, doneReign: '' };
    });

    if (e.memorialsYear !== st.year || e.memorials.length === 0 || e._memDynKey !== lore.key) {
      e.memorialsYear = st.year;
      e._memDynKey = lore.key;
      const mins = (b.getMinisters && b.getMinisters()) || [];
      const shuffled = MEMORIAL_TEMPLATES.slice().sort(() => Math.random() - 0.5).slice(0, 4);
      e.memorials = shuffled.map((tpl, idx) => {
        const sender = mins.length ? mins[idx % mins.length] : null;
        const regName = regions[tpl.regIdx % regions.length] || 'Kinh Kỳ';
        return {
          id: `mem_${st.year}_${idx}`,
          title: tpl.title, region: regName, summary: tpl.summary, clue: tpl.clue || '',
          isFake: Boolean(tpl.isFake),
          senderId: sender ? sender.id : '',
          senderName: sender ? `${sender.rank} ${sender.given || sender.name}` : `Trấn Thủ ${regName}`,
          approveFx: tpl.approveFx, rejectFx: tpl.rejectFx,
          exposeSilver: tpl.exposeSilver || 130,
          msgApprove: tpl.msgApprove, msgReject: tpl.msgReject,
          seal: '', resultText: ''
        };
      });
    }
    return e;
  }

  function getDominantStyle(e) {
    const xp = (e && e.styleXp) || {};
    let best = EMP_STYLES[0], maxV = -1;
    EMP_STYLES.forEach(s => { const v = xp[s.key] || 0; if (v > maxV) { maxV = v; best = s; } });
    return best;
  }

  function getSecretHeir() {
    const b = B();
    const e = ensureEmpState();
    if (!e || !e.secretHeirId || !b.getChar) return null;
    const p = b.getChar(e.secretHeirId);
    if (!p || !p.alive || p.role !== 'prince') { e.secretHeirId = null; return null; }
    return p;
  }

  function fxChipsHtml(fx) {
    if (!fx) return '';
    const chips = [];
    if (fx.treasury) chips.push(`<span class="px-1.5 py-0.5 rounded-full text-[9.5px] font-extrabold ${fx.treasury > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-900'}">${fx.treasury > 0 ? '+' : ''}${fx.treasury}💰</span>`);
    if (fx.morale)   chips.push(`<span class="px-1.5 py-0.5 rounded-full text-[9.5px] font-extrabold ${fx.morale > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}">${fx.morale > 0 ? '+' : ''}${fx.morale}🙏</span>`);
    if (fx.military) chips.push(`<span class="px-1.5 py-0.5 rounded-full text-[9.5px] font-extrabold ${fx.military > 0 ? 'bg-blue-100 text-blue-800' : 'bg-red-100 text-red-800'}">${fx.military > 0 ? '+' : ''}${fx.military}⚔️</span>`);
    if (fx.prestige) chips.push(`<span class="px-1.5 py-0.5 rounded-full text-[9.5px] font-extrabold ${fx.prestige > 0 ? 'bg-purple-100 text-purple-800' : 'bg-red-100 text-red-800'}">${fx.prestige > 0 ? '+' : ''}${fx.prestige}👑</span>`);
    return chips.join('');
  }

  function stampMemorial(memId, action, silent = false) {
    const b = B();
    const st = b.getState ? b.getState() : null;
    const e = ensureEmpState();
    if (!st || !e) return;
    const m = e.memorials.find(x => x.id === memId);
    if (!m || m.seal) return;

    const applyFx = (fx) => {
      if (!fx) return;
      if (fx.treasury) st.treasury = Math.max(0, (st.treasury || 0) + fx.treasury);
      if (fx.morale)   st.morale = b.clamp((st.morale || 70) + fx.morale);
      if (fx.military) st.military = b.clamp((st.military || 70) + fx.military);
      if (fx.prestige) st.prestige = b.clamp((st.prestige || 70) + fx.prestige);
    };

    if (action === 'approve') {
      m.seal = 'CHUẨN TẤU'; applyFx(m.approveFx);
      e.styleXp.benevolent = (e.styleXp.benevolent || 0) + (m.isFake ? 0 : 6);
      m.resultText = m.msgApprove;
      if (b.addLog) b.addLog(`📜 Ngự phê [Chuẩn Tấu] "${m.title}": ${m.msgApprove}`);
    } else if (action === 'reject') {
      m.seal = 'BÁC BỎ'; applyFx(m.rejectFx);
      e.styleXp.iron = (e.styleXp.iron || 0) + 4;
      m.resultText = m.msgReject;
      if (b.addLog) b.addLog(`📜 Ngự phê [Bác Bỏ] "${m.title}": ${m.msgReject}`);
    } else if (action === 'investigate') {
      m.seal = 'MẬT TRA'; e.styleXp.iron = (e.styleXp.iron || 0) + 7;
      if (m.isFake) {
        st.treasury = (st.treasury || 0) + m.exposeSilver;
        st.prestige = b.clamp((st.prestige || 70) + 6);
        if (m.senderId) {
          if (!e.spyData[m.senderId]) e.spyData[m.senderId] = { evidence: 0, intel: '' };
          e.spyData[m.senderId].evidence = Math.min(100, (e.spyData[m.senderId].evidence || 0) + 35);
          e.spyData[m.senderId].intel = `Gian dối trong sớ "${m.title}"!`;
        }
        m.resultText = `🎯 Lật tẩy sớ giả! Truy thu +${m.exposeSilver}💰, +6👑 & +35% chứng cứ mật vụ!`;
        if (b.addLog) b.addLog(`🔍 Mật tra Long Án: Lật tẩy "${m.title}", truy thu +${m.exposeSilver}💰!`);
      } else {
        st.morale = b.clamp((st.morale || 70) + 3);
        m.resultText = `✅ Tấu chương trung thực (+3🙏).`;
      }
    } else if (action === 'hold') {
      m.seal = 'LƯU TRUNG'; st.prestige = b.clamp((st.prestige || 70) + 2);
      m.resultText = '📥 Đã giữ sớ lại Long Án (+2👑).';
    }

    if (!silent) {
      b.saveGame(); b.renderAll();
      b.showToast(`📜 Đã đóng ấn son [${m.seal}]!`, true);
    }
  }

  // ---- SVG 1: Bàn Long Án Hoàng Đế (Bình phong rồng • Nến son • Ngọc Tỷ • Sớ Ngự Phê) ----
  function buildDeskBannerSvg(sealText, palaceName) {
    const b = B();
    return `<svg viewBox="0 0 600 124" class="w-full rounded-xl border-2 border-[#C9A24B]" style="display:block;background:radial-gradient(circle at 50% 25%, #7F1D1D 0%, #3E0909 68%, #220505 100%);">
      <!-- Bình phong chạm rồng mây sau Long Án -->
      <rect x="12" y="10" width="576" height="104" rx="8" fill="none" stroke="#D4A93F" stroke-width="1.6" opacity="0.72"/>
      <g stroke="#FACC15" stroke-width="1" opacity="0.22">
        <line x1="120" y1="10" x2="120" y2="78"/><line x1="210" y1="10" x2="210" y2="78"/>
        <line x1="390" y1="10" x2="390" y2="78"/><line x1="480" y1="10" x2="480" y2="78"/>
      </g>
      <!-- Bàn Long Án gỗ trắc chạm vàng -->
      <rect x="26" y="76" width="548" height="34" rx="5" fill="#7C2D12" stroke="#F5D67F" stroke-width="2"/>
      <line x1="36" y1="84" x2="564" y2="84" stroke="#FACC15" stroke-width="1" opacity="0.45"/>
      <!-- Đôi nến son & quầng sáng ấm -->
      <g transform="translate(64,68)">
        <circle cx="0" cy="-26" r="18" fill="#F59E0B" opacity="0.22"/>
        <rect x="-5.5" y="-22" width="11" height="28" rx="2" fill="#DC2626" stroke="#FEF08A" stroke-width="1.1"/>
        <path class="bh-flame" d="M0,-38 Q6.5,-27 0,-22 Q-6.5,-27 0,-38 Z" fill="#FDE047"/>
      </g>
      <g transform="translate(536,68)">
        <circle cx="0" cy="-26" r="18" fill="#F59E0B" opacity="0.22"/>
        <rect x="-5.5" y="-22" width="11" height="28" rx="2" fill="#DC2626" stroke="#FEF08A" stroke-width="1.1"/>
        <path class="bh-flame" d="M0,-38 Q6.5,-27 0,-22 Q-6.5,-27 0,-38 Z" fill="#FDE047"/>
      </g>
      <!-- Ngọc Tỷ Hoàng Kim -->
      <g transform="translate(134,68)">
        <rect x="-20" y="-8" width="40" height="17" rx="3" fill="#EAB308" stroke="#FEF9C3" stroke-width="1.5"/>
        <path d="M-12,-8 Q0,-24 12,-8 Z" fill="#FACC15" stroke="#92400E" stroke-width="1.2"/>
        <text x="0" y="4" text-anchor="middle" font-size="8" font-weight="800" fill="#7F1D1D">NGỌC TỶ</text>
      </g>
      <!-- Nghiên mực son & Ngự Bút -->
      <g transform="translate(466,70)">
        <ellipse cx="0" cy="0" rx="23" ry="9.5" fill="#1C1917" stroke="#A8A29E" stroke-width="1.4"/>
        <ellipse cx="0" cy="-1" rx="15" ry="5.5" fill="#DC2626"/>
        <line x1="-18" y1="-17" x2="28" y2="-6" stroke="#D97706" stroke-width="3.4" stroke-linecap="round"/>
      </g>
      <!-- Hoành phi Chính Điện & Cuộn Sớ Mật Chiết -->
      <rect x="172" y="14" width="256" height="32" rx="16" fill="#5C0E0E" stroke="#FACC15" stroke-width="2.2"/>
      <text x="300" y="35" text-anchor="middle" font-family="Georgia,serif" font-size="12.5" font-weight="800" fill="#FEF08A">📜 LONG ÁN • ${b.escapeCloudHtml((palaceName || 'CHÍNH ĐIỆN').toUpperCase())}</text>
      <rect x="210" y="55" width="180" height="39" rx="4" fill="#FFF7DF" stroke="#B45309" stroke-width="1.8"/>
      <line x1="226" y1="67" x2="374" y2="67" stroke="#92400E" stroke-width="1.5" opacity="0.5"/>
      <line x1="226" y1="78" x2="344" y2="78" stroke="#92400E" stroke-width="1.5" opacity="0.5"/>
      ${sealText ? `<rect x="316" y="60" width="66" height="23" rx="3" fill="#FFF1F2" stroke="#DC2626" stroke-width="2.2"/><text x="349" y="75" text-anchor="middle" font-size="8.5" font-weight="900" fill="#B91C1C">${b.escapeCloudHtml(sealText)}</text>` : ''}
    </svg>`;
  }

  // ---- SVG 2: Bản Đồ Mật Vụ Kinh Thành Đêm (Tường thành • Hào nước • Phủ đệ • Radar • Tổng đàn) ----
  function buildSpyMapSvg(targets, e, selSpyId, lore) {
    const b = B();
    const l = lore || getLore();
    const lines = targets.slice(0, 6).map((t, idx) => {
      const sl = SPY_MAP_SLOTS[idx];
      const ev = (e.spyData[t.id] && e.spyData[t.id].evidence) || 0;
      const isSel = t.id === selSpyId;
      return `<line x1="590" y1="340" x2="${sl.x}" y2="${sl.y}" stroke="${ev >= 70 ? '#EF4444' : (isSel ? '#FACC15' : '#94A3B8')}" stroke-width="${isSel || ev >= 70 ? 3.6 : 2}" stroke-dasharray="10 7" opacity="${isSel || ev > 0 ? 0.94 : 0.48}"/>`;
    }).join('');
    const mansion = (x, y, lbl) => `<g transform="translate(${x},${y})">
      <rect x="-86" y="-56" width="172" height="112" rx="10" fill="#231917" stroke="#6B4F3B" stroke-width="2"/>
      <rect x="-76" y="-46" width="152" height="92" rx="6" fill="#2D211E" stroke="#47352A" stroke-width="1.2"/>
      <path d="M-82,-48 Q0,-76 82,-48 Z" fill="#450A0A" stroke="#C9A24B" stroke-width="1.5"/>
      <circle cx="-68" cy="-38" r="4" fill="#F97316" opacity="0.85"/><circle cx="68" cy="-38" r="4" fill="#F97316" opacity="0.85"/>
      <rect x="-46" y="72" width="92" height="17" rx="8" fill="#180E10" stroke="#A88A52" stroke-width="1" opacity="0.92"/>
      <text x="0" y="84" text-anchor="middle" font-size="9.5" font-weight="800" fill="#FDE68A">${lbl}</text>
    </g>`;

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1180 680" width="1180" height="680" style="position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;">
      <defs>
        <radialGradient id="spyBg" cx="50%" cy="50%" r="62%">
          <stop offset="0%" stop-color="#3E1919"/>
          <stop offset="55%" stop-color="#1E1415"/>
          <stop offset="100%" stop-color="#0E0B0E"/>
        </radialGradient>
      </defs>
      <rect width="1180" height="680" fill="url(#spyBg)"/>
      <!-- Hào nước hộ thành bao quanh Kinh Thành Đêm -->
      <rect x="24" y="24" width="1132" height="632" rx="18" fill="none" stroke="#0C4A6E" stroke-width="20" opacity="0.65"/>
      <rect x="40" y="40" width="1100" height="600" rx="12" fill="none" stroke="#78716C" stroke-width="8"/>
      <rect x="40" y="40" width="1100" height="600" rx="12" fill="none" stroke="#C9A24B" stroke-width="1.6" opacity="0.6"/>
      <!-- 4 chòi canh góc thành & 4 cổng thành -->
      <rect x="26" y="26" width="32" height="32" rx="5" fill="#450A0A" stroke="#FACC15" stroke-width="1.6"/>
      <rect x="1122" y="26" width="32" height="32" rx="5" fill="#450A0A" stroke="#FACC15" stroke-width="1.6"/>
      <rect x="26" y="622" width="32" height="32" rx="5" fill="#450A0A" stroke="#FACC15" stroke-width="1.6"/>
      <rect x="1122" y="622" width="32" height="32" rx="5" fill="#450A0A" stroke="#FACC15" stroke-width="1.6"/>
      <!-- Đại lộ chữ thập & phố phường đêm -->
      <path d="M40,340 H1140 M590,40 V640" stroke="#44352C" stroke-width="26" opacity="0.72"/>
      <path d="M40,340 H1140 M590,40 V640" stroke="#785B46" stroke-width="2" stroke-dasharray="12 10" opacity="0.55"/>
      <g stroke="#574338" stroke-width="1.4" opacity="0.4">
        <path d="M40,185 H1140 M40,545 H1140 M250,40 V640 M930,40 V640"/>
      </g>
      <!-- Trăng lưỡi liềm trên góc trời đêm -->
      <g transform="translate(1075,88)">
        <circle cx="0" cy="0" r="18" fill="#FEF08A" opacity="0.88"/>
        <circle cx="7" cy="-4" r="16" fill="#171013"/>
      </g>
      <!-- Khung kiến trúc 6 phủ đệ quan viên -->
      ${SPY_MAP_SLOTS.map(s => mansion(s.x, s.y, s.label)).join('')}
      <!-- Vòng radar do thám mật vụ -->
      <circle cx="590" cy="340" r="145" fill="none" stroke="#EF4444" stroke-width="1.8" stroke-dasharray="8 7" opacity="0.45"/>
      <circle cx="590" cy="340" r="285" fill="none" stroke="#FACC15" stroke-width="1.4" stroke-dasharray="6 10" opacity="0.32"/>
      ${lines}
      <!-- Đèn lồng đỏ phát sáng dọc phố đêm -->
      <g fill="#F97316" opacity="0.78">
        ${[390, 480, 700, 790].map(lx => `<circle cx="${lx}" cy="322" r="4"/><circle cx="${lx}" cy="358" r="4"/>`).join('')}
      </g>
      <!-- Tổng Đàn Mật Vụ trung tâm -->
      <g transform="translate(590,340)">
        <circle cx="0" cy="0" r="95" fill="#DC2626" opacity="0.12"/>
        <rect x="-86" y="-46" width="172" height="92" rx="12" fill="#450A0A" stroke="#FACC15" stroke-width="3"/>
        <polygon points="-102,-40 0,-80 102,-40" fill="#991B1B" stroke="#FEF08A" stroke-width="2.2"/>
        <text x="0" y="-6" text-anchor="middle" font-size="22">🕵️</text>
        <text x="0" y="18" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="800" fill="#FEF08A">${b.escapeCloudHtml(l.spyAgency.toUpperCase())}</text>
        <text x="0" y="34" text-anchor="middle" font-size="9.5" font-weight="700" fill="#FCA5A5">Tổng Đàn • ${b.escapeCloudHtml(l.capitalShort)}</text>
      </g>
      <rect x="330" y="14" width="520" height="36" rx="18" fill="#450A0A" stroke="#FACC15" stroke-width="2.2"/>
      <text x="590" y="37" text-anchor="middle" font-family="Georgia,serif" font-size="13.5" font-weight="800" fill="#FEF08A">🕵️ ${b.escapeCloudHtml(l.spyAgency.toUpperCase())} • BẢN ĐỒ PHỦ ĐỆ ${b.escapeCloudHtml(l.capitalShort)}</text>
    </svg>`;
  }

  // ---- SVG 3: Cảnh Minh Họa Tu Dưỡng Long Thể ----
  function buildCultivateSceneSvg(mode, hp, alcCnt) {
    if (mode === 'alchemy') {
      return `<svg viewBox="0 0 600 135" class="w-full rounded-xl border-2 border-[#C9A24B]" style="display:block;background:radial-gradient(circle at 50% 60%, #5C190F 0%, #1C0705 100%);">
        <circle cx="300" cy="70" r="64" fill="#EA580C" opacity="0.24"/>
        <g transform="translate(300,76)">
          <path class="bh-smoke" d="M-10,-46 Q-24,-72 0,-92 M10,-46 Q24,-72 0,-92" fill="none" stroke="#FEF08A" stroke-width="3.2" opacity="0.7"/>
          <ellipse cx="0" cy="20" rx="50" ry="13" fill="#F97316" opacity="0.68"/>
          <path class="bh-flame" d="M-26,18 Q-12,-6 0,14 Q12,-10 26,18 Z" fill="#FACC15"/>
          <line x1="-22" y1="12" x2="-28" y2="28" stroke="#78350F" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="22" y1="12" x2="28" y2="28" stroke="#78350F" stroke-width="4.5" stroke-linecap="round"/>
          <ellipse cx="0" cy="-6" rx="36" ry="26" fill="#92400E" stroke="#FACC15" stroke-width="2.6"/>
          <ellipse cx="0" cy="-26" rx="25" ry="7" fill="#B45309" stroke="#FEF08A" stroke-width="1.8"/>
          <text x="0" y="-2" text-anchor="middle" font-size="11" font-weight="800" fill="#FEF08A">ĐAN LÔ</text>
        </g>
        <text x="115" y="56" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FDE68A">🔥 Luyện Đan Dưỡng Sinh</text>
        <text x="115" y="76" text-anchor="middle" font-size="10" fill="#FCA5A5">Đã dùng: ${alcCnt} viên ${alcCnt >= 3 ? '(⚠️ Nguy cơ độc)' : '(An toàn)'}</text>
        <text x="485" y="64" text-anchor="middle" font-size="12" font-weight="800" fill="#86EFAC">❤️ Long Thể: ${hp}/100</text>
      </svg>`;
    }
    if (mode === 'study') {
      return `<svg viewBox="0 0 600 135" class="w-full rounded-xl border-2 border-[#C9A24B]" style="display:block;background:linear-gradient(180deg,#5C1414 0%,#300808 100%);">
        <rect x="172" y="16" width="256" height="102" rx="6" fill="#FFF8E7" stroke="#D4A93F" stroke-width="3"/>
        <rect x="180" y="23" width="240" height="88" rx="3" fill="none" stroke="#C9A24B" stroke-width="1"/>
        <text x="300" y="60" text-anchor="middle" font-family="Georgia,serif" font-size="21" font-weight="800" fill="#8B1E1E">THIÊN HẠ THÁI BÌNH</text>
        <text x="300" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#765840">🖌️ Ngự Bút Thư Pháp • Soi Thấu Mật Chiết</text>
        <g transform="translate(82,76)"><rect x="-26" y="-36" width="52" height="66" rx="4" fill="#7C2D12" stroke="#FACC15" stroke-width="1.8"/><text x="0" y="6" text-anchor="middle" font-size="22">📚</text></g>
        <g transform="translate(518,76)"><rect x="-26" y="-36" width="52" height="66" rx="4" fill="#7C2D12" stroke="#FACC15" stroke-width="1.8"/><text x="0" y="6" text-anchor="middle" font-size="22">🏮</text></g>
      </svg>`;
    }
    return `<svg viewBox="0 0 600 135" class="w-full rounded-xl border-2 border-[#C9A24B]" style="display:block;background:linear-gradient(180deg,#86EFAC 0%,#4ADE80 48%,#15803D 100%);">
      <rect width="600" height="58" fill="#BAE6FD"/>
      <circle cx="525" cy="24" r="14" fill="#FEF08A" opacity="0.9"/>
      <path d="M0,58 Q140,20 280,54 T600,46 L600,66 L0,66 Z" fill="#4D7C0F" opacity="0.68"/>
      <g transform="translate(468,74)">
        <line x1="-16" y1="34" x2="-6" y2="-4" stroke="#78350F" stroke-width="3.5"/><line x1="16" y1="34" x2="6" y2="-4" stroke="#78350F" stroke-width="3.5"/>
        <circle cx="0" cy="0" r="30" fill="#FFFDF8" stroke="#991B1B" stroke-width="3"/>
        <circle cx="0" cy="0" r="20" fill="#DC2626"/>
        <circle cx="0" cy="0" r="9" fill="#FACC15"/>
        <line x1="-26" y1="-12" x2="0" y2="0" stroke="#78350F" stroke-width="3.2"/>
        <polygon points="-28,-14 -20,-12 -24,-6" fill="#EF4444"/>
      </g>
      <rect x="36" y="70" width="246" height="46" rx="12" fill="rgba(69,10,10,0.9)" stroke="#FACC15" stroke-width="2"/>
      <text x="159" y="91" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="800" fill="#FEF08A">🏹 THAO TRƯỜNG KỴ XẠ</text>
      <text x="159" y="107" text-anchor="middle" font-size="10" fill="#FFFDF5">Rèn Võ Nghệ • Củng Cố Long Thể</text>
    </svg>`;
  }

  // ---- SVG 4: Bản Đồ Đại Công Trình Thịnh Thế (Kỳ Quan Nâng Cấp Theo Tiến Độ + Đồng Bộ 10 Triều Đại) ----
  function buildGrandProjectsMapSvg(e, projects, lore) {
    const b = B();
    const l = lore || getLore();
    const pine = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
      <rect x="-2" y="1" width="4" height="8" fill="#5C3A21"/>
      <polygon points="0,-22 -12,-4 12,-4" fill="#166534"/><polygon points="0,-13 -14,4 14,4" fill="#228B4E"/>
    </g>`;
    const drawSite = (gp) => {
      const p = e.projects[gp.id] || { progress: 0, done: false };
      const pct = Math.min(100, Math.round((p.progress / gp.steps) * 100));
      const glow = p.done ? '<circle cx="0" cy="-6" r="64" fill="#FACC15" opacity="0.22"/><circle cx="0" cy="-6" r="64" fill="none" stroke="#FACC15" stroke-width="2.6" stroke-dasharray="7 5"/>' : '';
      if (gp.id === 'canal') {
        return `<g transform="translate(${gp.x},${gp.y})">${glow}
          <path d="M-128,22 Q-42,-30 42,14 T132,-12" fill="none" stroke="#DFCA9C" stroke-width="42" stroke-linecap="round"/>
          <path d="M-128,22 Q-42,-30 42,14 T132,-12" fill="none" stroke="${p.done ? '#0EA5E9' : (pct > 0 ? '#38BDF8' : '#94A3B8')}" stroke-width="${p.done ? 28 : 20}" stroke-linecap="round"/>
          ${pct > 0 ? '<path d="M-116,20 Q-40,-26 40,12 T122,-10" fill="none" stroke="#E0F2FE" stroke-width="3" stroke-dasharray="14 12" opacity="0.88"/>' : ''}
          ${p.done ? '<g transform="translate(22,-10)"><g class="tour-boat-bob"><path d="M-20,6 L20,6 L14,15 L-14,15 Z" fill="#7C2D12" stroke="#FACC15" stroke-width="1.2"/><path d="M0,-24 Q18,-10 13,6 L0,6 Z" fill="#FFFDF5" stroke="#C9A24B" stroke-width="1.3"/></g></g>' : ''}
        </g>`;
      }
      if (gp.id === 'wall') {
        return `<g transform="translate(${gp.x},${gp.y})">${glow}
          <path d="M-130,22 L-48,-18 L48,-14 L130,20" fill="none" stroke="${p.done ? '#57534E' : '#A8A29E'}" stroke-width="${p.done ? 22 : 13}" stroke-linecap="round"/>
          <rect x="-60" y="-40" width="26" height="32" rx="2" fill="${pct >= 34 ? '#991B1B' : '#78716C'}" stroke="#FACC15" stroke-width="1.8"/>
          <rect x="34" y="-36" width="26" height="32" rx="2" fill="${p.done ? '#991B1B' : '#78716C'}" stroke="#FACC15" stroke-width="1.8"/>
          ${p.done ? '<line x1="-47" y1="-40" x2="-47" y2="-62" stroke="#FEF08A" stroke-width="2.2"/><polygon points="-47,-62 -26,-55 -47,-48" fill="#DC2626"/>' : ''}
        </g>`;
      }
      if (gp.id === 'library') {
        return `<g transform="translate(${gp.x},${gp.y})">${glow}
          <rect x="-52" y="-14" width="104" height="42" rx="4" fill="${pct >= 34 ? '#991B1B' : '#9CA3AF'}" stroke="#FACC15" stroke-width="2.2"/>
          <polygon points="-64,-12 0,-48 64,-12" fill="${p.done ? '#EAB308' : '#B45309'}" stroke="#FEF08A" stroke-width="2"/>
          ${p.done ? '<polygon points="-42,-28 0,-60 42,-28" fill="#FACC15" stroke="#FEF9C3" stroke-width="1.8"/>' : ''}
        </g>`;
      }
      return `<g transform="translate(${gp.x},${gp.y})">${glow}
        <ellipse cx="0" cy="18" rx="82" ry="36" fill="#38BDF8" stroke="#BAE6FD" stroke-width="3.5" opacity="${pct > 0 ? 0.94 : 0.45}"/>
        <rect x="-34" y="-16" width="68" height="32" rx="4" fill="${pct >= 34 ? '#B91C1C' : '#9CA3AF'}" stroke="#FEF08A" stroke-width="2"/>
        <polygon points="-48,-14 0,-44 48,-14" fill="${p.done ? '#F59E0B' : '#D97706'}" stroke="#FEF9C3" stroke-width="2"/>
        ${p.done ? '<circle cx="-56" cy="-6" r="12" fill="#F472B6"/><circle cx="56" cy="-4" r="12" fill="#FB7185"/>' : ''}
      </g>`;
    };

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1180 680" width="1180" height="680" style="position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;">
      <defs>
        <linearGradient id="gpBg2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#D7EBC0"/><stop offset="50%" stop-color="#B6D892"/><stop offset="100%" stop-color="#8AB967"/>
        </linearGradient>
      </defs>
      <rect width="1180" height="680" fill="url(#gpBg2)"/>
      <path d="M0,132 Q180,34 360,112 T760,88 T1180,114 L1180,0 L0,0 Z" fill="#467A56" opacity="0.52"/>
      <path d="M0,162 Q240,86 480,144 T960,122 T1180,145 L1180,175 L0,175 Z" fill="#63986B" opacity="0.38"/>
      <g class="emp-cloud" opacity="0.65"><ellipse cx="195" cy="76" rx="46" ry="13" fill="#FFFDF8"/><ellipse cx="975" cy="84" rx="52" ry="14" fill="#FFFDF8"/></g>
      <!-- Đại lộ Hoàng Đạo tỏa từ Kinh Đô ra 4 Đại Công Trình -->
      <path d="M590,340 L295,485 M590,340 L335,185 M590,340 L865,215 M590,340 L885,490" stroke="#EAD8B4" stroke-width="15" stroke-linecap="round"/>
      <path d="M590,340 L295,485 M590,340 L335,185 M590,340 L865,215 M590,340 L885,490" stroke="#B45309" stroke-width="2.2" stroke-dasharray="10 8" opacity="0.72"/>
      ${pine(115, 290, 1.2)}${pine(145, 345, 1.05)}${pine(1045, 310, 1.2)}${pine(1080, 365, 1.05)}
      ${pine(510, 180, 0.95)}${pine(670, 175, 0.95)}${pine(520, 560, 1.0)}${pine(660, 565, 1.0)}
      <!-- Kinh Đô Trung Tâm -->
      <g transform="translate(590,340)">
        <ellipse cx="0" cy="40" rx="88" ry="19" fill="#1E293B" opacity="0.22"/>
        <rect x="-82" y="-38" width="164" height="78" rx="10" fill="#7F1D1D" stroke="#FACC15" stroke-width="3"/>
        <polygon points="-94,-32 0,-74 94,-32" fill="#D97706" stroke="#FEF08A" stroke-width="2.4"/>
        <polygon points="-62,-50 0,-82 62,-50" fill="#B45309" stroke="#FEF08A" stroke-width="1.8"/>
        <text x="0" y="6" text-anchor="middle" font-family="Georgia,serif" font-size="12.5" font-weight="800" fill="#FEF08A">🏯 ${b.escapeCloudHtml(l.capitalShort)}</text>
      </g>
      ${projects.map(drawSite).join('')}
      <rect x="330" y="16" width="520" height="36" rx="18" fill="#5C0E0E" stroke="#FACC15" stroke-width="2.4"/>
      <text x="590" y="39" text-anchor="middle" font-family="Georgia,serif" font-size="13.5" font-weight="800" fill="#FEF08A">🏛️ ĐẠI CÔNG TRÌNH &amp; DI SẢN • ${b.escapeCloudHtml(l.capitalShort)}</text>
    </svg>`;
  }

  // ---- SVG 5: Chính Điện & Biển Chính Đại Quang Minh ----
  function buildPlaqueStageHtml(secretHeir, b, emp, lore) {
    const l = lore || getLore();
    const displayPerson = secretHeir || emp;
    return `
      <div class="relative rounded-xl overflow-hidden border-2 border-[#C9A24B]" style="background:radial-gradient(circle at 50% 25%, #6B1111 0%, #240505 100%);">
        <svg viewBox="0 0 580 148" class="w-full" style="display:block;">
          <defs>
            <linearGradient id="plGold2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#FEF9C3"/><stop offset="50%" stop-color="#FACC15"/><stop offset="100%" stop-color="#B45309"/>
            </linearGradient>
          </defs>
          <!-- Màn gấm & Đôi cột rồng son hai bên -->
          <path d="M40,0 L120,0 Q95,55 40,96 Z" fill="#991B1B" opacity="0.7" stroke="#FACC15" stroke-width="1.5"/>
          <path d="M540,0 L460,0 Q485,55 540,96 Z" fill="#991B1B" opacity="0.7" stroke="#FACC15" stroke-width="1.5"/>
          <rect x="16" y="0" width="26" height="148" fill="#7F1D1D" stroke="#D4A93F" stroke-width="1.8"/>
          <rect x="538" y="0" width="26" height="148" fill="#7F1D1D" stroke="#D4A93F" stroke-width="1.8"/>
          <g class="${secretHeir ? 'emp-plaque-glow' : ''}">
            <rect x="72" y="18" width="436" height="72" rx="8" fill="#7F1D1D" stroke="url(#plGold2)" stroke-width="4"/>
            <rect x="82" y="26" width="416" height="56" rx="4" fill="none" stroke="#FEF08A" stroke-width="1.2" opacity="0.75"/>
            <text x="290" y="62" text-anchor="middle" font-family="Georgia,serif" font-size="22.5" font-weight="800" fill="#FEF08A" letter-spacing="3.5">CHÍNH ĐẠI QUANG MINH</text>
          </g>
          <!-- Hộp Mật Chiếu Hoàng Kim -->
          <rect x="196" y="102" width="188" height="32" rx="8" fill="${secretHeir ? '#CA8A04' : '#3F3F46'}" stroke="#FEF08A" stroke-width="1.8"/>
          <text x="290" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFDF5">${secretHeir ? '🔒 HỘP MẬT CHIẾU ĐÃ KHÓA' : '⬜ CHƯA ĐẶT MẬT CHIẾU'}</text>
        </svg>
        ${displayPerson ? `
          <div class="flex items-center justify-between gap-2.5 px-3 py-2 bg-[#2B0606]/95 border-t border-[#C9A24B]/60">
            <div class="flex items-center gap-2.5 min-w-0">
              <div class="portrait-box ${secretHeir ? 'crown-prince-box' : 'emperor-box'} w-11 h-11 shrink-0">${b.generatePortraitSVG(displayPerson)}</div>
              <div class="text-left min-w-0">
                <div class="text-[9.5px] font-bold text-[#FDE68A] uppercase tracking-wider truncate">${secretHeir ? `Mật định kế vị tại ${b.escapeCloudHtml(l.palaceName)}` : `Ngự tiền ${b.escapeCloudHtml(l.palaceName)} • Chưa niêm phong`}</div>
                <div class="font-royal text-xs sm:text-sm font-extrabold text-[#FEF08A] truncate">👑 ${b.escapeCloudHtml(displayPerson.name)} (${displayPerson.age} tuổi)</div>
              </div>
            </div>
            ${typeof renderAutoPillHtml === 'function' ? renderAutoPillHtml('autoSecretHeir', 'Tự lập trữ') : ''}
          </div>
        ` : ''}
      </div>
    `;
  }

  function openEmperorHallHub(initialTab = 'memorials') {
    const b = B();
    const st = b.getState ? b.getState() : null;
    const e = ensureEmpState();
    if (!st || !e) return;

    let curTab = initialTab || 'memorials';
    let selMemId = (e.memorials[0] && e.memorials[0].id) || '';
    let selSpyId = '';
    let selProjId = 'canal';

    function renderEmpHub(keepMapPos = false) {
      const lore = getLore();
      const projects = getGrandProjects(lore);
      const emp = b.getEmperor ? b.getEmperor() : null;
      const mins = b.getMinisters ? b.getMinisters() : [];
      const bros = b.getRoyalBrothers ? b.getRoyalBrothers() : [];
      const princes = (b.getChildren ? b.getChildren() : []).filter(c => c.alive && c.role === 'prince');
      const dynName = (b.getCurrentDynastyName && b.getCurrentDynastyName()) || 'Hoàng Triều';
      const palaceName = lore.palaceName || (b.getCurrentPalaceName && b.getCurrentPalaceName()) || 'Chính Điện';

      const pendingMemCnt = e.memorials.filter(m => !m.seal).length;
      const tabs = [
        { k: 'memorials', l: `📜 Mật Chiết${pendingMemCnt ? ` (${pendingMemCnt})` : ''}` },
        { k: 'spy',       l: '🕵️ Ty Mật Vụ' },
        { k: 'cultivate', l: '🧠 Long Thể' },
        { k: 'projects',  l: '🏛️ Công Trình' },
        { k: 'plaque',    l: '🏮 Lập Trữ Mật' }
      ];

      let bodyHtml = '';

      // ==================== TAB 1: LONG ÁN NGỰ PHÊ ====================
      if (curTab === 'memorials') {
        if (!e.memorials.some(m => m.id === selMemId)) selMemId = (e.memorials[0] && e.memorials[0].id) || '';
        const curM = e.memorials.find(m => m.id === selMemId) || null;
        const senderObj = (curM && curM.senderId && b.getChar) ? b.getChar(curM.senderId) : null;
        const intellectBonus = (e.styleXp.benevolent || 0) >= 35 || (e.styleXp.iron || 0) >= 35;

        bodyHtml = `
          <div class="space-y-2.5">
            ${buildDeskBannerSvg(curM ? curM.seal : '', palaceName)}
            <div class="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FFF8EB] border border-[#C9A24B] p-1.5 px-2.5 text-xs">
              <div class="flex items-center gap-2 min-w-0">
                ${emp ? `<div class="portrait-box emperor-box w-8 h-8 shrink-0" style="border-width:1.5px;">${b.generatePortraitSVG(emp)}</div>` : ''}
                <span class="font-royal font-extrabold text-[#8B1E1E] truncate">📜 Sớ Tấu Năm ${st.year} (${pendingMemCnt} chờ phê)</span>
              </div>
              ${typeof renderAutoPillHtml === 'function' ? renderAutoPillHtml('autoSecretMemorials', 'Tự ngự phê') : ''}
            </div>

            <div data-keep-scroll="emp-mem-list" class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
              ${e.memorials.map(m => {
                const sObj = (m.senderId && b.getChar) ? b.getChar(m.senderId) : null;
                return `
                  <button type="button" data-emp-mem="${m.id}" class="flex items-center gap-2 p-1.5 pr-2.5 rounded-xl border shrink-0 text-left transition ${m.id === selMemId ? 'border-2 border-[#8B1E1E] bg-[#FFF3DA]' : 'border-[#DFCFAF] bg-[#FAF5EB] hover:border-[#8B1E1E]'}">
                    <div class="portrait-box w-9 h-9 shrink-0" style="border-radius:0.55rem;">${sObj ? b.generatePortraitSVG(sObj) : '📜'}</div>
                    <div class="min-w-0 max-w-[140px]">
                      <div class="text-[10.5px] font-extrabold text-[#3A2618] truncate">${b.escapeCloudHtml(m.title)}</div>
                      <div class="text-[9px] font-bold ${m.seal ? 'text-red-700' : 'text-amber-800'}">${m.seal || '⏳ Chờ phê'} • ${b.escapeCloudHtml(m.region)}</div>
                    </div>
                  </button>
                `;
              }).join('')}
            </div>

            ${curM ? `
              <div class="royal-section-card border-[#C9A24B] bg-[#FFFBF0] space-y-2.5">
                <div class="flex items-center gap-2.5">
                  <div class="portrait-box w-14 h-14 shrink-0">${senderObj ? b.generatePortraitSVG(senderObj) : (emp ? b.generatePortraitSVG(emp) : '📜')}</div>
                  <div class="min-w-0 flex-1 space-y-0.5">
                    <div class="flex items-center justify-between gap-1.5">
                      <span class="font-royal font-extrabold text-sm text-[#8B1E1E] truncate">${b.escapeCloudHtml(curM.title)}</span>
                      ${curM.seal ? `<span class="emp-seal-stamp shrink-0">${b.escapeCloudHtml(curM.seal)}</span>` : ''}
                    </div>
                    <div class="text-[10.5px] font-bold text-[#765840] truncate">${b.escapeCloudHtml(curM.senderName)} • ${b.escapeCloudHtml(curM.region)}</div>
                    <div class="text-xs text-[#3A2618]">“${b.escapeCloudHtml(curM.summary)}”</div>
                  </div>
                </div>

                ${!curM.seal ? `
                  <div class="flex flex-wrap items-center gap-1.5 bg-white/85 px-2.5 py-1.5 rounded-xl border border-[#E5D5B5]">
                    <span class="text-[10px] font-bold text-[#765840]">Nếu chuẩn:</span>${fxChipsHtml(curM.approveFx)}
                    <span class="text-[10px] font-bold text-[#765840] ml-1">Nếu bác:</span>${fxChipsHtml(curM.rejectFx)}
                  </div>
                ` : ''}

                ${intellectBonus && curM.isFake && !curM.seal ? `
                  <div class="text-[10.5px] font-extrabold text-amber-950 bg-amber-100 border border-amber-400 rounded-xl px-2.5 py-1.5 emp-build-flash">💡 Điểm nghi vấn: ${b.escapeCloudHtml(curM.clue)}</div>
                ` : ''}

                ${curM.seal ? `
                  <div class="text-xs font-extrabold text-[#8B1E1E] bg-[#FFF3DA] border border-[#C9A24B] rounded-xl p-2 text-center">${b.escapeCloudHtml(curM.resultText)}</div>
                ` : `
                  <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    <button type="button" data-emp-seal="approve" class="btn-primary py-2 rounded-xl text-[11px]">🔴 Chuẩn Tấu</button>
                    <button type="button" data-emp-seal="reject" class="btn-danger py-2 rounded-xl text-[11px]">✖️ Bác Bỏ</button>
                    <button type="button" data-emp-seal="investigate" class="btn-gold py-2 rounded-xl text-[11px]">🔍 Mật Tra</button>
                    <button type="button" data-emp-seal="hold" class="btn-soft py-2 rounded-xl text-[11px]">📥 Lưu Trung</button>
                  </div>
                `}
              </div>
            ` : ''}
          </div>
        `;
      }

      // ==================== TAB 2: TY MẬT VỤ (BẢN ĐỒ KINH THÀNH ĐÊM FULL-HEIGHT) ====================
      else if (curTab === 'spy') {
        const targets = [...mins, ...bros].filter(c => c && c.alive && !c.inPrison);
        const mapTargets = targets.slice(0, 6);
        if (!targets.some(t => t.id === selSpyId)) selSpyId = (targets[0] && targets[0].id) || '';
        const curT = targets.find(t => t.id === selSpyId) || null;
        const sd = curT ? (e.spyData[curT.id] || { evidence: 0, intel: '' }) : null;

        bodyHtml = `
          <div class="flex flex-wrap items-center justify-between gap-1.5 bg-[#FFF8EB] border border-[#C9A24B] rounded-xl p-1.5 text-xs shrink-0">
            <div class="flex items-center gap-1">
              <button id="emp-spy-zout" type="button" class="btn-soft px-2 py-0.5 rounded-lg text-xs">−</button>
              <span id="emp-spy-zlbl" class="text-[10.5px] font-bold text-[#8B1E1E] min-w-[34px] text-center">62%</span>
              <button id="emp-spy-zin" type="button" class="btn-soft px-2 py-0.5 rounded-lg text-xs">+</button>
              <button id="emp-spy-zrst" type="button" class="btn-gold px-2 py-0.5 rounded-lg text-[10px]">Đặt lại</button>
            </div>
            <div class="flex items-center gap-1.5">
              ${typeof renderAutoPillHtml === 'function' ? renderAutoPillHtml('autoImperialSpy', 'Tự mật tra') : ''}
              <span class="px-2 py-0.5 rounded-full bg-[#EFE3CE] text-[#8B1E1E] text-[10px] font-bold">🕵️ ${mapTargets.length} phủ đệ</span>
            </div>
          </div>

          <div id="emp-spy-vp" class="tree-viewport manor-viewport">
            <div id="emp-spy-cv" class="emp-spy-map-canvas">
              ${buildSpyMapSvg(mapTargets, e, selSpyId, lore)}
              ${mapTargets.map((t, idx) => {
                const sl = SPY_MAP_SLOTS[idx];
                const ev = (e.spyData[t.id] && e.spyData[t.id].evidence) || 0;
                const ready = ev >= 70;
                return `
                  <button type="button" data-emp-spy-pick="${t.id}" class="emp-spy-node ${t.id === selSpyId ? 'selected' : ''} ${ready ? 'ready emp-spy-pulse' : ''}" style="left:${sl.x}px; top:${sl.y}px;">
                    <div class="portrait-box w-12 h-12 shrink-0">${b.generatePortraitSVG(t)}</div>
                    <div class="text-[10px] font-extrabold text-[#FEF08A] whitespace-nowrap">${b.escapeCloudHtml(t.given || t.name)}</div>
                    <div class="w-full h-1.5 rounded-full bg-black/50 overflow-hidden"><div class="h-full ${ready ? 'bg-red-500' : 'bg-amber-400'}" style="width:${ev}%"></div></div>
                    <div class="text-[8.5px] font-bold ${ready ? 'text-red-300' : 'text-amber-200'}">${ready ? '⚔️ ĐỦ CHỨNG CỨ' : `Chứng cứ ${ev}%`}</div>
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          ${curT ? `
            <div class="rounded-xl border-2 border-[#C9A24B] bg-[#FFF9EC] p-2 shrink-0 space-y-2 text-xs">
              <div class="flex items-center gap-2.5">
                <div class="portrait-box w-12 h-12 shrink-0 ${sd.evidence >= 70 ? 'emp-spy-pulse' : ''}">${b.generatePortraitSVG(curT)}</div>
                <div class="min-w-0 flex-1 space-y-1">
                  <div class="flex items-center justify-between gap-1">
                    <span class="font-royal font-extrabold text-xs sm:text-sm text-[#8B1E1E] truncate">${b.escapeCloudHtml(curT.rank)} ${b.escapeCloudHtml(curT.name)}</span>
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${sd.evidence >= 70 ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-900'}">${sd.evidence || 0}%</span>
                  </div>
                  <div class="w-full h-1.5 rounded-full bg-[#E8DAC0] overflow-hidden"><div class="h-full ${sd.evidence >= 70 ? 'bg-red-600' : 'bg-amber-600'}" style="width:${sd.evidence || 0}%"></div></div>
                  <div class="text-[10px] font-semibold text-[#5C4634] truncate">${sd.intel ? `👁️ ${b.escapeCloudHtml(sd.intel)}` : `🕵️ Phái ${b.escapeCloudHtml(lore.spyAgency)} do thám phủ đệ`}</div>
                </div>
              </div>
              <div class="grid grid-cols-2 gap-1.5">
                <button type="button" id="emp-btn-spy-track" class="btn-gold py-1.5 rounded-xl text-[11px]">🕵️ Phái Mật Thám (-25💰)</button>
                <button type="button" id="emp-btn-spy-raid" class="btn-primary py-1.5 rounded-xl text-[11px]" ${(sd.evidence || 0) < 70 ? 'disabled style="opacity:0.45"' : ''}>⚔️ Tịch Biên &amp; ${b.escapeCloudHtml(lore.prisonShort)}</button>
              </div>
            </div>
          ` : ''}
        `;
      }

      // ==================== TAB 3: LONG THỂ & PHONG CÁCH ====================
      else if (curTab === 'cultivate') {
        const dom = getDominantStyle(e);
        const doneThisYear = e.lastCultivateYear === st.year;
        const hp = Math.max(10, Math.min(100, Math.round(e.health || 85)));

        bodyHtml = `
          <div class="space-y-2.5">
            ${buildCultivateSceneSvg(lastCultMode, hp, e.alchemyCount || 0)}

            <div class="royal-section-card border-[#C9A24B] flex items-center gap-3">
              <div class="portrait-box emperor-box emp-style-aura-${dom.key} w-16 h-16 shrink-0">${emp ? b.generatePortraitSVG(emp) : '👑'}</div>
              <div class="min-w-0 flex-1 space-y-1">
                <div class="flex flex-wrap items-center justify-between gap-1">
                  <span class="font-royal font-extrabold text-sm text-[#8B1E1E] truncate">${emp ? b.escapeCloudHtml(emp.name) : 'Hoàng Thượng'}</span>
                  <div class="flex items-center gap-1">
                    ${typeof renderAutoPillHtml === 'function' ? renderAutoPillHtml('autoEmperorCultivate', 'Tự tu dưỡng') : ''}
                    <span class="px-2 py-0.5 rounded-full bg-[#8B1E1E] text-[#FFEBA8] border border-[#C9A24B] text-[10px] font-extrabold shrink-0">${dom.icon} ${dom.name}</span>
                  </div>
                </div>
                <div class="flex items-center justify-between text-[10.5px] font-bold text-[#5C4634]">
                  <span>❤️ Long Thể: ${hp}/100</span>
                  <span>🔥 Đan dược: ${e.alchemyCount || 0}/3</span>
                </div>
                <div class="w-full h-2 rounded-full bg-[#E8DAC0] overflow-hidden"><div class="h-full ${hp >= 60 ? 'bg-emerald-600' : 'bg-red-600'}" style="width:${hp}%"></div></div>
              </div>
            </div>

            <div class="grid grid-cols-4 gap-1.5">
              ${EMP_STYLES.map(s => {
                const v = Math.min(100, e.styleXp[s.key] || 0);
                return `
                  <div class="royal-section-card !p-2 text-center space-y-1 ${dom.key === s.key ? 'border-2 border-[#8B1E1E] bg-[#FFF8EB]' : ''}">
                    <div class="text-base leading-none">${s.icon}</div>
                    <div class="text-[10.5px] font-extrabold text-[#8B1E1E] truncate">${s.name}</div>
                    <div class="w-full h-1.5 rounded-full bg-[#E8DAC0] overflow-hidden"><div class="h-full" style="width:${v}%;background:${s.color};"></div></div>
                    <div class="text-[9px] font-bold text-[#5C4634]">${s.buff}</div>
                  </div>
                `;
              }).join('')}
            </div>

            <div class="grid grid-cols-3 gap-1.5">
              <button type="button" data-emp-cult="archery" class="btn-primary py-2.5 px-1.5 rounded-xl text-[10.5px]" ${doneThisYear ? 'disabled style="opacity:0.45"' : ''}>🏹 Kỵ Xạ<div class="text-[9px] font-normal">+5⚔️ +6❤️</div></button>
              <button type="button" data-emp-cult="study" class="btn-gold py-2.5 px-1.5 rounded-xl text-[10.5px]" ${doneThisYear ? 'disabled style="opacity:0.45"' : ''}>🖌️ Thư Pháp<div class="text-[9px] font-normal">+6👑 Soi Sớ</div></button>
              <button type="button" data-emp-cult="alchemy" class="btn-soft py-2.5 px-1.5 rounded-xl text-[10.5px] ${!doneThisYear ? 'emp-furnace-glow' : ''}" ${doneThisYear ? 'disabled style="opacity:0.45"' : ''}>🔥 Luyện Đan<div class="text-[9px] font-normal text-[#8B1E1E]">-40💰 +10❤️</div></button>
            </div>
          </div>
        `;
      }

      // ==================== TAB 4: BẢN ĐỒ ĐẠI CÔNG TRÌNH (FULL-HEIGHT + CHÂN DUNG) ====================
      else if (curTab === 'projects') {
        const curGp = projects.find(g => g.id === selProjId) || projects[0];
        const curP = e.projects[curGp.id] || { progress: 0, done: false };
        const doneCount = projects.filter(g => e.projects[g.id] && e.projects[g.id].done).length;
        const chiefArch = mins.find(m => m.ministerSide === 'civil') || emp;

        bodyHtml = `
          <div class="flex flex-wrap items-center justify-between gap-1.5 bg-[#FFF8EB] border border-[#C9A24B] rounded-xl p-1.5 text-xs shrink-0">
            <div class="flex items-center gap-1">
              <button id="emp-mp-zout" type="button" class="btn-soft px-2 py-0.5 rounded-lg text-xs">−</button>
              <span id="emp-mp-zlbl" class="text-[10.5px] font-bold text-[#8B1E1E] min-w-[34px] text-center">62%</span>
              <button id="emp-mp-zin" type="button" class="btn-soft px-2 py-0.5 rounded-lg text-xs">+</button>
              <button id="emp-mp-zrst" type="button" class="btn-gold px-2 py-0.5 rounded-lg text-[10px]">Đặt lại</button>
            </div>
            <div class="flex items-center gap-1.5">
              ${typeof renderAutoPillHtml === 'function' ? renderAutoPillHtml('autoGrandProjects', 'Tự rót vốn') : ''}
              <span class="px-2 py-0.5 rounded-full bg-[#EFE3CE] text-[#8B1E1E] text-[10px] font-extrabold">🏛️ ${doneCount}/${projects.length}${e.goldenAgeUnlocked ? ' ✨Thịnh Thế' : ''}</span>
            </div>
          </div>

          <div id="emp-mp-vp" class="tree-viewport manor-viewport">
            <div id="emp-mp-cv" class="emp-monument-canvas">
              ${buildGrandProjectsMapSvg(e, projects, lore)}
              ${projects.map(gp => {
                const pr = e.projects[gp.id] || { progress: 0, done: false };
                const pct = Math.min(100, Math.round((pr.progress / gp.steps) * 100));
                return `
                  <button type="button" data-emp-proj="${gp.id}" class="tour-spot-btn ${gp.id === selProjId ? 'selected' : ''} ${lastFundedId === gp.id ? 'emp-build-flash' : ''}" style="left:${gp.x}px; top:${gp.y}px;">
                    <div class="text-base leading-none">${gp.icon}</div>
                    <div class="text-[10px] font-extrabold text-[#8B1E1E] whitespace-nowrap">${b.escapeCloudHtml(gp.name)}</div>
                    <div class="w-full h-1.5 rounded-full bg-[#E8DAC0] overflow-hidden"><div class="h-full ${pr.done ? 'bg-emerald-600' : 'bg-amber-600'}" style="width:${pct}%"></div></div>
                    <div class="text-[8.5px] font-bold ${pr.done ? 'text-emerald-700' : 'text-[#5C4634]'}">${pr.done ? '✨ Hoàn mỹ' : `${pr.progress}/${gp.steps}`}</div>
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <div class="rounded-xl border-2 border-[#C9A24B] bg-[#FFF9EC] p-2 shrink-0 space-y-2 text-xs">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2 min-w-0 flex-1">
                ${chiefArch ? `<div class="portrait-box ${chiefArch.role === 'emperor' ? 'emperor-box' : ''} w-11 h-11 shrink-0">${b.generatePortraitSVG(chiefArch)}</div>` : ''}
                <div class="min-w-0 flex-1 space-y-0.5">
                  <div class="font-royal font-extrabold text-xs sm:text-sm text-[#8B1E1E] truncate">${curGp.icon} ${b.escapeCloudHtml(curGp.name)} (${curP.progress}/${curGp.steps})</div>
                  <div class="text-[10.5px] font-bold text-emerald-800 truncate">${b.escapeCloudHtml(curGp.buffText)}</div>
                  <div class="w-full h-1.5 rounded-full bg-[#E8DAC0] overflow-hidden"><div class="h-full ${curP.done ? 'bg-emerald-600' : 'bg-[#B45309]'}" style="width:${Math.min(100, Math.round((curP.progress / curGp.steps) * 100))}%"></div></div>
                </div>
              </div>
              <button type="button" id="emp-btn-fund-proj" class="${curP.done ? 'btn-soft' : 'btn-primary'} px-3.5 py-2 rounded-xl text-[11px] shrink-0" ${curP.done ? 'disabled style="opacity:0.55"' : ''}>
                ${curP.done ? '✨ Đã Xong' : `🏗️ Rót Vốn (-${curGp.costPerStep}💰)`}
              </button>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              ${projects.map(gp => {
                const pr = e.projects[gp.id] || { progress: 0, done: false };
                return `
                  <button type="button" data-emp-proj="${gp.id}" class="rounded-lg border px-2 py-1 text-left text-[10px] font-bold transition ${gp.id === selProjId ? 'border-2 border-[#8B1E1E] bg-[#FFF2D2] text-[#8B1E1E]' : 'border-[#DFCFAF] bg-white text-[#5C4634]'}">
                    <div class="truncate">${gp.icon} ${b.escapeCloudHtml(gp.name)}</div>
                    <div class="text-[9px] ${pr.done ? 'text-emerald-700' : 'text-[#765840]'}">${pr.done ? '✨ Xong' : `${pr.progress}/${gp.steps}`}</div>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }

      // ==================== TAB 5: CHÍNH ĐẠI QUANG MINH ====================
      else if (curTab === 'plaque') {
        const secretHeir = getSecretHeir();
        const trialDone = e.secretTrialYear === st.year;

        bodyHtml = `
          <div class="space-y-2.5">
            ${buildPlaqueStageHtml(secretHeir, b, emp, lore)}

            <div class="royal-section-card border-[#C9A24B] space-y-2">
              <div class="royal-sec-head">
                <span class="font-royal font-extrabold text-xs sm:text-sm text-[#8B1E1E]">👑 Hoàng Tử Đương Triều (${princes.length})</span>
                <span class="text-[10px] font-bold ${trialDone ? 'text-emerald-700' : 'text-[#8B1E1E]'}">${trialDone ? '✓ Đã khảo nghiệm năm nay' : '⚖️ Chưa khảo nghiệm'}</span>
              </div>
              ${princes.length === 0 ? '<div class="text-xs text-center py-4 text-[#765840]">Chưa có Hoàng tử nào.</div>' : `
                <div data-keep-scroll="emp-heir-list" class="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[215px] overflow-y-auto pr-0.5">
                  ${princes.map(p => {
                    const isSec = secretHeir && secretHeir.id === p.id;
                    const tScore = p.secretTrialScore || 0;
                    return `
                      <div class="flex items-center justify-between gap-2 p-2 rounded-xl border ${isSec ? 'border-2 border-[#8B1E1E] bg-[#FFF3DA]' : 'border-[#DFCFAF] bg-[#FAF5EB]'}">
                        <div class="flex items-center gap-2 min-w-0 flex-1">
                          <div class="portrait-box ${isSec ? 'crown-prince-box' : ''} w-11 h-11 shrink-0">${b.generatePortraitSVG(p)}</div>
                          <div class="min-w-0 flex-1">
                            <div class="text-xs font-extrabold text-[#3A2618] truncate">${b.escapeCloudHtml(p.given || p.name)} (${p.age}t)</div>
                            <div class="text-[9.5px] text-[#765840]">${b.escapeCloudHtml(p.trait || '')} • ⚖️ ${tScore}đ</div>
                            <div class="w-full h-1.5 rounded-full bg-[#E8DAC0] overflow-hidden mt-0.5"><div class="h-full bg-[#B45309]" style="width:${Math.min(100, tScore)}%"></div></div>
                          </div>
                        </div>
                        <div class="flex flex-col gap-1 shrink-0">
                          <button type="button" data-emp-seal-heir="${p.id}" class="${isSec ? 'btn-primary' : 'btn-gold'} px-2 py-1 rounded-lg text-[9.5px]">${isSec ? '🔒 Đã chọn' : '🏮 Niêm phong'}</button>
                          <button type="button" data-emp-trial-heir="${p.id}" class="btn-soft px-2 py-1 rounded-lg text-[9.5px]" ${trialDone ? 'disabled style="opacity:0.45"' : ''}>⚖️ Khảo nghiệm</button>
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              `}
            </div>
          </div>
        `;
      }

      const isMapMode = curTab === 'spy' || curTab === 'projects';
      b.openModal(
        `👑 ${palaceName} • Đế Vương Trị Quốc`,
        `
          <div class="royal-tabbar shrink-0" role="tablist">
            ${tabs.map(t => `<button type="button" data-emp-tab="${t.k}" class="royal-tab ${curTab === t.k ? 'active' : ''}">${t.l}</button>`).join('')}
          </div>
          ${isMapMode ? `<div class="flex-1 min-h-0 flex flex-col gap-1.5 overflow-hidden">${bodyHtml}</div>` : `<div>${bodyHtml}</div>`}
        `,
        'emperor_hall_hub'
      );

      const card = document.getElementById('modal-card');
      if (card) {
        card.classList.remove('manor-wide', 'kvk-hub-wide', 'edict-wide');
        card.classList.add(isMapMode ? 'manor-wide' : 'kvk-hub-wide');
      }
      if (typeof bindAutoPillButtons === 'function') bindAutoPillButtons(() => renderEmpHub(true));

      if (curTab === 'projects' && typeof bindGenericPanZoom === 'function') {
        const ctl = bindGenericPanZoom({
          vpId: 'emp-mp-vp', cvId: 'emp-mp-cv', lblId: 'emp-mp-zlbl',
          zinId: 'emp-mp-zin', zoutId: 'emp-mp-zout', zrstId: 'emp-mp-zrst',
          contentW: 1180, contentH: 680,
          getState: () => monMapState,
          setState: (s, x, y) => { monMapState = { s, x, y }; },
          getCtrl: () => monMapCtrl, setCtrl: c => { monMapCtrl = c; }
        });
        if (!keepMapPos) setTimeout(() => ctl.center(), 25);
        else ctl.apply();
      }
      if (curTab === 'spy' && typeof bindGenericPanZoom === 'function') {
        const ctl = bindGenericPanZoom({
          vpId: 'emp-spy-vp', cvId: 'emp-spy-cv', lblId: 'emp-spy-zlbl',
          zinId: 'emp-spy-zin', zoutId: 'emp-spy-zout', zrstId: 'emp-spy-zrst',
          contentW: 1180, contentH: 680,
          getState: () => spyMapState,
          setState: (s, x, y) => { spyMapState = { s, x, y }; },
          getCtrl: () => spyMapCtrl, setCtrl: c => { spyMapCtrl = c; }
        });
        if (!keepMapPos) setTimeout(() => ctl.center(), 25);
        else ctl.apply();
      }

      // ---- Event bindings ----
      document.querySelectorAll('[data-emp-tab]').forEach(btn => {
        btn.addEventListener('click', () => { curTab = btn.dataset.empTab; lastFundedId = ''; renderEmpHub(false); });
      });
      document.querySelectorAll('[data-emp-mem]').forEach(btn => {
        btn.addEventListener('click', () => { selMemId = btn.dataset.empMem; renderEmpHub(true); });
      });
      document.querySelectorAll('[data-emp-seal]').forEach(btn => {
        btn.addEventListener('click', () => { stampMemorial(selMemId, btn.dataset.empSeal, false); renderEmpHub(true); });
      });
      document.querySelectorAll('[data-emp-spy-pick]').forEach(btn => {
        btn.addEventListener('click', (ev) => { ev.stopPropagation(); selSpyId = btn.dataset.empSpyPick; renderEmpHub(true); });
      });
      document.getElementById('emp-btn-spy-track')?.addEventListener('click', () => {
        const t = b.getChar(selSpyId);
        if (!t) return;
        if ((st.treasury || 0) < 25) return b.showToast('Ngân khố chưa đủ 25💰!', true);
        st.treasury -= 25;
        if (!e.spyData[t.id]) e.spyData[t.id] = { evidence: 0, intel: '' };
        const sd = e.spyData[t.id];
        sd.evidence = Math.min(100, (sd.evidence || 0) + b.randInt(30, 42));
        sd.intel = b.rand(['Mật thư giao dịch thương hội muối.', 'Sổ sách phụ giấu bạc biếu xén.', 'Tụ họp phe cánh lúc canh ba.', 'Can thiệp nhân sự lục bộ.']);
        e.styleXp.iron = (e.styleXp.iron || 0) + 5;
        b.addLog(`🕵️ ${lore.spyAgency} mật tra ${t.rank} ${t.name}: Chứng cứ ${sd.evidence}%.`);
        b.showToast(`🕵️ Chứng cứ ${t.given}: ${sd.evidence}%!`, true);
        b.saveGame(); b.renderAll(); renderEmpHub(true);
      });
      document.getElementById('emp-btn-spy-raid')?.addEventListener('click', async () => {
        const t = b.getChar(selSpyId);
        const sd = t && e.spyData[t.id];
        if (!t || !sd || (sd.evidence || 0) < 70) return;
        const ok = await b.showRoyalConfirmModal({
          icon: '⚔️', title: `Tịch Biên & Tống ${lore.prisonShort}`,
          message: `Đủ <strong>${sd.evidence}% chứng cứ</strong>! Tịch biên gia sản &amp; tống <strong>${b.escapeCloudHtml(t.rank)} ${b.escapeCloudHtml(t.name)}</strong> vào ${b.escapeCloudHtml(lore.prisonShort)}?`,
          subtext: '+160~300💰 Quốc khố • +8👑 Uy vọng • Không trừ Dân tâm.',
          confirmText: '⚔️ Tịch Biên Ngay', cancelText: 'Hủy bỏ', danger: true
        });
        if (!ok) return;
        const loot = b.randInt(160, 300);
        st.treasury = (st.treasury || 0) + loot;
        st.prestige = b.clamp((st.prestige || 70) + 8);
        sd.evidence = 0;
        if (b.imprisonCharacter) b.imprisonCharacter(t.id, `${lore.spyAgency} mật tra: Tham ô & kết bè`);
        b.addLog(`⚔️ ${lore.spyAgency} tịch biên ${t.name} (+${loot}💰) & tống ${lore.prisonShort}!`);
        b.showToast(`⚔️ Tịch biên thành công (+${loot}💰)!`, true);
        b.saveGame(); b.renderAll(); renderEmpHub(true);
      });
      document.querySelectorAll('[data-emp-cult]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (e.lastCultivateYear === st.year) return;
          const mode = btn.dataset.empCult;
          lastCultMode = mode;
          if (mode === 'alchemy') {
            if ((st.treasury || 0) < 40) return b.showToast('Ngân khố chưa đủ 40💰!', true);
            st.treasury -= 40; e.alchemyCount = (e.alchemyCount || 0) + 1; e.styleXp.daoist = (e.styleXp.daoist || 0) + 14;
            if (e.alchemyCount > 3 && Math.random() < 0.45) {
              e.health = Math.max(20, (e.health || 80) - 14);
              b.addLog('☠️ Lạm dụng đan dược khiến Long Thể nhiễm độc (-14❤️)!');
              b.showToast('☠️ Nhiễm đan độc! -14 Long Thể!', true);
            } else {
              e.health = Math.min(100, (e.health || 80) + 10);
              b.addLog('🔥 Luyện đan dưỡng sinh thành công (+10❤️ Long Thể).');
              b.showToast('🔥 Luyện đan thành công (+10❤️)!', true);
            }
          } else if (mode === 'archery') {
            st.military = b.clamp((st.military || 70) + 5); e.health = Math.min(100, (e.health || 80) + 6); e.styleXp.iron = (e.styleXp.iron || 0) + 12;
            b.addLog('🏹 Hoàng thượng tập kỵ xạ (+5⚔️, +6❤️).');
            b.showToast('🏹 Kỵ xạ tinh tiến (+5⚔️, +6❤️)!', true);
          } else {
            st.prestige = b.clamp((st.prestige || 70) + 6); e.styleXp.benevolent = (e.styleXp.benevolent || 0) + 12;
            b.addLog('🖌️ Hoàng thượng đọc sử thư pháp (+6👑, soi thấu Mật Chiết).');
            b.showToast('🖌️ Ngự bút thư pháp (+6👑)!', true);
          }
          e.lastCultivateYear = st.year;
          b.saveGame(); b.renderAll(); renderEmpHub(true);
        });
      });
      document.querySelectorAll('[data-emp-proj]').forEach(btn => {
        btn.addEventListener('click', (ev) => { ev.stopPropagation(); selProjId = btn.dataset.empProj; renderEmpHub(true); });
      });
      document.getElementById('emp-btn-fund-proj')?.addEventListener('click', () => {
        const gp = projects.find(g => g.id === selProjId); if (!gp) return;
        const pr = e.projects[gp.id]; if (!pr || pr.done) return;
        if ((st.treasury || 0) < gp.costPerStep) return b.showToast(`Chưa đủ ${gp.costPerStep}💰!`, true);
        st.treasury -= gp.costPerStep; pr.progress += 1; lastFundedId = gp.id;
        e.styleXp.benevolent = (e.styleXp.benevolent || 0) + 6;
        if (pr.progress >= gp.steps) {
          pr.done = true; pr.doneYear = st.year; pr.doneReign = st.reign;
          st.prestige = b.clamp((st.prestige || 70) + 14); st.morale = b.clamp((st.morale || 70) + 10);
          b.addLog(`🏛️ KHÁNH THÀNH ${gp.name} dưới triều ${st.reign} (${gp.buffText})!`);
          b.showToast(`🏛️ Khánh thành ${gp.name}!`, true);
          const doneCnt = projects.filter(g => e.projects[g.id] && e.projects[g.id].done).length;
          if (doneCnt >= 2 && !e.goldenAgeUnlocked) {
            e.goldenAgeUnlocked = true;
            b.addLog(`✨ ĐẠI THỊNH THẾ! ${dynName} hoàn thành ${doneCnt} Đại Công Trình!`);
          }
        } else {
          b.addLog(`🏗️ Rót ${gp.costPerStep}💰 xây ${gp.name} (${pr.progress}/${gp.steps}).`);
          b.showToast(`🏗️ ${gp.name}: ${pr.progress}/${gp.steps}!`, true);
        }
        b.saveGame(); b.renderAll(); renderEmpHub(true);
      });
      document.querySelectorAll('[data-emp-seal-heir]').forEach(btn => {
        btn.addEventListener('click', () => {
          const p = b.getChar(btn.dataset.empSealHeir); if (!p || !p.alive) return;
          e.secretHeirId = p.id; e.secretHeirReign = st.reign;
          b.addLog(`🏮 Niêm phong Mật Chiếu Lập Trữ sau biển "Chính Đại Quang Minh" tại ${palaceName}.`);
          b.showToast(`🏮 Đã niêm phong mật chiếu cho ${p.given}!`, true);
          b.saveGame(); renderEmpHub(true);
        });
      });
      document.querySelectorAll('[data-emp-trial-heir]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (e.secretTrialYear === st.year) return;
          const p = b.getChar(btn.dataset.empTrialHeir); if (!p || !p.alive) return;
          e.secretTrialYear = st.year;
          const gain = b.randInt(14, 28) + (p.trait === 'Túc trí' || p.trait === 'Hiền thục' ? 8 : 0);
          p.secretTrialScore = (p.secretTrialScore || 0) + gain;
          p.prestige = b.clamp((p.prestige || 45) + 6);
          b.addLog(`⚖️ Khảo nghiệm ngầm: ${p.name} đạt +${gain} điểm.`);
          b.showToast(`⚖️ ${p.given} +${gain} điểm khảo nghiệm!`, true);
          b.saveGame(); b.renderAll(); renderEmpHub(true);
        });
      });
    }

    renderEmpHub(false);
  }

  function onNextYear(isAuto) {
    const b = B();
    const st = b.getState ? b.getState() : null;
    const e = ensureEmpState();
    if (!st || !e) return;
    const lore = getLore();
    const projects = getGrandProjects(lore);

    projects.forEach(gp => {
      if (e.projects[gp.id] && e.projects[gp.id].done) {
        if (gp.id === 'canal') st.treasury = (st.treasury || 0) + 65;
        else if (gp.id === 'wall') st.military = b.clamp((st.military || 70) + 4);
        else if (gp.id === 'library') st.prestige = b.clamp((st.prestige || 70) + 6);
        else if (gp.id === 'garden') {
          st.haremTension = b.clamp((st.haremTension || 30) - 6);
          (b.getConsorts ? b.getConsorts(true) : []).forEach(c => { c.favor = b.clamp((c.favor || 50) + 3); });
        }
      }
    });

    const autoOn = (k) => Boolean(b.isAutoFeatureOn && b.isAutoFeatureOn(k));
    if (!isAuto) return;

    if (autoOn('autoSecretMemorials')) {
      e.memorials.filter(m => !m.seal).forEach(m => stampMemorial(m.id, m.isFake ? 'investigate' : 'approve', true));
    }
    if (autoOn('autoImperialSpy') && (st.treasury || 0) >= 160) {
      const mins = (b.getMinisters ? b.getMinisters() : []).filter(m => m.alive && !m.inPrison);
      if (mins.length) {
        const tgt = mins[0];
        if (!e.spyData[tgt.id]) e.spyData[tgt.id] = { evidence: 0, intel: '' };
        e.spyData[tgt.id].evidence = Math.min(100, (e.spyData[tgt.id].evidence || 0) + 35);
        st.treasury -= 25;
        if (e.spyData[tgt.id].evidence >= 70) {
          const loot = b.randInt(160, 260);
          st.treasury += loot; e.spyData[tgt.id].evidence = 0;
          if (b.imprisonCharacter) b.imprisonCharacter(tgt.id, `${lore.spyAgency} mật tra: Tham ô`);
          b.addLog(`🕵️ Tự mật tra ${lore.spyAgency}: Tịch biên ${tgt.name} (+${loot}💰) & tống ${lore.prisonShort}!`);
        }
      }
    }
    if (autoOn('autoEmperorCultivate') && e.lastCultivateYear !== st.year) {
      e.lastCultivateYear = st.year;
      e.health = Math.min(100, (e.health || 80) + 5);
      st.prestige = b.clamp((st.prestige || 70) + 4);
      e.styleXp.benevolent = (e.styleXp.benevolent || 0) + 8;
    }
    if (autoOn('autoGrandProjects') && (st.treasury || 0) >= 260) {
      const nextGp = projects.find(g => e.projects[g.id] && !e.projects[g.id].done);
      if (nextGp && (st.treasury || 0) >= nextGp.costPerStep + 120) {
        st.treasury -= nextGp.costPerStep;
        const pr = e.projects[nextGp.id]; pr.progress += 1;
        if (pr.progress >= nextGp.steps) {
          pr.done = true; pr.doneYear = st.year; pr.doneReign = st.reign;
          b.addLog(`🏛️ Tự rót vốn hoàn thành Đại Công Trình ${nextGp.name}!`);
        }
      }
    }
    if (autoOn('autoSecretHeir')) {
      const princes = (b.getChildren ? b.getChildren() : []).filter(c => c.alive && c.role === 'prince');
      if (princes.length && !getSecretHeir()) {
        const best = princes.slice().sort((a, c) => (c.secretTrialScore || 0) - (a.secretTrialScore || 0) || (c.age || 0) - (a.age || 0))[0];
        if (best) { e.secretHeirId = best.id; b.addLog(`🏮 Tự niêm phong Mật Chiếu sau biển Chính Đại Quang Minh.`); }
      }
    }
  }

  function onEmperorAscend(newEmp) {
    const b = B();
    const e = ensureEmpState();
    if (!e || !newEmp) return;
    if (e.secretHeirId && e.secretHeirId === newEmp.id) {
      b.addLog(`🏮 MỞ MẬT CHIẾU "CHÍNH ĐẠI QUANG MINH"! Tiên đế mật định ${newEmp.name} kế vị!`);
    }
    e.secretHeirId = null; e.alchemyCount = 0; e.health = 92;
    e.styleXp = { benevolent: 15, iron: 15, romantic: 10, daoist: 5 };
    e.memorials = [];
  }

  window.HTGP_EMP = {
    openHub: openEmperorHallHub,
    getSecretHeir,
    onNextYear,
    onEmperorAscend,
    onInit: () => { ensureEmpState(); }
  };
})();

// ============================================================================
// MỞ RỘNG CUNG ĐÌNH HOÀNG GIA v4.0 (10 TRIỀU ĐẠI • HIỆU ỨNG BẬC CAO • KỲ ĐẦU TRANG TRÍ SẴN • 140+ NHIỆM VỤ CHU KỲ 7 NGÀY)
// ============================================================================
(function () {
  'use strict';

  // ---- 1. HỆ THỐNG HIỆU ỨNG CUNG ĐÌNH LỘNG LẪY CHO VẬT PHẨM BẬC CAO ----
  const DELUXE_FX_ITEM_MAP = {}; // itemId -> 'epic' | 'legend' | 'exclusive'

  function star4(cx, cy, r, fill, cls = '') {
    const r2 = (r * 0.32).toFixed(2);
    const rr = r.toFixed(2);
    return `<g class="royal-glint ${cls}" transform="translate(${cx},${cy})"><path d="M0,-${rr} L${r2},-${r2} L${rr},0 L${r2},${r2} L0,${rr} L-${r2},${r2} L-${rr},0 L-${r2},-${r2} Z" fill="${fill}" stroke="#FFFDF5" stroke-width="0.22"/></g>`;
  }

  function petal(cx, cy, rot, fill, cls = '') {
    return `<g class="royal-petal-drift ${cls}" transform="translate(${cx},${cy}) rotate(${rot})"><path d="M0,-3.2 C2.1,-2.2 2.2,1.6 0,3.2 C-2.2,1.6 -2.1,-2.2 0,-3.2 Z" fill="${fill}" opacity="0.86"/></g>`;
  }

  function resolveDeluxeLevel(cat, id, list) {
    if (!id) return 0;
    const explicit = DELUXE_FX_ITEM_MAP[id];
    if (explicit === 'exclusive') return 3;
    if (explicit === 'legend') return 2;
    if (explicit === 'epic') return 1;
    if (typeof getWardrobeItemMeta === 'function' && Array.isArray(list)) {
      const it = list.find(x => x.id === id);
      if (it) {
        if (it.deluxeFx === 'exclusive' || it.questOnly || it.levelOnly) return 3;
        if (it.deluxeFx === 'legend') return 2;
        if (it.deluxeFx === 'epic') return 1;
        const m = getWardrobeItemMeta(cat, it);
        if (m) {
          if (m.rarCls === 'wd-rar-exclusive' || m.rarCls === 'wd-rar-lv') return 3;
          if (m.rarCls === 'wd-rar-legend') return 2;
          if (m.rarCls === 'wd-rar-epic') return 1;
        }
      }
    }
    return 0;
  }

  window.buildDeluxePortraitFxSvg = function (ctx) {
    if (!ctx) return '';
    const vn = Boolean(ctx.isVN);
    let headLv = 0, robeLv = 0, palLv = 0, ornLv = 0;

    if (ctx.isMale) {
      headLv = resolveDeluxeLevel('mhat', ctx.hatId, vn ? (typeof VN_MALE_HATS !== 'undefined' ? VN_MALE_HATS : []) : (typeof WARDROBE_MALE_HATS !== 'undefined' ? WARDROBE_MALE_HATS : []));
      robeLv = resolveDeluxeLevel('mrobe', ctx.robeId, vn ? (typeof VN_MALE_ROBES !== 'undefined' ? VN_MALE_ROBES : []) : (typeof WARDROBE_MALE_ROBES !== 'undefined' ? WARDROBE_MALE_ROBES : []));
      palLv  = resolveDeluxeLevel('mpal', ctx.palId, vn ? (typeof VN_MALE_PALETTES !== 'undefined' ? VN_MALE_PALETTES : []) : (typeof ALL_MALE_PALETTES !== 'undefined' ? ALL_MALE_PALETTES : []));
    } else {
      headLv = resolveDeluxeLevel('head', ctx.headId, vn ? (typeof WARDROBE_HEADPIECES_VN !== 'undefined' ? WARDROBE_HEADPIECES_VN : []) : (typeof WARDROBE_HEADPIECES_FEMALE !== 'undefined' ? WARDROBE_HEADPIECES_FEMALE : []));
      robeLv = resolveDeluxeLevel('robe', ctx.robeId, vn ? (typeof WARDROBE_ROBES_VN !== 'undefined' ? WARDROBE_ROBES_VN : []) : (typeof WARDROBE_ROBES_FEMALE !== 'undefined' ? WARDROBE_ROBES_FEMALE : []));
      palLv  = resolveDeluxeLevel('pal', ctx.palId, vn ? (typeof VN_FEMALE_PALETTES !== 'undefined' ? VN_FEMALE_PALETTES : []) : (typeof ALL_FEMALE_PALETTES !== 'undefined' ? ALL_FEMALE_PALETTES : []));
      if (Array.isArray(ctx.ornIds) && ctx.ornIds.length) {
        const ornPool = vn ? (typeof WARDROBE_ORNAMENTS_VN !== 'undefined' ? WARDROBE_ORNAMENTS_VN : []) : (typeof WARDROBE_ORNAMENTS_FEMALE !== 'undefined' ? WARDROBE_ORNAMENTS_FEMALE : []);
        ctx.ornIds.forEach(oid => { ornLv = Math.max(ornLv, resolveDeluxeLevel('orn', oid, ornPool)); });
      }
      if (!headLv && ctx.hwTier && ctx.hwTier !== 99 && ((ctx.hwTier >= 5 && ctx.hwTier <= 8) || (ctx.hwTier >= 11 && ctx.hwTier <= 13))) {
        headLv = (ctx.hwTier >= 12) ? 3 : 2;
      }
    }

    const maxLv = Math.max(headLv, robeLv, palLv, ornLv);
    if (maxLv <= 0) return '';

    const gold = '#FEF08A';
    const goldRich = '#FACC15';
    const gemCol = ctx.jewel || '#38BDF8';
    const petalCol = ctx.flower || '#F472B6';

    // Thumbnail gọn trong lưới tủ đồ: chỉ lấp lánh nhẹ 2-3 ngôi sao góc cho khỏi rối mắt
    if (ctx.previewMode === 'headThumb' || ctx.previewMode === 'robeThumb') {
      const yBase = ctx.previewMode === 'robeThumb' ? 96 : 22;
      if (maxLv >= 3) {
        return `<g pointer-events="none">
          ${star4(18, yBase, 3.6, gold)}
          ${star4(102, yBase + 4, 3.2, gemCol, 'royal-glint-d1')}
          ${star4(60, ctx.previewMode === 'robeThumb' ? 110 : 12, 3.0, '#FFFDF5', 'royal-glint-d2')}
        </g>`;
      }
      if (maxLv >= 2) {
        return `<g pointer-events="none">
          ${star4(20, yBase, 3.0, gold)}
          ${star4(100, yBase + 3, 2.7, '#FFFDF5', 'royal-glint-d1')}
        </g>`;
      }
      return `<g pointer-events="none">${star4(98, yBase, 2.4, gold)}</g>`;
    }

    let out = '<g pointer-events="none">';
    // 1. Hào quang hoàng kim & vòng sáng xoay sau mũ/kỳ đầu bậc Độc tôn & Độc quyền
    if (maxLv >= 2) {
      out += `<g class="royal-halo-spin" opacity="${maxLv >= 3 ? '0.68' : '0.42'}">
        <circle cx="60" cy="48" r="${maxLv >= 3 ? 44 : 40}" fill="none" stroke="${goldRich}" stroke-width="${maxLv >= 3 ? 1.15 : 0.85}" stroke-dasharray="${maxLv >= 3 ? '5 4 1.5 4' : '4 5'}"/>
        ${maxLv >= 3 ? `<circle cx="60" cy="48" r="36" fill="none" stroke="${gemCol}" stroke-width="0.7" stroke-dasharray="2 6" opacity="0.8"/>` : ''}
      </g>`;
    }
    // 2. Viền kim tuyến khung góc cung đình cho bậc Độc quyền / Chí tôn
    if (maxLv >= 3) {
      out += `<path d="M5,16 L5,5 L16,5 M104,5 L115,5 L115,16 M5,104 L5,115 L16,115 M104,115 L115,115 L115,104" fill="none" stroke="${goldRich}" stroke-width="1.4" stroke-linecap="round" opacity="0.82"/>`;
    }
    // 3. Điểm sáng kim cương trên kỳ đầu / mũ miện
    if (headLv >= 1 || maxLv >= 2) {
      out += star4(28, 22, maxLv >= 3 ? 3.8 : 2.9, gold);
      out += star4(92, 24, maxLv >= 3 ? 3.5 : 2.7, '#FFFDF5', 'royal-glint-d1');
      if (headLv >= 2 || maxLv >= 3) {
        out += star4(60, 11, maxLv >= 3 ? 4.2 : 3.2, goldRich, 'royal-glint-d2');
      }
    }
    // 4. Lấp lánh trên trang sức tai / cổ
    if (ornLv >= 1 || maxLv >= 3) {
      out += star4(39, 71, 2.5, gemCol, 'royal-glint-d1');
      out += star4(81, 71, 2.5, gemCol, 'royal-glint-d3');
      if (ornLv >= 2 || maxLv >= 3) out += star4(60, 99, 3.0, gold, 'royal-glint-d2');
    }
    // 5. Ánh lụa gấm & cánh hoa / tia lửa phượng bay dịu cho y phục / sắc gấm bậc cao
    if (robeLv >= 1 || palLv >= 1 || maxLv >= 2) {
      out += `<path d="M24,116 Q60,104 96,116" fill="none" stroke="${gold}" stroke-width="0.85" stroke-dasharray="3 4" opacity="0.55"/>`;
      if (maxLv >= 2) {
        out += petal(15, 42, -25, petalCol);
        out += petal(104, 38, 28, goldRich, 'royal-petal-d1');
      }
      if (maxLv >= 3) {
        out += petal(19, 82, 18, '#FDE047', 'royal-petal-d2');
        out += petal(101, 78, -22, petalCol, 'royal-petal-d1');
        out += star4(22, 108, 2.8, gold, 'royal-glint-d3');
        out += star4(98, 108, 2.8, '#FFFDF5', 'royal-glint-d1');
      }
    }
    out += '</g>';
    return out;
  };

  // ---- 2. HÀM PHỤ TRỢ VẼ MŨ / KỲ ĐẦU / TRANG PHỤC / TRANG SỨC ĐA TRIỀU ĐẠI ----
  function makeSparkleCluster(x1, y1, x2, y2, c1 = '#FEF08A', c2 = '#38BDF8') {
    return `<circle cx="${x1}" cy="${y1}" r="1.15" fill="${c1}" opacity="0.9"/><circle cx="${x2}" cy="${y2}" r="1.05" fill="${c2}" opacity="0.88"/>`;
  }

  function makeCrownBase(frameKind, c, rimCol = '#FACC15', fillCol = '#161113') {
    if (frameKind === 'dalachi') return svgSculptedWideFrame(fillCol, rimCol);
    if (frameKind === 'trapezoid') return svgTrapezoidFrame(fillCol, rimCol, 1.15);
    if (frameKind === 'dianzi') return svgDianziBase(fillCol, rimCol, 1.25, 'classic', '#FEF08A');
    if (frameKind === 'lacedianzi') return svgLaceDianziBase(fillCol, rimCol, '#5C3A21', '#FFFDF8', '#38BDF8');
    if (frameKind === 'liangba') return svgPlumpLiangbaFrame(fillCol, rimCol);
    if (frameKind === 'batwing') return svgBatWingSweepFrame(fillCol, rimCol);
    if (frameKind === 'swallow') return svgSwallowWingFrame(fillCol, rimCol);
    if (frameKind === 'arch') return svgCurvedArchFrame(fillCol, rimCol);
    return svgHanBunFrame(frameKind, c.hair, c.stroke);
  }

  // ---- 3. KỲ ĐẦU TRANG TRÍ SẴN (BÁN GIÁ HỢP LÝ) + BIẾN CHẾ 6 TRIỀU TRUNG HOA ----
  const NEW_TQ_HEADS = [
    // === 24 KỲ ĐẦU TRANG TRÍ SẴN PHỦ ĐỦ 6 TRIỀU TQ (THANH • TẦN • HÁN • ĐƯỜNG • TỐNG • MINH) ===
    // Đại Thanh (6 mẫu)
    { id: 'hw_dec_qing_0', tier: 4, idx: 0, group: '✨ Kỳ Đầu Trang Trí Sẵn', price: 290, deluxeFx: 'epic',
      name: 'Đại Lạp Sí Phượng Vũ Điểm Thúy Hoàng Kim',
      render: (c) => ({
        back: `${makeCrownBase('dalachi', c, '#FACC15', '#171112')}${svgDiancuiSideFan(26, 26, -1, '#0284C7', '#F43F5E', '#FACC15')}${svgDiancuiSideFan(94, 26, 1, '#0284C7', '#F43F5E', '#FACC15')}`,
        front: `${svgBianFangBar(31, 44, '#FACC15', '#8F5B05', '#DC2626')}${svgGoldPhoenix(60, 23, 0.8, 0, '#FEF08A', '#8F5B05', '#DC2626', '#0EA5E9')}${svgPeony(35, 31, 4.8, '#0284C7', '#38BDF8', '#FEF08A', '#10B981')}${svgPeony(85, 31, 4.8, '#0284C7', '#38BDF8', '#FEF08A', '#10B981')}${svgMultiPearlTassel(22, 43, 40, 3, '#FFFDF8', '#38BDF8', '#FACC15')}${svgMultiPearlTassel(98, 43, 40, 3, '#FFFDF8', '#38BDF8', '#FACC15')}`
      })
    },
    { id: 'hw_dec_qing_1', tier: 4, idx: 1, group: '✨ Kỳ Đầu Trang Trí Sẵn', price: 350, deluxeFx: 'epic',
      name: 'Điền Tử Cửu Châu Mẫu Đơn Hồng Ngọc',
      render: (c) => ({
        back: `${makeCrownBase('dianzi', c, '#FDE047', '#260B0D')}${svgPearlArch(60, 44, 34, 26, 21, 1.05, '#FFFDF8', Math.PI * 1.04, Math.PI * 1.96)}`,
        front: `${svgImperialRubyCrown(60, 25, 0.92, '#FACC15', '#DC2626', '#14B8A6')}${svgPeony(36, 33, 4.9, '#991B1B', '#FB7185', '#FEF08A', '#16A34A')}${svgPeony(84, 33, 4.9, '#991B1B', '#FB7185', '#FEF08A', '#16A34A')}${svgShouRedTassel(24, 44, 38, '#FACC15', '#DC2626')}${svgShouRedTassel(96, 44, 38, '#FACC15', '#DC2626')}`
      })
    },
    { id: 'hw_dec_qing_2', tier: 3, idx: 2, group: '✨ Kỳ Đầu Trang Trí Sẵn', price: 260, deluxeFx: 'epic',
      name: 'Lưỡng Bả Đầu Bích Ngọc Hồ Điệp Lưu Tô',
      render: (c) => ({
        back: `${makeCrownBase('liangba', c, '#5EEAD4', '#14191B')}${svgDiagonalRibbonStripes('#14B8A6', '#0F766E', '#FFFDF8')}`,
        front: `${svgButterfly(38, 28, 0.78, -22, '#2DD4BF', '#FEF08A', '#0EA5E9')}${svgButterfly(82, 28, 0.78, 22, '#2DD4BF', '#FEF08A', '#0EA5E9')}${svgPeony(60, 30, 5.2, '#0F766E', '#5EEAD4', '#FEF08A', '#065F46')}${svgLadderPearlTassel(25, 42, 38, '#FACC15', '#5EEAD4')}${svgLadderPearlTassel(95, 42, 38, '#FACC15', '#5EEAD4')}`
      })
    },
    { id: 'hw_dec_qing_3', tier: 5, idx: 3, group: '✨ Kỳ Đầu Trang Trí Sẵn', price: 420, deluxeFx: 'legend',
      name: 'Kỳ Đầu Cánh Dơi Khổng Tước Bảo Lam',
      render: (c) => ({
        back: `${makeCrownBase('batwing', c, '#38BDF8', '#101828')}${svgPeacockFeatherFan(24, 24, -1, '#0284C7', '#FACC15')}${svgPeacockFeatherFan(96, 24, 1, '#0284C7', '#FACC15')}`,
        front: `${svgPeacockGoldCrown(60, 22, 0.95, '#FEF08A', '#8F5B05', '#0EA5E9')}${svgTempleBluePhoenix(35, 32, -1, '#0284C7', '#38BDF8', '#FEF08A', '#F43F5E')}${svgTempleBluePhoenix(85, 32, 1, '#0284C7', '#38BDF8', '#FEF08A', '#F43F5E')}${svgBeadedCurtain(38, 43, '#FEF08A', '#FFFDF8', '#38BDF8', 5)}`
      })
    },
    { id: 'hw_dec_qing_4', tier: 5, idx: 4, group: '✨ Kỳ Đầu Trang Trí Sẵn', price: 450, deluxeFx: 'legend',
      name: 'Đại Lạp Sí Băng Phách Tuyết Liên Ngọc Trai',
      render: (c) => ({
        back: `${makeCrownBase('trapezoid', c, '#BAE6FD', '#1B2838')}${svgIceBlueFloralCluster(32, 26, -1)}${svgIceBlueFloralCluster(88, 26, 1)}`,
        front: `${svgSilverCoralPhoenixWing(36, 29, -1, '#38BDF8', '#F8FAFC', '#0EA5E9')}${svgSilverCoralPhoenixWing(84, 29, 1, '#38BDF8', '#F8FAFC', '#0EA5E9')}${svgSilverLaceMedallion(60, 26, 6.2, '#E0F2FE')}${svgWhiteBlossomPearlTassel(22, 43, 42, '#BAE6FD', '#FFFDF8', '#38BDF8')}${svgWhiteBlossomPearlTassel(98, 43, 42, '#BAE6FD', '#FFFDF8', '#38BDF8')}`
      })
    },
    { id: 'hw_dec_qing_5', tier: 5, idx: 5, group: '✨ Kỳ Đầu Trang Trí Sẵn', price: 480, deluxeFx: 'legend',
      name: 'Phượng Quan Hắc Kim Thất Vũ Rèm 9 Châu',
      render: (c) => ({
        back: `${makeCrownBase('lacedianzi', c, '#FACC15', '#140E10')}${svgSevenPlumeCrown(60, 24, 0.92, '#FACC15', '#92400E', '#DC2626', '#FEF08A')}`,
        front: `${svgTwinPhoenixSunburst(60, 27, 0.92, '#FEF08A', '#8F5B05', '#DC2626', '#0EA5E9')}${svgBeadedCurtain(36, 44, '#FACC15', '#FFFDF8', '#DC2626', 6)}${svgGoldenSilkTassel(20, 44, 44, '#FACC15', '#78350F', '#FFFDF8', '#DC2626')}${svgGoldenSilkTassel(100, 44, 44, '#FACC15', '#78350F', '#FFFDF8', '#DC2626')}`
      })
    },
    // Đại Tần (3 mẫu)
    { id: 'hw_dec_qin_0', tier: 3, idx: 6, group: '✨ Kỳ Đầu Trang Trí Sẵn', price: 220, deluxeFx: 'epic',
      name: 'Hàm Dương Kim Phượng Chu Sa Bộ Dao',
      render: (c) => ({
        back: `${svgHanBunFrame('chui', c.hair, c.stroke)}${svgFiligreeArc(60, 32, 22, 12, '#FACC15', 1.2)}`,
        front: `${svgGoldPhoenix(60, 25, 0.72, 0, '#FACC15', '#78350F', '#DC2626', '#F97316')}${svgPeony(42, 34, 4.4, '#7F1D1D', '#DC2626', '#FEF08A', '#1E293B')}${svgPeony(78, 34, 4.4, '#7F1D1D', '#DC2626', '#FEF08A', '#1E293B')}${svgShouRedTassel(33, 38, 28, '#FACC15', '#B91C1C')}${svgShouRedTassel(87, 38, 28, '#FACC15', '#B91C1C')}`
      })
    },
    { id: 'hw_dec_qin_1', tier: 4, idx: 7, group: '✨ Kỳ Đầu Trang Trí Sẵn', price: 340, deluxeFx: 'epic',
      name: 'Lăng Vân Kế Hắc Kim Long Phượng Quấn Châu',
      render: (c) => ({
        back: `${svgHanBunFrame('lingyun', c.hair, c.stroke)}${svgPearlArch(60, 36, 20, 14, 15, 0.95, '#FEF08A')}`,
        front: `${svgHanBuyaoCrown(60, 23, 0.96, '#FACC15', '#DC2626', '#FFFDF8')}${svgJadeLeaf(39, 31, -35, 0.92, '#1C1917', '#FACC15')}${svgJadeLeaf(81, 31, 35, 0.92, '#1C1917', '#FACC15')}${svgGoldChandelierTassel(33, 38, 30, '#FACC15', '#DC2626', '#FEF08A')}${svgGoldChandelierTassel(87, 38, 30, '#FACC15', '#DC2626', '#FEF08A')}`
      })
    },
    { id: 'hw_dec_qin_2', tier: 5, idx: 8, group: '✨ Kỳ Đầu Trang Trí Sẵn', price: 440, deluxeFx: 'legend',
      name: 'Tần Hoàng Hậu Nhật Nguyệt Huyền Điểu Quan',
      render: (c) => ({
        back: `${svgHanBunFrame('feixian', c.hair, c.stroke)}${svgSevenPlumeCrown(60, 24, 0.88, '#1C1917', '#FACC15', '#DC2626', '#FEF08A')}`,
        front: `${svgTwinPhoenixSunburst(60, 26, 0.86, '#FACC15', '#78350F', '#DC2626', '#F59E0B')}${svgHairBand(39, '#181416', '#FACC15', '#DC2626')}${svgGoldenSilkTassel(27, 40, 38, '#FACC15', '#78350F', '#FEF08A', '#DC2626')}${svgGoldenSilkTassel(93, 40, 38, '#FACC15', '#78350F', '#FEF08A', '#DC2626')}`
      })
    },
    // Đại Hán (4 mẫu)
    { id: 'hw_dec_han_0', tier: 2, idx: 9, group: '✨ Kỳ Đầu Trang Trí Sẵn', price: 210,
      name: 'Vị Ương Song Hoàn Kế Trâm Bích Ngọc',
      render: (c) => ({
        back: `${svgHanBunFrame('shuanghuan', c.hair, c.stroke)}`,
        front: `${svgRuyi(41, 32, 0.82, -20, '#10B981', '#FEF08A')}${svgRuyi(79, 32, 0.82, 20, '#10B981', '#FEF08A')}${svgBlossom(60, 34, 4.2, '#FFFDF8', '#10B981', 6)}${svgTwoTierPearlBeadTassel(34, 38, 28, '#FACC15', '#10B981', '#FFFDF8')}${svgTwoTierPearlBeadTassel(86, 38, 28, '#FACC15', '#10B981', '#FFFDF8')}`
      })
    },
    { id: 'hw_dec_han_1', tier: 3, idx: 10, group: '✨ Kỳ Đầu Trang Trí Sẵn', price: 310, deluxeFx: 'epic',
      name: 'Trường Lạc Phi Tiên Kế Kim Bộ Dao Châu',
      render: (c) => ({
        back: `${svgHanBunFrame('feixian', c.hair, c.stroke)}${svgFiligreeArc(60, 34, 24, 13, '#FDE047', 1.15)}`,
        front: `${svgHanBuyaoCrown(60, 24, 0.92, '#FEF08A', '#E11D48', '#FFFDF8')}${svgButterfly(40, 31, 0.72, -18, '#FACC15', '#FFFDF8', '#E11D48')}${svgButterfly(80, 31, 0.72, 18, '#FACC15', '#FFFDF8', '#E11D48')}${svgButterflyPearlTassel(30, 38, 34, '#FFFDF8', '#E11D48', '#FACC15')}${svgButterflyPearlTassel(90, 38, 34, '#FFFDF8', '#E11D48', '#FACC15')}`
      })
    },
    { id: 'hw_dec_han_2', tier: 4, idx: 11, group: '✨ Kỳ Đầu Trang Trí Sẵn', price: 380, deluxeFx: 'epic',
      name: 'Tiêu Phòng Điện Mẫu Đơn Bạch Ngọc Quan',
      render: (c) => ({
        back: `${svgHanBunFrame('lingyun', c.hair, c.stroke)}${svgPearlArch(60, 35, 22, 15, 17, 1.0, '#FFFDF8')}`,
        front: `${svgPeony(60, 24, 5.8, '#FFFDF8', '#FCE7F3', '#FACC15', '#10B981')}${svgJadeLeaf(42, 30, -32, 0.9, '#34D399', '#FEF08A')}${svgJadeLeaf(78, 30, 32, 0.9, '#34D399', '#FEF08A')}${svgMultiPearlTassel(31, 39, 34, 3, '#FFFDF8', '#34D399', '#FACC15')}${svgMultiPearlTassel(89, 39, 34, 3, '#FFFDF8', '#34D399', '#FACC15')}`
      })
    },
    { id: 'hw_dec_han_3', tier: 5, idx: 12, group: '✨ Kỳ Đầu Trang Trí Sẵn', price: 460, deluxeFx: 'legend',
      name: 'Đại Hán Hoàng Hậu Cửu Phượng Lưu Ly Quan',
      render: (c) => ({
        back: `${svgHanBunFrame('lingyun', c.hair, c.stroke)}${svgSevenPlumeCrown(60, 22, 0.9, '#0EA5E9', '#1E3A8A', '#FACC15', '#FEF08A')}`,
        front: `${svgGoldPhoenix(60, 24, 0.88, 0, '#FEF08A', '#8F5B05', '#DC2626', '#38BDF8')}${svgDiancuiFiligreeSprig(37, 31, 0.85, -1, '#0284C7', '#38BDF8', '#FEF08A')}${svgDiancuiFiligreeSprig(83, 31, 0.85, 1, '#0284C7', '#38BDF8', '#FEF08A')}${svgBeadedCurtain(38, 41, '#FEF08A', '#FFFDF8', '#38BDF8', 5)}`
      })
    },
    // Đại Đường (4 mẫu)
    { id: 'hw_dec_tang_0', tier: 3, idx: 13, group: '✨ Kỳ Đầu Trang Trí Sẵn', price: 240,
      name: 'Trường An Đọa Mã Kế Mẫu Đơn Đỏ Rực',
      render: (c) => ({
        back: `${svgHanBunFrame('feixian', c.hair, c.stroke)}`,
        front: `${svgPeony(60, 26, 6.2, '#BE123C', '#FB7185', '#FEF08A', '#16A34A')}${svgPeony(41, 32, 4.4, '#E11D48', '#FDA4AF', '#FEF08A', '#15803D')}${svgPeony(79, 32, 4.4, '#E11D48', '#FDA4AF', '#FEF08A', '#15803D')}${svgBerryClusterTassel(33, 39, -1, '#FFFDF8', '#E11D48', '#FACC15')}${svgBerryClusterTassel(87, 39, 1, '#FFFDF8', '#E11D48', '#FACC15')}`
      })
    },
    { id: 'hw_dec_tang_1', tier: 4, idx: 14, group: '✨ Kỳ Đầu Trang Trí Sẵn', price: 330, deluxeFx: 'epic',
      name: 'Đại Minh Cung Kim Ti Khổng Tước Bộ Diêu',
      render: (c) => ({
        back: `${svgHanBunFrame('lingyun', c.hair, c.stroke)}${svgPeacockFeatherFan(32, 23, -1, '#10B981', '#FACC15')}${svgPeacockFeatherFan(88, 23, 1, '#10B981', '#FACC15')}`,
        front: `${svgPeacockGoldCrown(60, 22, 0.9, '#FDE047', '#92400E', '#10B981')}${svgPeony(42, 33, 4.2, '#EC4899', '#FBCFE8', '#FEF08A', '#059669')}${svgPeony(78, 33, 4.2, '#EC4899', '#FBCFE8', '#FEF08A', '#059669')}${svgGoldChandelierTassel(31, 39, 34, '#FACC15', '#EC4899', '#10B981')}${svgGoldChandelierTassel(89, 39, 34, '#FACC15', '#EC4899', '#10B981')}`
      })
    },
    { id: 'hw_dec_tang_2', tier: 4, idx: 15, group: '✨ Kỳ Đầu Trang Trí Sẵn', price: 390, deluxeFx: 'epic',
      name: 'Nghê Thường Vũ Y Thất Bảo Phượng Quan',
      render: (c) => ({
        back: `${svgHanBunFrame('feixian', c.hair, c.stroke)}${svgPearlArch(60, 36, 26, 17, 19, 1.0, '#FEF08A')}`,
        front: `${svgGoldFiligreeCrest(60, 22, 1.02, '#FEF08A', '#B45309', '#EC4899')}${svgButterfly(37, 29, 0.8, -24, '#F472B6', '#FEF08A', '#38BDF8')}${svgButterfly(83, 29, 0.8, 24, '#F472B6', '#FEF08A', '#38BDF8')}${svgMultiPearlTassel(28, 39, 36, 3, '#FFFDF8', '#F472B6', '#FACC15')}${svgMultiPearlTassel(92, 39, 36, 3, '#FFFDF8', '#F472B6', '#FACC15')}`
      })
    },
    { id: 'hw_dec_tang_3', tier: 5, idx: 16, group: '✨ Kỳ Đầu Trang Trí Sẵn', price: 470, deluxeFx: 'legend',
      name: 'Thịnh Đường Vũ Hậu Cửu Phượng Nhật Quang',
      render: (c) => ({
        back: `${svgHanBunFrame('lingyun', c.hair, c.stroke)}${svgSevenPlumeCrown(60, 21, 0.96, '#FACC15', '#991B1B', '#F43F5E', '#FEF08A')}`,
        front: `${svgTwinPhoenixSunburst(60, 24, 0.94, '#FEF08A', '#8F5B05', '#DC2626', '#10B981')}${svgPeony(36, 34, 4.8, '#DC2626', '#FDE047', '#FFFDF8', '#15803D')}${svgPeony(84, 34, 4.8, '#DC2626', '#FDE047', '#FFFDF8', '#15803D')}${svgGoldenSilkTassel(25, 40, 40, '#FACC15', '#92400E', '#FFFDF8', '#DC2626')}${svgGoldenSilkTassel(95, 40, 40, '#FACC15', '#92400E', '#FFFDF8', '#DC2626')}`
      })
    },
    // Đại Tống (3 mẫu)
    { id: 'hw_dec_song_0', tier: 3, idx: 17, group: '✨ Kỳ Đầu Trang Trí Sẵn', price: 230,
      name: 'Biện Kinh Thanh Nhã Bạch Liên Trân Châu',
      render: (c) => ({
        back: `${svgHanBunFrame('chui', c.hair, c.stroke)}${svgPearlBraidedBand('#FFFDF8')}`,
        front: `${svgPeony(60, 27, 5.2, '#E0F2FE', '#FFFDF8', '#FACC15', '#0D9488')}${svgBlossom(42, 33, 3.6, '#FFFDF8', '#38BDF8', 6)}${svgBlossom(78, 33, 3.6, '#FFFDF8', '#38BDF8', 6)}${svgWhiteBlossomPearlTassel(34, 38, 28, '#E2E8F0', '#FFFDF8', '#38BDF8')}${svgWhiteBlossomPearlTassel(86, 38, 28, '#E2E8F0', '#FFFDF8', '#38BDF8')}`
      })
    },
    { id: 'hw_dec_song_1', tier: 4, idx: 18, group: '✨ Kỳ Đầu Trang Trí Sẵn', price: 340, deluxeFx: 'epic',
      name: 'Phúc Ninh Điện Hoa Quan Ngũ Sắc Châu Liên',
      render: (c) => ({
        back: `${svgHanBunFrame('lingyun', c.hair, c.stroke)}${svgPearlArch(60, 37, 25, 19, 21, 1.05, '#FFFDF8')}`,
        front: `${svgBlossom(42, 29, 4.0, '#F472B6', '#FEF08A', 5)}${svgBlossom(60, 23, 4.8, '#38BDF8', '#FEF08A', 6)}${svgBlossom(78, 29, 4.0, '#A78BFA', '#FEF08A', 5)}${svgJadeMiaoBrooch(60, 37, '#38BDF8', '#F472B6', 'teardrop')}${svgMultiPearlTassel(32, 40, 32, 3, '#FFFDF8', '#A78BFA', '#38BDF8')}${svgMultiPearlTassel(88, 40, 32, 3, '#FFFDF8', '#A78BFA', '#38BDF8')}`
      })
    },
    { id: 'hw_dec_song_2', tier: 5, idx: 19, group: '✨ Kỳ Đầu Trang Trí Sẵn', price: 450, deluxeFx: 'legend',
      name: 'Đại Tống Hoàng Hậu Long Phượng Hoa Thoa Quan',
      render: (c) => ({
        back: `${makeCrownBase('arch', c, '#FACC15', '#1E293B')}${svgPearlArch(60, 40, 31, 24, 25, 1.1, '#FFFDF8', Math.PI * 1.02, Math.PI * 1.98)}`,
        front: `${svgGoldPhoenix(60, 22, 0.82, 0, '#FEF08A', '#8F5B05', '#38BDF8', '#0EA5E9')}${svgPeony(37, 32, 4.6, '#38BDF8', '#E0F2FE', '#FEF08A', '#0F766E')}${svgPeony(83, 32, 4.6, '#38BDF8', '#E0F2FE', '#FEF08A', '#0F766E')}${svgBeadedCurtain(38, 42, '#FFFDF8', '#E0F2FE', '#FACC15', 5)}`
      })
    },
    // Đại Minh (4 mẫu)
    { id: 'hw_dec_ming_0', tier: 3, idx: 20, group: '✨ Kỳ Đầu Trang Trí Sẵn', price: 250,
      name: 'Địch Kế Điểm Thúy Lam Ngọc Trâm Vàng',
      render: (c) => ({
        back: `${svgHanBunFrame('chui', c.hair, c.stroke)}${svgFiligreeArc(60, 34, 20, 11, '#38BDF8', 1.2)}`,
        front: `${svgDiancuiFiligreeSprig(42, 31, 0.88, -1, '#0284C7', '#38BDF8', '#FACC15')}${svgDiancuiFiligreeSprig(78, 31, 0.88, 1, '#0284C7', '#38BDF8', '#FACC15')}${svgSilverDiancuiBrooch(60, 33, '#DC2626', '#0EA5E9')}${svgTassel(34, 40, 24, '#FACC15', '#0EA5E9', '#DC2626', 2, '#FFFDF8')}${svgTassel(86, 40, 24, '#FACC15', '#0EA5E9', '#DC2626', 2, '#FFFDF8')}`
      })
    },
    { id: 'hw_dec_ming_1', tier: 4, idx: 21, group: '✨ Kỳ Đầu Trang Trí Sẵn', price: 350, deluxeFx: 'epic',
      name: 'Khôn Ninh Cung Tam Long Lục Phượng Điểm Thúy',
      render: (c) => ({
        back: `${makeCrownBase('arch', c, '#0EA5E9', '#0F172A')}${svgDiancuiSideFan(28, 25, -1, '#0284C7', '#DC2626', '#FACC15')}${svgDiancuiSideFan(92, 25, 1, '#0284C7', '#DC2626', '#FACC15')}`,
        front: `${svgImperialRubyCrown(60, 23, 0.9, '#FEF08A', '#DC2626', '#0EA5E9')}${svgTempleBluePhoenix(37, 33, -1, '#0284C7', '#38BDF8', '#FACC15', '#DC2626')}${svgTempleBluePhoenix(83, 33, 1, '#0284C7', '#38BDF8', '#FACC15', '#DC2626')}${svgMultiPearlTassel(26, 43, 38, 3, '#FFFDF8', '#0EA5E9', '#DC2626')}${svgMultiPearlTassel(94, 43, 38, 3, '#FFFDF8', '#0EA5E9', '#DC2626')}`
      })
    },
    { id: 'hw_dec_ming_2', tier: 5, idx: 22, group: '✨ Kỳ Đầu Trang Trí Sẵn', price: 410, deluxeFx: 'legend',
      name: 'Đại Minh Hoàng Quý Phi Khổng Tước Kim Quan',
      render: (c) => ({
        back: `${makeCrownBase('dianzi', c, '#FACC15', '#1C1414')}${svgPeacockFeatherFan(26, 22, -1, '#0EA5E9', '#FEF08A')}${svgPeacockFeatherFan(94, 22, 1, '#0EA5E9', '#FEF08A')}`,
        front: `${svgPeacockGoldCrown(60, 21, 0.96, '#FEF08A', '#8F5B05', '#DC2626')}${svgGoldPhoenix(36, 33, 0.56, -18, '#FEF08A', '#92400E', '#DC2626', '#0EA5E9')}${svgGoldPhoenix(84, 33, 0.56, 18, '#FEF08A', '#92400E', '#DC2626', '#0EA5E9')}${svgGoldChandelierTassel(24, 43, 40, '#FACC15', '#DC2626', '#0EA5E9')}${svgGoldChandelierTassel(96, 43, 40, '#FACC15', '#DC2626', '#0EA5E9')}`
      })
    },
    { id: 'hw_dec_ming_3', tier: 5, idx: 23, group: '✨ Kỳ Đầu Trang Trí Sẵn', price: 480, deluxeFx: 'legend',
      name: 'Minh Hậu Cửu Long Tứ Phượng Thất Bảo Quan',
      render: (c) => ({
        back: `${makeCrownBase('lacedianzi', c, '#FEF08A', '#0C1A2B')}${svgSevenPlumeCrown(60, 21, 0.98, '#0284C7', '#0C4A6E', '#DC2626', '#FEF08A')}`,
        front: `${svgTwinPhoenixSunburst(60, 25, 0.94, '#FEF08A', '#8F5B05', '#DC2626', '#38BDF8')}${svgPearlArch(60, 44, 33, 22, 23, 1.08, '#FFFDF8', Math.PI * 1.04, Math.PI * 1.96)}${svgBeadedCurtain(36, 44, '#FEF08A', '#FFFDF8', '#DC2626', 6)}`
      })
    },

    // === 8 KỲ ĐẦU TRANG TRÍ SẴN ĐỘC QUYỀN NHIỆM VỤ (CHỈ MỞ BẰNG NHIỆM VỤ!) ===
    { id: 'hw_q_3', tier: 12, idx: 3, group: 'Độc Quyền Nhiệm Vụ', questOnly: true, deluxeFx: 'exclusive',
      unlockHint: 'Hoàn thành nhiệm vụ thưởng Phượng Quan Cửu Thiên Hà Quang',
      name: 'Phượng Quan Cửu Thiên Hà Quang',
      render: (c) => ({
        back: `${makeCrownBase('dalachi', c, '#FEF08A', '#3B0726')}${svgSevenPlumeCrown(60, 25, 0.88, '#F472B6', '#9D174D', '#FACC15', '#FEF08A')}`,
        front: `${svgTwinPhoenixSunburst(60, 27, 0.90, '#FEF08A', '#92400E', '#EC4899', '#38BDF8')}${svgPeony(33, 33, 5.0, '#EC4899', '#FBCFE8', '#FEF08A', '#10B981')}${svgPeony(87, 33, 5.0, '#EC4899', '#FBCFE8', '#FEF08A', '#10B981')}${svgMultiPearlTassel(20, 44, 44, 4, '#FFFDF8', '#F472B6', '#FACC15')}${svgMultiPearlTassel(100, 44, 44, 4, '#FFFDF8', '#F472B6', '#FACC15')}`
      })
    },
    { id: 'hw_q_4', tier: 12, idx: 4, group: 'Độc Quyền Nhiệm Vụ', questOnly: true, deluxeFx: 'exclusive',
      unlockHint: 'Hoàn thành nhiệm vụ thưởng Điền Tử Khổng Tước Lưu Ly Cửu Châu',
      name: 'Điền Tử Khổng Tước Lưu Ly Cửu Châu',
      render: (c) => ({
        back: `${makeCrownBase('lacedianzi', c, '#38BDF8', '#082F49')}${svgPeacockFeatherFan(24, 24, -1, '#0EA5E9', '#FEF08A')}${svgPeacockFeatherFan(96, 24, 1, '#0EA5E9', '#FEF08A')}`,
        front: `${svgPeacockGoldCrown(60, 23, 0.92, '#FEF08A', '#0369A1', '#2DD4BF')}${svgDiancuiSideFan(34, 33, -1, '#0284C7', '#2DD4BF', '#FEF08A')}${svgDiancuiSideFan(86, 33, 1, '#0284C7', '#2DD4BF', '#FEF08A')}${svgBeadedCurtain(36, 44, '#38BDF8', '#FFFDF8', '#FEF08A', 6)}`
      })
    },
    { id: 'hw_q_5', tier: 12, idx: 5, group: 'Độc Quyền Nhiệm Vụ', questOnly: true, deluxeFx: 'exclusive',
      unlockHint: 'Hoàn thành nhiệm vụ thưởng Đại Lạp Sí Minh Nguyệt Tuyết Liên',
      name: 'Đại Lạp Sí Minh Nguyệt Tuyết Liên',
      render: (c) => ({
        back: `${makeCrownBase('dalachi', c, '#E0F2FE', '#1E1B4B')}${svgPearlArch(60, 44, 38, 28, 27, 1.05, '#E0F2FE', Math.PI * 1.02, Math.PI * 1.98)}`,
        front: `${svgSilverLaceMedallion(60, 24, 6.6, '#BAE6FD')}${svgIceBlueFloralCluster(32, 29, -1)}${svgIceBlueFloralCluster(88, 29, 1)}${svgButterfly(44, 34, 0.72, -16, '#E0F2FE', '#38BDF8', '#FEF08A')}${svgButterfly(76, 34, 0.72, 16, '#E0F2FE', '#38BDF8', '#FEF08A')}${svgWhiteBlossomPearlTassel(20, 44, 45, '#E0F2FE', '#FFFDF8', '#38BDF8')}${svgWhiteBlossomPearlTassel(100, 44, 45, '#E0F2FE', '#FFFDF8', '#38BDF8')}`
      })
    },
    { id: 'hw_q_6', tier: 12, idx: 6, group: 'Độc Quyền Nhiệm Vụ', questOnly: true, deluxeFx: 'exclusive',
      unlockHint: 'Hoàn thành nhiệm vụ thưởng Thịnh Đường Mẫu Đơn Kim Phượng Bộ Diêu',
      name: 'Thịnh Đường Mẫu Đơn Kim Phượng Bộ Diêu',
      render: (c) => ({
        back: `${svgHanBunFrame('lingyun', c.hair, c.stroke)}${svgSevenPlumeCrown(60, 24, 0.88, '#FACC15', '#B45309', '#E11D48', '#FEF08A')}`,
        front: `${svgGoldPhoenix(60, 24, 0.90, 0, '#FEF08A', '#92400E', '#E11D48', '#FACC15')}${svgPeony(35, 32, 5.4, '#BE123C', '#FB7185', '#FEF08A', '#10B981')}${svgPeony(85, 32, 5.4, '#BE123C', '#FB7185', '#FEF08A', '#10B981')}${svgGoldChandelierTassel(24, 41, 44, '#FEF08A', '#E11D48', '#FACC15')}${svgGoldChandelierTassel(96, 41, 44, '#FEF08A', '#E11D48', '#FACC15')}`
      })
    },
    { id: 'hw_q_7', tier: 12, idx: 7, group: 'Độc Quyền Nhiệm Vụ', questOnly: true, deluxeFx: 'exclusive',
      unlockHint: 'Hoàn thành nhiệm vụ thưởng Đại Minh Lục Long Tam Phượng Quan',
      name: 'Đại Minh Lục Long Tam Phượng Quan',
      render: (c) => ({
        back: `${makeCrownBase('arch', c, '#FEF08A', '#1E1B4B')}${svgSevenPlumeCrown(60, 25, 0.86, '#0284C7', '#1E3A8A', '#DC2626', '#FEF08A')}`,
        front: `${svgImperialRubyCrown(60, 24, 0.94, '#FEF08A', '#DC2626', '#0EA5E9')}${svgGoldPhoenix(34, 33, 0.62, -22, '#FEF08A', '#8F5B05', '#DC2626', '#0EA5E9')}${svgGoldPhoenix(86, 33, 0.62, 22, '#FEF08A', '#8F5B05', '#DC2626', '#0EA5E9')}${svgBeadedCurtain(35, 44, '#FEF08A', '#FFFDF8', '#0EA5E9', 6)}`
      })
    },
    { id: 'hw_q_8', tier: 12, idx: 8, group: 'Độc Quyền Nhiệm Vụ', questOnly: true, deluxeFx: 'exclusive',
      unlockHint: 'Hoàn thành nhiệm vụ thưởng Đại Tống Bách Hoa Trân Châu Quan',
      name: 'Đại Tống Bách Hoa Trân Châu Quan',
      render: (c) => ({
        back: `${svgHanBunFrame('lingyun', c.hair, c.stroke)}${svgPearlArch(60, 38, 29, 24, 27, 1.15, '#FFFDF8', Math.PI * 1.0, Math.PI * 2.0)}`,
        front: `${svgPeony(60, 23, 5.4, '#F472B6', '#FFFDF8', '#FACC15', '#10B981')}${svgBlossom(39, 30, 4.2, '#38BDF8', '#FEF08A', 6)}${svgBlossom(81, 30, 4.2, '#C084FC', '#FEF08A', 6)}${svgBlossom(49, 36, 3.6, '#FEF08A', '#EC4899', 5)}${svgBlossom(71, 36, 3.6, '#FEF08A', '#EC4899', 5)}${svgMultiPearlTassel(26, 42, 42, 4, '#FFFDF8', '#F472B6', '#38BDF8')}${svgMultiPearlTassel(94, 42, 42, 4, '#FFFDF8', '#F472B6', '#38BDF8')}`
      })
    },
    { id: 'hw_q_9', tier: 12, idx: 9, group: 'Độc Quyền Nhiệm Vụ', questOnly: true, deluxeFx: 'exclusive',
      unlockHint: 'Hoàn thành nhiệm vụ thưởng Đại Hán Kim Bộ Dao Phỉ Thúy',
      name: 'Đại Hán Kim Bộ Dao Phỉ Thúy',
      render: (c) => ({
        back: `${svgHanBunFrame('feixian', c.hair, c.stroke)}${svgFiligreeArc(60, 32, 26, 15, '#FACC15', 1.35)}`,
        front: `${svgHanBuyaoCrown(60, 23, 0.98, '#FEF08A', '#10B981', '#FFFDF8')}${svgRuyi(37, 32, 0.9, -22, '#10B981', '#FEF08A')}${svgRuyi(83, 32, 0.9, 22, '#10B981', '#FEF08A')}${svgLadderPearlTassel(25, 40, 44, '#FEF08A', '#10B981')}${svgLadderPearlTassel(95, 40, 44, '#FEF08A', '#10B981')}`
      })
    },
    { id: 'hw_q_10', tier: 12, idx: 10, group: 'Độc Quyền Nhiệm Vụ', questOnly: true, deluxeFx: 'exclusive',
      unlockHint: 'Hoàn thành nhiệm vụ thưởng Đại Tần Huyền Điểu Kim Nhật Quan',
      name: 'Đại Tần Huyền Điểu Kim Nhật Quan',
      render: (c) => ({
        back: `${svgHanBunFrame('lingyun', c.hair, c.stroke)}${svgSevenPlumeCrown(60, 24, 0.88, '#18181B', '#FACC15', '#DC2626', '#FEF08A')}`,
        front: `${svgTwinPhoenixSunburst(60, 26, 0.90, '#FEF08A', '#78350F', '#DC2626', '#FACC15')}${svgBianFangBar(35, 42, '#FACC15', '#78350F', '#DC2626')}${svgShouRedTassel(24, 41, 42, '#FEF08A', '#DC2626')}${svgShouRedTassel(96, 41, 42, '#FEF08A', '#DC2626')}`
      })
    }
  ];

  // ---- 4. MŨ MẤN TRANG TRÍ SẴN (BÁN GIÁ HỢP LÝ) + 8 MŨ ĐỘC QUYỀN NHIỆM VỤ 4 TRIỀU ĐẠI VIỆT ----
  const NEW_VN_HEADS = [
    // Triều Lý (5 mẫu)
    { id: 'vnhw_dec_ly_0', tier: 2, idx: 40, group: '✨ Mũ Mấn Trang Trí Sẵn', price: 200,
      name: 'Mấn Liên Hoa Bạch Ngọc Thăng Long',
      render: () => ({
        back: svgVnKhanVanhDay('#0F766E', '#FEF08A', '#CCFBF1', 'petit', true, '#FFFDF8'),
        front: `${svgPeony(60, 30, 5.2, '#FFFDF8', '#CCFBF1', '#FACC15', '#10B981')}${svgBlossom(40, 37, 3.2, '#FEF08A', '#10B981', 6)}${svgBlossom(80, 37, 3.2, '#FEF08A', '#10B981', 6)}${svgTassel(31, 44, 24, '#FEF08A', '#10B981', '#FFFDF8', 2, '#FFFDF8')}${svgTassel(89, 44, 24, '#FEF08A', '#10B981', '#FFFDF8', 2, '#FFFDF8')}`
      })
    },
    { id: 'vnhw_dec_ly_1', tier: 3, idx: 41, group: '✨ Mũ Mấn Trang Trí Sẵn', price: 280, deluxeFx: 'epic',
      name: 'Hoa Quan Sen Vàng Diên Hựu Rèm Châu',
      render: () => {
        const m = svgVnMuLienHoa('#FACC15', '#F472B6', '#10B981', true);
        return { back: m.back, front: `${m.front}${svgBeadedCurtain(38, 44, '#FEF08A', '#FFFDF8', '#F472B6', 5)}` };
      }
    },
    { id: 'vnhw_dec_ly_2', tier: 4, idx: 42, group: '✨ Mũ Mấn Trang Trí Sẵn', price: 340, deluxeFx: 'epic',
      name: 'Mũ Phượng Hoàng Ngọc Bích Lý Triều',
      render: () => {
        const m = svgVnMuCuuPhuong('#065F46', '#FEF08A', '#10B981', '#38BDF8', 7, 'ly');
        return { back: m.back, front: `${m.front}${svgMultiPearlTassel(23, 45, 36, 3, '#FFFDF8', '#10B981', '#FEF08A')}${svgMultiPearlTassel(97, 45, 36, 3, '#FFFDF8', '#10B981', '#FEF08A')}` };
      }
    },
    { id: 'vnhw_dec_ly_3', tier: 5, idx: 43, group: '✨ Mũ Mấn Trang Trí Sẵn', price: 410, deluxeFx: 'legend',
      name: 'Liên Hoa Kim Quan Thất Bảo Đại Việt',
      render: () => {
        const m = svgVnMuLienHoa('#FEF08A', '#FB7185', '#0EA5E9', true);
        return {
          back: `${m.back}${svgSevenPlumeCrown(60, 22, 0.86, '#FEF08A', '#B45309', '#DC2626', '#FFFDF8')}`,
          front: `${m.front}${svgGoldPhoenix(60, 24, 0.72, 0, '#FEF08A', '#8F5B05', '#DC2626', '#0EA5E9')}${svgGoldenSilkTassel(24, 46, 38, '#FACC15', '#92400E', '#FFFDF8', '#DC2626')}${svgGoldenSilkTassel(96, 46, 38, '#FACC15', '#92400E', '#FFFDF8', '#DC2626')}`
        };
      }
    },
    { id: 'vnhw_dec_ly_4', tier: 5, idx: 44, group: '✨ Mũ Mấn Trang Trí Sẵn', price: 460, deluxeFx: 'legend',
      name: 'Mũ Cửu Liên Hoàng Kim Thăng Long Đế Hậu',
      render: () => {
        const m = svgVnMuCuuPhuong('#991B1B', '#FEF08A', '#FACC15', '#10B981', 9, 'ly');
        return {
          back: `${m.back}${svgPearlArch(60, 44, 38, 28, 25, 1.05, '#FFFDF8', Math.PI * 1.04, Math.PI * 1.96)}`,
          front: `${m.front}${svgTwinPhoenixSunburst(60, 24, 0.84, '#FEF08A', '#92400E', '#DC2626', '#10B981')}`
        };
      }
    },
    // Triều Trần (5 mẫu)
    { id: 'vnhw_dec_tran_0', tier: 2, idx: 45, group: '✨ Mũ Mấn Trang Trí Sẵn', price: 210,
      name: 'Khăn Vấn Cúc Dây Lục Bảo Thiên Trường',
      render: () => ({
        back: '',
        front: `${svgVnKhanVan('#064E3B', '#FACC15', 3, '#34D399', true)}${svgBlossom(42, 37, 3.6, '#FEF08A', '#065F46', 8)}${svgBlossom(60, 32, 4.4, '#FACC15', '#065F46', 8)}${svgBlossom(78, 37, 3.6, '#FEF08A', '#065F46', 8)}${svgTwoTierPearlBeadTassel(34, 44, 26, '#FACC15', '#34D399', '#FFFDF8')}${svgTwoTierPearlBeadTassel(86, 44, 26, '#FACC15', '#34D399', '#FFFDF8')}`
      })
    },
    { id: 'vnhw_dec_tran_1', tier: 3, idx: 46, group: '✨ Mũ Mấn Trang Trí Sẵn', price: 290, deluxeFx: 'epic',
      name: 'Mấn Phượng Vàng San Hô Triều Trần',
      render: () => ({
        back: svgVnKhanVanhDay('#991B1B', '#FACC15', '#FCA5A5', 'mid', true, '#DC2626'),
        front: `${svgGoldPhoenix(60, 26, 0.72, 0, '#FEF08A', '#8F5B05', '#DC2626', '#F59E0B')}${svgPeony(36, 35, 4.4, '#DC2626', '#FCA5A5', '#FEF08A', '#16A34A')}${svgPeony(84, 35, 4.4, '#DC2626', '#FCA5A5', '#FEF08A', '#16A34A')}${svgShouRedTassel(27, 45, 34, '#FACC15', '#DC2626')}${svgShouRedTassel(93, 45, 34, '#FACC15', '#DC2626')}`
      })
    },
    { id: 'vnhw_dec_tran_2', tier: 4, idx: 47, group: '✨ Mũ Mấn Trang Trí Sẵn', price: 350, deluxeFx: 'epic',
      name: 'Hoa Quan Bạch Hạc Ngọc Trai Cố Đô',
      render: () => {
        const m = svgVnMuHoaQuanLe('#1E3A8A', '#FEF08A', '#38BDF8', true);
        return {
          back: `${m.back}${svgPearlArch(60, 44, 34, 24, 21, 1.0, '#FFFDF8', Math.PI * 1.05, Math.PI * 1.95)}`,
          front: `${m.front}${svgButterfly(38, 33, 0.66, -20, '#E0F2FE', '#FEF08A', '#38BDF8')}${svgButterfly(82, 33, 0.66, 20, '#E0F2FE', '#FEF08A', '#38BDF8')}${svgWhiteBlossomPearlTassel(25, 45, 36, '#FEF08A', '#FFFDF8', '#38BDF8')}${svgWhiteBlossomPearlTassel(95, 45, 36, '#FEF08A', '#FFFDF8', '#38BDF8')}`
        };
      }
    },
    { id: 'vnhw_dec_tran_3', tier: 5, idx: 48, group: '✨ Mũ Mấn Trang Trí Sẵn', price: 420, deluxeFx: 'legend',
      name: 'Mũ Ngũ Phượng Kim Ti Bạch Đằng',
      render: () => {
        const m = svgVnMuCuuPhuong('#78350F', '#FEF08A', '#DC2626', '#FACC15', 7, 'tran');
        return {
          back: `${m.back}${svgSevenPlumeCrown(60, 22, 0.88, '#FACC15', '#78350F', '#DC2626', '#FEF08A')}`,
          front: `${m.front}${svgGoldChandelierTassel(24, 46, 40, '#FEF08A', '#DC2626', '#10B981')}${svgGoldChandelierTassel(96, 46, 40, '#FEF08A', '#DC2626', '#10B981')}`
        };
      }
    },
    { id: 'vnhw_dec_tran_4', tier: 5, idx: 49, group: '✨ Mũ Mấn Trang Trí Sẵn', price: 470, deluxeFx: 'legend',
      name: 'Phượng Quan Hắc Kim Hoàng Hậu Nhà Trần',
      render: () => {
        const m = svgVnMuCuuPhuong('#181416', '#FEF08A', '#DC2626', '#38BDF8', 9, 'tran');
        return {
          back: `${m.back}${svgPeacockFeatherFan(24, 24, -1, '#FACC15', '#DC2626')}${svgPeacockFeatherFan(96, 24, 1, '#FACC15', '#DC2626')}`,
          front: `${m.front}${svgBeadedCurtain(36, 45, '#FEF08A', '#FFFDF8', '#DC2626', 6)}`
        };
      }
    },
    // Triều Hậu Lê (5 mẫu)
    { id: 'vnhw_dec_le_0', tier: 2, idx: 50, group: '✨ Mũ Mấn Trang Trí Sẵn', price: 220,
      name: 'Khăn Vành Dây Đông Kinh Hoa Mai Vàng',
      render: () => ({
        back: svgVnKhanVanhDay('#B45309', '#FEF08A', '#FDE047', 'mid', true, '#DC2626'),
        front: `${svgBlossom(38, 34, 4.2, '#FEF08A', '#DC2626', 5)}${svgBlossom(60, 28, 5.0, '#FDE047', '#DC2626', 5)}${svgBlossom(82, 34, 4.2, '#FEF08A', '#DC2626', 5)}${svgGoldenSilkTassel(27, 45, 32, '#FACC15', '#92400E', '#FFFDF8', '#DC2626')}${svgGoldenSilkTassel(93, 45, 32, '#FACC15', '#92400E', '#FFFDF8', '#DC2626')}`
      })
    },
    { id: 'vnhw_dec_le_1', tier: 3, idx: 51, group: '✨ Mũ Mấn Trang Trí Sẵn', price: 310, deluxeFx: 'epic',
      name: 'Mũ Tam Phượng Lam Sơn Điểm Thúy',
      render: () => {
        const m = svgVnMuCuuPhuong('#1E3A8A', '#FACC15', '#0EA5E9', '#10B981', 5, 'le');
        return {
          back: `${m.back}${svgDiancuiSideFan(26, 28, -1, '#0284C7', '#10B981', '#FACC15')}${svgDiancuiSideFan(94, 28, 1, '#0284C7', '#10B981', '#FACC15')}`,
          front: `${m.front}${svgMultiPearlTassel(24, 45, 34, 3, '#FFFDF8', '#0EA5E9', '#FACC15')}${svgMultiPearlTassel(96, 45, 34, 3, '#FFFDF8', '#0EA5E9', '#FACC15')}`
        };
      }
    },
    { id: 'vnhw_dec_le_2', tier: 4, idx: 52, group: '✨ Mũ Mấn Trang Trí Sẵn', price: 360, deluxeFx: 'epic',
      name: 'Hoa Quan Kim Loan Hồng Ngọc Kính Thiên',
      render: () => {
        const m = svgVnMuHoaQuanLe('#991B1B', '#FEF08A', '#F43F5E', true);
        return {
          back: m.back,
          front: `${m.front}${svgImperialRubyCrown(60, 24, 0.88, '#FEF08A', '#DC2626', '#14B8A6')}${svgShouRedTassel(24, 46, 38, '#FEF08A', '#DC2626')}${svgShouRedTassel(96, 46, 38, '#FEF08A', '#DC2626')}`
        };
      }
    },
    { id: 'vnhw_dec_le_3', tier: 5, idx: 53, group: '✨ Mũ Mấn Trang Trí Sẵn', price: 430, deluxeFx: 'legend',
      name: 'Mũ Thất Phượng Lưu Ly Hậu Lê',
      render: () => {
        const m = svgVnMuCuuPhuong('#312E81', '#FEF08A', '#38BDF8', '#A855F7', 7, 'le');
        return {
          back: `${m.back}${svgSevenPlumeCrown(60, 21, 0.9, '#38BDF8', '#312E81', '#A855F7', '#FEF08A')}`,
          front: `${m.front}${svgMultiPearlTassel(22, 46, 42, 4, '#FFFDF8', '#A855F7', '#38BDF8')}${svgMultiPearlTassel(98, 46, 42, 4, '#FFFDF8', '#A855F7', '#38BDF8')}`
        };
      }
    },
    { id: 'vnhw_dec_le_4', tier: 5, idx: 54, group: '✨ Mũ Mấn Trang Trí Sẵn', price: 470, deluxeFx: 'legend',
      name: 'Mũ Cửu Phượng Hoàng Đế Hậu Đông Kinh',
      render: () => {
        const m = svgVnMuCuuPhuong('#7F1D1D', '#FEF08A', '#FACC15', '#DC2626', 9, 'le');
        return {
          back: `${m.back}${svgSevenPlumeCrown(60, 19, 0.96, '#FEF08A', '#991B1B', '#DC2626', '#FFFDF8')}`,
          front: `${m.front}${svgBeadedCurtain(35, 45, '#FEF08A', '#FFFDF8', '#DC2626', 6)}`
        };
      }
    },
    // Triều Nguyễn (5 mẫu)
    { id: 'vnhw_dec_ng_0', tier: 3, idx: 55, group: '✨ Mũ Mấn Trang Trí Sẵn', price: 230,
      name: 'Khăn Vành Dây Tím Huế Ngọc Trai Kép',
      render: () => ({
        back: svgVnKhanVanhDay('#581C87', '#FDE047', '#E9D5FF', 'mid', true, '#F472B6'),
        front: `${svgPearlArch(60, 45, 34, 24, 21, 1.0, '#FFFDF8', Math.PI * 1.06, Math.PI * 1.94)}${svgPeony(60, 29, 5.2, '#A855F7', '#F3E8FF', '#FEF08A', '#10B981')}${svgMultiPearlTassel(26, 45, 32, 3, '#FFFDF8', '#C084FC', '#FDE047')}${svgMultiPearlTassel(94, 45, 32, 3, '#FFFDF8', '#C084FC', '#FDE047')}`
      })
    },
    { id: 'vnhw_dec_ng_1', tier: 4, idx: 56, group: '✨ Mũ Mấn Trang Trí Sẵn', price: 320, deluxeFx: 'epic',
      name: 'Khăn Vành Dây Pháp Lam Song Phượng Phú Xuân',
      render: () => ({
        back: svgVnKhanVanhDay('#0E7490', '#FACC15', '#A5F3FC', 'grand', true, '#10B981'),
        front: `${svgGoldPhoenix(36, 31, 0.6, -20, '#FEF08A', '#0E7490', '#DC2626', '#10B981')}${svgGoldPhoenix(84, 31, 0.6, 20, '#FEF08A', '#0E7490', '#DC2626', '#10B981')}${svgVnPhapLamCrest(60, 28, 1.12)}${svgMultiPearlTassel(22, 46, 38, 3, '#FFFDF8', '#06B6D4', '#FACC15')}${svgMultiPearlTassel(98, 46, 38, 3, '#FFFDF8', '#06B6D4', '#FACC15')}`
      })
    },
    { id: 'vnhw_dec_ng_2', tier: 4, idx: 57, group: '✨ Mũ Mấn Trang Trí Sẵn', price: 380, deluxeFx: 'epic',
      name: 'Mũ Thất Phượng Khổng Tước Đại Nội',
      render: () => {
        const m = svgVnMuCuuPhuong('#0F766E', '#FEF08A', '#14B8A6', '#0EA5E9', 7, 'nguyen');
        return {
          back: `${m.back}${svgPeacockFeatherFan(24, 24, -1, '#14B8A6', '#FEF08A')}${svgPeacockFeatherFan(96, 24, 1, '#14B8A6', '#FEF08A')}`,
          front: `${m.front}${svgPeacockGoldCrown(60, 21, 0.88, '#FEF08A', '#0F766E', '#14B8A6')}`
        };
      }
    },
    { id: 'vnhw_dec_ng_3', tier: 5, idx: 58, group: '✨ Mũ Mấn Trang Trí Sẵn', price: 440, deluxeFx: 'legend',
      name: 'Mũ Cửu Phượng Nam Phương Hoàng Kim Châu',
      render: () => ({
        back: `${svgVnKhanVanhDay('#CA8A04', '#FEF08A', '#FFFDF8', 'grand', true, '#DC2626')}${svgSevenPlumeCrown(60, 22, 0.9, '#FEF08A', '#92400E', '#DC2626', '#FFFDF8')}`,
        front: `${svgPearlArch(60, 46, 41, 30, 27, 1.15, '#FFFDF8', Math.PI * 1.04, Math.PI * 1.96)}${svgTwinPhoenixSunburst(60, 25, 0.86, '#FEF08A', '#8F5B05', '#DC2626', '#0EA5E9')}${svgGoldenSilkTassel(20, 46, 44, '#FACC15', '#92400E', '#FFFDF8', '#DC2626')}${svgGoldenSilkTassel(100, 46, 44, '#FACC15', '#92400E', '#FFFDF8', '#DC2626')}`
      })
    },
    { id: 'vnhw_dec_ng_4', tier: 5, idx: 59, group: '✨ Mũ Mấn Trang Trí Sẵn', price: 480, deluxeFx: 'legend',
      name: 'Phượng Quan Đại Triều Cửu Long Phú Xuân',
      render: () => {
        const m = svgVnMuCuuPhuong('#7F1D1D', '#FEF08A', '#DC2626', '#0EA5E9', 9, 'nguyen');
        return {
          back: `${m.back}${svgSevenPlumeCrown(60, 24, 0.86, '#FEF08A', '#7F1D1D', '#DC2626', '#38BDF8')}`,
          front: `${m.front}${svgVnPhapLamCrest(60, 35, 1.0)}${svgBeadedCurtain(35, 46, '#FEF08A', '#FFFDF8', '#DC2626', 6)}${svgMultiPearlTassel(20, 46, 44, 4, '#FFFDF8', '#FACC15', '#DC2626')}${svgMultiPearlTassel(100, 46, 44, 4, '#FFFDF8', '#FACC15', '#DC2626')}`
        };
      }
    },

    // === 8 MŨ MẤN TRANG TRÍ SẴN ĐỘC QUYỀN NHIỆM VỤ ĐẠI VIỆT ===
    { id: 'vnhw_q_3', tier: 12, idx: 3, group: 'Độc Quyền Nhiệm Vụ', questOnly: true, deluxeFx: 'exclusive',
      unlockHint: 'Hoàn thành nhiệm vụ thưởng Mũ Cửu Phượng Hoàng Hà Đại Việt',
      name: 'Mũ Cửu Phượng Hoàng Hà Đại Việt',
      render: () => {
        const m = svgVnMuCuuPhuong('#831843', '#FEF08A', '#EC4899', '#38BDF8', 9, 'nguyen');
        return {
          back: `${m.back}${svgSevenPlumeCrown(60, 24, 0.86, '#F472B6', '#831843', '#FACC15', '#FEF08A')}`,
          front: `${m.front}${svgTwinPhoenixSunburst(60, 26, 0.86, '#FEF08A', '#9D174D', '#EC4899', '#38BDF8')}${svgMultiPearlTassel(21, 46, 44, 4, '#FFFDF8', '#F472B6', '#FACC15')}${svgMultiPearlTassel(99, 46, 44, 4, '#FFFDF8', '#F472B6', '#FACC15')}`
        };
      }
    },
    { id: 'vnhw_q_4', tier: 12, idx: 4, group: 'Độc Quyền Nhiệm Vụ', questOnly: true, deluxeFx: 'exclusive',
      unlockHint: 'Hoàn thành nhiệm vụ thưởng Khăn Vành Dây Khổng Tước Pháp Lam',
      name: 'Khăn Vành Dây Khổng Tước Pháp Lam',
      render: () => ({
        back: `${svgVnKhanVanhDay('#0C4A6E', '#FEF08A', '#7DD3FC', 'grand', true, '#2DD4BF')}${svgPeacockFeatherFan(22, 24, -1, '#0EA5E9', '#FEF08A')}${svgPeacockFeatherFan(98, 24, 1, '#0EA5E9', '#FEF08A')}`,
        front: `${svgPeacockGoldCrown(60, 23, 0.92, '#FEF08A', '#0369A1', '#2DD4BF')}${svgVnPhapLamCrest(60, 35, 1.05)}${svgBeadedCurtain(36, 46, '#38BDF8', '#FFFDF8', '#FEF08A', 6)}`
      })
    },
    { id: 'vnhw_q_5', tier: 12, idx: 5, group: 'Độc Quyền Nhiệm Vụ', questOnly: true, deluxeFx: 'exclusive',
      unlockHint: 'Hoàn thành nhiệm vụ thưởng Mũ Bạch Liên Minh Nguyệt Thăng Long',
      name: 'Mũ Bạch Liên Minh Nguyệt Thăng Long',
      render: () => {
        const m = svgVnMuLienHoa('#E0F2FE', '#FFFDF8', '#38BDF8', true);
        return {
          back: `${m.back}${svgPearlArch(60, 44, 36, 27, 25, 1.08, '#E0F2FE', Math.PI * 1.02, Math.PI * 1.98)}`,
          front: `${m.front}${svgSilverLaceMedallion(60, 25, 6.2, '#BAE6FD')}${svgWhiteBlossomPearlTassel(22, 45, 44, '#E0F2FE', '#FFFDF8', '#38BDF8')}${svgWhiteBlossomPearlTassel(98, 45, 44, '#E0F2FE', '#FFFDF8', '#38BDF8')}`
        };
      }
    },
    { id: 'vnhw_q_6', tier: 12, idx: 6, group: 'Độc Quyền Nhiệm Vụ', questOnly: true, deluxeFx: 'exclusive',
      unlockHint: 'Hoàn thành nhiệm vụ thưởng Hoa Quan Mẫu Đơn Đông Kinh Hoàng Kim',
      name: 'Hoa Quan Mẫu Đơn Đông Kinh Hoàng Kim',
      render: () => {
        const m = svgVnMuHoaQuanLe('#991B1B', '#FEF08A', '#FACC15', true);
        return {
          back: `${m.back}${svgSevenPlumeCrown(60, 24, 0.86, '#FACC15', '#991B1B', '#E11D48', '#FEF08A')}`,
          front: `${m.front}${svgPeony(35, 34, 5.0, '#BE123C', '#FB7185', '#FEF08A', '#10B981')}${svgPeony(85, 34, 5.0, '#BE123C', '#FB7185', '#FEF08A', '#10B981')}${svgGoldChandelierTassel(22, 46, 44, '#FEF08A', '#E11D48', '#FACC15')}${svgGoldChandelierTassel(98, 46, 44, '#FEF08A', '#E11D48', '#FACC15')}`
        };
      }
    },
    { id: 'vnhw_q_7', tier: 12, idx: 7, group: 'Độc Quyền Nhiệm Vụ', questOnly: true, deluxeFx: 'exclusive',
      unlockHint: 'Hoàn thành nhiệm vụ thưởng Mũ Long Phượng Đại Triều Phú Xuân',
      name: 'Mũ Long Phượng Đại Triều Phú Xuân',
      render: () => {
        const m = svgVnMuCuuPhuong('#1E1B4B', '#FEF08A', '#DC2626', '#0EA5E9', 9, 'nguyen');
        return {
          back: `${m.back}${svgSevenPlumeCrown(60, 24, 0.86, '#0284C7', '#1E1B4B', '#DC2626', '#FEF08A')}`,
          front: `${m.front}${svgImperialRubyCrown(60, 24, 0.92, '#FEF08A', '#DC2626', '#0EA5E9')}${svgBeadedCurtain(35, 46, '#FEF08A', '#FFFDF8', '#0EA5E9', 6)}`
        };
      }
    },
    { id: 'vnhw_q_8', tier: 12, idx: 8, group: 'Độc Quyền Nhiệm Vụ', questOnly: true, deluxeFx: 'exclusive',
      unlockHint: 'Hoàn thành nhiệm vụ thưởng Mũ Bách Hoa Trân Châu Cố Đô',
      name: 'Mũ Bách Hoa Trân Châu Cố Đô',
      render: () => ({
        back: `${svgVnKhanVanhDay('#7C2D12', '#FEF08A', '#FFFDF8', 'grand', true, '#F472B6')}${svgPearlArch(60, 45, 41, 30, 29, 1.15, '#FFFDF8', Math.PI * 1.02, Math.PI * 1.98)}`,
        front: `${svgPeony(60, 23, 5.6, '#F472B6', '#FFFDF8', '#FACC15', '#10B981')}${svgBlossom(36, 33, 4.2, '#38BDF8', '#FEF08A', 6)}${svgBlossom(84, 33, 4.2, '#C084FC', '#FEF08A', 6)}${svgMultiPearlTassel(22, 46, 43, 4, '#FFFDF8', '#F472B6', '#38BDF8')}${svgMultiPearlTassel(98, 46, 43, 4, '#FFFDF8', '#F472B6', '#38BDF8')}`
      })
    },
    { id: 'vnhw_q_9', tier: 12, idx: 9, group: 'Độc Quyền Nhiệm Vụ', questOnly: true, deluxeFx: 'exclusive',
      unlockHint: 'Hoàn thành nhiệm vụ thưởng Khăn Vấn Kim Bộ Dao Ngọc Bích',
      name: 'Khăn Vấn Kim Bộ Dao Ngọc Bích',
      render: () => ({
        back: `${svgVnKhanVanhDay('#065F46', '#FEF08A', '#6EE7B7', 'grand', true, '#10B981')}`,
        front: `${svgHanBuyaoCrown(60, 22, 1.02, '#FEF08A', '#10B981', '#FFFDF8')}${svgRuyi(35, 34, 0.88, -22, '#10B981', '#FEF08A')}${svgRuyi(85, 34, 0.88, 22, '#10B981', '#FEF08A')}${svgLadderPearlTassel(22, 45, 44, '#FEF08A', '#10B981')}${svgLadderPearlTassel(98, 45, 44, '#FEF08A', '#10B981')}`
      })
    },
    { id: 'vnhw_q_10', tier: 12, idx: 10, group: 'Độc Quyền Nhiệm Vụ', questOnly: true, deluxeFx: 'exclusive',
      unlockHint: 'Hoàn thành nhiệm vụ thưởng Mũ Lạc Hồng Nhật Nguyệt Hoàng Kim',
      name: 'Mũ Lạc Hồng Nhật Nguyệt Hoàng Kim',
      render: () => {
        const m = svgVnMuCuuPhuong('#18181B', '#FEF08A', '#DC2626', '#FACC15', 9, 'ly');
        return {
          back: `${m.back}${svgSevenPlumeCrown(60, 24, 0.86, '#18181B', '#FACC15', '#DC2626', '#FEF08A')}`,
          front: `${m.front}${svgTwinPhoenixSunburst(60, 26, 0.88, '#FEF08A', '#78350F', '#DC2626', '#FACC15')}${svgShouRedTassel(22, 46, 44, '#FEF08A', '#DC2626')}${svgShouRedTassel(98, 46, 44, '#FEF08A', '#DC2626')}`
        };
      }
    }
  ];

  // ---- 5. BIẾN THỂ TRANG PHỤC NỮ CHO 10 TRIỀU ĐẠI (20 TQ + 14 VN + 2 ĐỘC QUYỀN NV) ----
  const NEW_TQ_ROBES = [
    { id: 'rb_ext_qin_0', tier: 4, cut: 0, group: 'Đại Tần', price: 290, deluxeFx: 'epic', name: 'Khúc Cư Thâm Y Hắc Kim Hàm Dương',
      render: (rc) => `${svgHanFretworkCollar('#181416', '#991B1B', rc.innerCollar, '#FACC15', 'quju')}${svgDragonRoundel(34, 111, 5.4, '#1C1917', '#FACC15', '#DC2626', 5)}${svgDragonRoundel(86, 111, 5.4, '#1C1917', '#FACC15', '#DC2626', 5)}` },
    { id: 'rb_ext_qin_1', tier: 5, cut: 1, group: 'Đại Tần', price: 420, deluxeFx: 'legend', name: 'Đại Tần Hoàng Hậu Huyền Điểu Lễ Phục',
      render: (rc) => `${svgSeawaves(116, '#FEF08A', '#181416')}${svgHanFretworkCollar('#141012', '#7F1D1D', '#FFFBEB', '#FEF08A', 'quju')}${svgCloudCollar('#7F1D1D', '#FEF08A', 8, '#DC2626')}${svgGoldPhoenix(60, 111, 0.65, 0, '#FEF08A', '#78350F', '#DC2626', '#F59E0B')}` },
    { id: 'rb_ext_han_0', tier: 3, cut: 0, group: 'Đại Hán', price: 240, name: 'Trực Cư Bích Ngọc Vị Ương Cung',
      render: (rc) => `${svgHanFretworkCollar('#0F766E', '#134E4A', '#F0FDFA', '#FDE047', 'zhiju')}${svgPeony(60, 112, 4.8, '#10B981', '#A7F3D0', '#FEF08A')}${svgYaJin(78, 107, '#0F766E', '#FDE047')}` },
    { id: 'rb_ext_han_1', tier: 5, cut: 1, group: 'Đại Hán', price: 430, deluxeFx: 'legend', name: 'Tiêu Phòng Điện Kim Phượng Khúc Cư',
      render: (rc) => `${svgSeawaves(116, '#FEF08A', '#7F1D1D')}${svgHanFretworkCollar('#7F1D1D', '#B91C1C', '#FFFDF5', '#FEF08A', 'quju')}${svgPearlStrand(41, 93, 60, 114, 79, 93, 15, 1.05, '#FFFDF8', '#FACC15', 4)}${svgGoldPhoenix(60, 110, 0.62, 0, '#FEF08A', '#8F5B05', '#DC2626', '#38BDF8')}` },
    { id: 'rb_ext_tang_0', tier: 3, cut: 0, group: 'Đại Đường', price: 260, name: 'Tề Hung Nhu Quần Hoa Đào Trường An',
      render: (rc) => `<path d="M40 94 Q60 105 80 94 L84 120 L36 120 Z" fill="${rc.robeA}" stroke="#FEF08A" stroke-width="1.1"/><rect x="36" y="104" width="48" height="4.8" rx="1.2" fill="#BE123C" stroke="#FEF08A" stroke-width="0.8"/>${svgPeony(60, 106.4, 3.8, '#EC4899', '#FCE7F3', '#FEF08A')}<path d="M32 95 Q24 108 26 120 M88 95 Q96 108 94 120" fill="none" stroke="#FBCFE8" stroke-width="3.2" opacity="0.75"/>` },
    { id: 'rb_ext_tang_1', tier: 4, cut: 1, group: 'Đại Đường', price: 360, deluxeFx: 'epic', name: 'Nghê Thường Phi Bạch Đại Minh Cung',
      render: (rc) => `${svgWhiteCloudCollar('#FFFDF8', '#F472B6', '#FACC15')}<rect x="34" y="106" width="52" height="5.2" rx="1.4" fill="#9D174D" stroke="#FEF08A" stroke-width="0.9"/>${svgButterfly(42, 112, 0.56, -15, '#F472B6', '#FEF08A', '#38BDF8')}${svgButterfly(78, 112, 0.56, 15, '#F472B6', '#FEF08A', '#38BDF8')}` },
    { id: 'rb_ext_tang_2', tier: 5, cut: 2, group: 'Đại Đường', price: 460, deluxeFx: 'legend', name: 'Thịnh Đường Hoàng Hậu Địch Y Mẫu Đơn',
      render: (rc) => `${svgSeawaves(116, '#FEF08A', '#991B1B')}${svgCloudCollar('#991B1B', '#FEF08A', 8, '#38BDF8')}${svgPeony(35, 110, 5.2, '#E11D48', '#FDE047', '#FFFDF8')}${svgPeony(85, 110, 5.2, '#E11D48', '#FDE047', '#FFFDF8')}${svgGoldPhoenix(60, 109, 0.68, 0, '#FEF08A', '#8F5B05', '#DC2626', '#10B981')}` },
    { id: 'rb_ext_song_0', tier: 3, cut: 0, group: 'Đại Tống', price: 240, name: 'Bội Tử Thanh Sứ Biện Kinh',
      render: (rc) => `<path d="M51 92 L51 120 M69 92 L69 120" stroke="#E0F2FE" stroke-width="2.6"/><path d="M51 92 L51 120 M69 92 L69 120" stroke="#0284C7" stroke-width="0.7"/>${svgPearlStrand(47, 94, 60, 108, 73, 94, 11, 0.9, '#FFFDF8', '#38BDF8', 3)}${svgBlossom(36, 111, 3.6, '#E0F2FE', '#0284C7', 6)}${svgBlossom(84, 111, 3.6, '#E0F2FE', '#0284C7', 6)}` },
    { id: 'rb_ext_song_1', tier: 5, cut: 1, group: 'Đại Tống', price: 440, deluxeFx: 'legend', name: 'Đại Tống Hoàng Hậu Thanh Loan Địch Y',
      render: (rc) => `${svgSeawaves(116, '#E0F2FE', '#1E3A8A')}${svgHanFretworkCollar('#1E3A8A', '#0284C7', '#FFFDF8', '#FEF08A', 'zhiju')}${svgPearlStrand(40, 93, 60, 116, 80, 93, 17, 1.1, '#FFFDF8', '#38BDF8', 4)}${svgTempleBluePhoenix(60, 110, 1, '#0284C7', '#38BDF8', '#FEF08A', '#F43F5E')}` },
    { id: 'rb_ext_ming_0', tier: 4, cut: 0, group: 'Đại Minh', price: 320, deluxeFx: 'epic', name: 'Mã Diện Quần & Tỳ Giáp Gấm Minh Triều',
      render: (rc) => `${svgPetalCollar('#991B1B', '#FEF08A', '#FFFDF8')}${svgRoundMedallion(60, 111, 7.2, '#7F1D1D', '#FEF08A', '#38BDF8', 'flower')}${svgBankou(60, 96, '#FEF08A', true)}${svgBankou(60, 102, '#FEF08A', true)}` },
    { id: 'rb_ext_ming_1', tier: 5, cut: 1, group: 'Đại Minh', price: 460, deluxeFx: 'legend', name: 'Khôn Ninh Cung Phượng Bào Thất Thải Minh',
      render: (rc) => `${svgSeawaves(116, '#FEF08A', '#1E3A8A')}${svgCloudCollar('#0284C7', '#FEF08A', 8, '#DC2626')}${svgGoldPhoenix(34, 110, 0.52, -16, '#FEF08A', '#8F5B05', '#DC2626', '#0EA5E9')}${svgGoldPhoenix(86, 110, 0.52, 16, '#FEF08A', '#8F5B05', '#DC2626', '#0EA5E9')}${svgPearlStrand(40, 93, 60, 117, 80, 93, 17, 1.15, '#FEF08A', '#DC2626', 4)}` },
    { id: 'rb_ext_qing_0', tier: 4, cut: 0, group: 'Tuyệt Tác Cung Đình', price: 340, deluxeFx: 'epic', name: 'Cát Phục Khổng Tước Điểm Thúy Hoàng Gia',
      render: (rc) => `${svgSeawaves(116, '#A5F3FC', '#0C4A6E')}${svgCloudCollar('#0E7490', '#FEF08A', 8, '#2DD4BF')}${svgRoundMedallion(34, 111, 5.6, '#083344', '#FEF08A', '#2DD4BF', 'flower')}${svgRoundMedallion(86, 111, 5.6, '#083344', '#FEF08A', '#2DD4BF', 'flower')}${svgPearlStrand(41, 93, 60, 115, 79, 93, 15, 1.05, '#FFFDF8', '#2DD4BF', 4)}` },
    { id: 'rb_ext_qing_1', tier: 4, cut: 1, group: 'Tuyệt Tác Cung Đình', price: 370, deluxeFx: 'epic', name: 'Kỳ Bào Tuyết Điêu Băng Ngọc Viền Chồn',
      render: (rc) => `${svgFurTrim('#F8FAFC', '#CBD5E1')}${svgWhiteCloudCollar('#F0F9FF', '#38BDF8', '#0EA5E9')}${svgSilverLaceMedallion(60, 111, 6.2, '#BAE6FD')}` },
    { id: 'rb_ext_qing_2', tier: 5, cut: 2, group: 'Tuyệt Tác Cung Đình', price: 470, deluxeFx: 'legend', name: 'Triều Phục Long Phượng Cửu Thiên Đại Thanh',
      render: (rc) => `${svgSeawaves(116, '#FEF08A', '#7F1D1D')}${svgCloudCollar('#7F1D1D', '#FEF08A', 8, '#38BDF8')}${svgDragonRoundel(32, 110, 6.4, '#450A0A', '#FEF08A', '#38BDF8', 5)}${svgDragonRoundel(88, 110, 6.4, '#450A0A', '#FEF08A', '#38BDF8', 5)}${svgGoldPhoenix(60, 111, 0.64, 0, '#FEF08A', '#8F5B05', '#DC2626', '#0EA5E9')}${svgPearlStrand(39, 92, 60, 117.5, 81, 92, 19, 1.25, '#FEF08A', '#DC2626', 5)}` },
    { id: 'rb_q_3', tier: 10, cut: 3, group: 'Độc Quyền Nhiệm Vụ', questOnly: true, deluxeFx: 'exclusive',
      unlockHint: 'Hoàn thành nhiệm vụ thưởng Nghê Thường Phượng Vũ Cửu Tiêu',
      name: 'Nghê Thường Phượng Vũ Cửu Tiêu',
      render: (rc) => `${svgSeawaves(116, '#FEF08A', '#4A044E')}${svgCloudCollar('#701A75', '#FEF08A', 8, '#38BDF8')}${svgGoldPhoenix(33, 110, 0.56, -18, '#FEF08A', '#701A75', '#EC4899', '#38BDF8')}${svgGoldPhoenix(87, 110, 0.56, 18, '#FEF08A', '#701A75', '#EC4899', '#38BDF8')}${svgPearlStrand(39, 92, 60, 117, 81, 92, 19, 1.25, '#FFFDF8', '#F472B6', 4)}` }
  ];

  const NEW_VN_ROBES = [
    { id: 'vnrb_ext_ly_0', group: 'Giao Lĩnh Lý–Trần', price: 240, name: 'Giao Lĩnh Sen Ngọc Thăng Long Triều Lý',
      render: (rc) => `${svgVnAoGiaoLinh(rc.c('#0F766E'), '#F0FDFA', '#FEF08A', '#EC4899', 'lotus')}${svgPearlStrand(44, 94, 60, 111, 76, 94, 13, 0.95, '#FFFDF8', '#10B981', 4)}` },
    { id: 'vnrb_ext_ly_1', group: 'Giao Lĩnh Lý–Trần', price: 360, deluxeFx: 'epic', name: 'Phượng Bào Giao Lĩnh Hoàng Kim Lý Triều',
      render: (rc) => `${svgSeawaves(116, '#FEF08A', '#065F46')}${svgVnAoGiaoLinh(rc.c('#CA8A04'), '#FFFBEB', '#FEF08A', '#DC2626', 'phoenix')}${svgVnKiengVang('#FEF08A', '#DC2626', 'phoenix')}` },
    { id: 'vnrb_ext_tran_0', group: 'Áo Đối Khâm Lý–Trần', price: 260, name: 'Đối Khâm Cúc Dây Lục Bảo Thiên Trường',
      render: (rc) => `${svgVnAoDoiKham(rc.c('#065F46'), '#ECFDF5', '#FACC15', '#DC2626', 'chrys')}${svgRoundMedallion(60, 111, 6.2, '#064E3B', '#FEF08A', '#34D399', 'flower')}` },
    { id: 'vnrb_ext_tran_1', group: 'Áo Đối Khâm Lý–Trần', price: 390, deluxeFx: 'epic', name: 'Đại Lễ Đối Khâm Phượng Đỏ Triều Trần',
      render: (rc) => `${svgSeawaves(116, '#FEF08A', '#7F1D1D')}${svgVnAoDoiKham(rc.c('#991B1B'), '#FFFBEB', '#FEF08A', '#0EA5E9', 'phoenix')}${svgGoldPhoenix(60, 111, 0.62, 0, '#FEF08A', '#8F5B05', '#DC2626', '#0EA5E9')}` },
    { id: 'vnrb_ext_le_0', group: 'Viên Lĩnh & Mệnh Phụ', price: 290, deluxeFx: 'epic', name: 'Viên Lĩnh Phượng Vũ Đông Kinh Hậu Lê',
      render: (rc) => `${svgVnAoVienLinh(rc.c('#1E3A8A'), '#FEF08A', '#EFF6FF', 'phoenix')}${svgCloudCollar('#1E3A8A', '#FEF08A', 6, '#38BDF8')}` },
    { id: 'vnrb_ext_le_1', group: 'Viên Lĩnh & Mệnh Phụ', price: 430, deluxeFx: 'legend', name: 'Đại Triều Viên Lĩnh Cửu Phượng Lam Sơn',
      render: (rc) => `${svgSeawaves(116, '#FEF08A', '#7F1D1D')}${svgVnAoVienLinh(rc.c('#B91C1C'), '#FEF08A', '#FFFBEB', 'dragon')}${svgVnKiengVang('#FEF08A', '#DC2626', 'phoenix')}${svgGoldPhoenix(33, 111, 0.5, -16, '#FEF08A', '#7F1D1D', '#DC2626', '#38BDF8')}${svgGoldPhoenix(87, 111, 0.5, 16, '#FEF08A', '#7F1D1D', '#DC2626', '#38BDF8')}` },
    { id: 'vnrb_ext_ng_0', group: 'Áo Nhật Bình', price: 330, deluxeFx: 'epic', name: 'Áo Nhật Bình Pháp Lam Lưu Ly Phú Xuân',
      render: (rc) => svgVnAoNhatBinhCustom(rc.c('#0E7490'), '#1E3A8A', '#FACC15', '#10B981', '#F472B6', '#FEF08A', 'phoenix', svgPearlStrand(42, 94, 60, 114, 78, 94, 15, 1.0, '#FFFDF8', '#38BDF8', 4)) },
    { id: 'vnrb_ext_ng_1', group: 'Áo Nhật Bình', price: 380, deluxeFx: 'epic', name: 'Áo Nhật Bình Tím Huế Tràng Tiền Thêu Phượng',
      render: (rc) => svgVnAoNhatBinhCustom(rc.c('#581C87'), '#831843', '#FACC15', '#38BDF8', '#F472B6', '#FEF08A', 'phoenix', svgVnKiengVang('#FEF08A', '#A855F7', 'phoenix')) },
    { id: 'vnrb_ext_ng_2', group: 'Áo Nhật Bình', price: 460, deluxeFx: 'legend', name: 'Áo Nhật Bình Hắc Kim Cửu Phượng Độc Tôn',
      render: (rc) => svgVnAoNhatBinhCustom(rc.c('#181416'), '#991B1B', '#FACC15', '#0EA5E9', '#DC2626', '#FEF08A', 'phoenix', `${svgSeawaves(116, '#FEF08A', '#181416')}${svgVnKiengVang('#FEF08A', '#DC2626', 'phoenix')}`) },
    { id: 'vnrb_ext_ng_3', group: 'Áo Dài Xứ Huế', price: 220, name: 'Áo Tấc Ngũ Thân Hoa Sen Cố Đô',
      render: (rc) => `${svgVnAoTac(rc.c('#BE185D'), '#FEF08A', '#FFF1F2', true)}${svgPeony(60, 110, 4.6, '#F472B6', '#FCE7F3', '#FEF08A', '#10B981')}` },
    { id: 'vnrb_q_3', group: 'Độc Quyền Nhiệm Vụ', questOnly: true, deluxeFx: 'exclusive',
      unlockHint: 'Hoàn thành nhiệm vụ thưởng Nhật Bình Cửu Thiên Phượng Vũ',
      name: 'Nhật Bình Cửu Thiên Phượng Vũ',
      render: (rc) => svgVnAoNhatBinhCustom(rc.c('#701A75'), '#991B1B', '#FACC15', '#38BDF8', '#F472B6', '#FEF08A', 'phoenix', `${svgSeawaves(116, '#FEF08A', '#4A044E')}${svgVnKiengVang('#FEF08A', '#EC4899', 'phoenix')}${svgPearlStrand(40, 93, 60, 116, 80, 93, 17, 1.15, '#FFFDF8', '#F472B6', 4)}`) }
  ];

  // ---- 6. BIẾN THỂ TRANG SỨC CAO CẤP (18 TQ + 18 VN + 2 ĐỘC QUYỀN NV) ----
  const NEW_TQ_ORNS = [
    { id: 'orn_ext_0', group: 'Tuyệt Tác Cung Đình', layer: 'front', price: 290, deluxeFx: 'epic', name: 'Trâm Cửu Phượng Điểm Thúy Hoàng Kim',
      render: () => `${svgGoldPhoenix(60, 23, 0.84, 0, '#FEF08A', '#8F5B05', '#DC2626', '#0EA5E9')}${makeSparkleCluster(45, 22, 75, 22)}` },
    { id: 'orn_ext_1', group: 'Tuyệt Tác Cung Đình', layer: 'front', price: 330, deluxeFx: 'legend', name: 'Đôi Cánh Khổng Tước Điểm Thúy Hai Bên',
      render: () => `${svgDiancuiSideFan(26, 29, -1, '#0284C7', '#10B981', '#FEF08A')}${svgDiancuiSideFan(94, 29, 1, '#0284C7', '#10B981', '#FEF08A')}` },
    { id: 'orn_ext_2', group: 'Cổ Trang Các Triều', layer: 'front', price: 270, deluxeFx: 'epic', name: 'Kim Bộ Dao Thịnh Đường Mẫu Đơn',
      render: () => `${svgHanBuyaoCrown(60, 25, 0.94, '#FEF08A', '#E11D48', '#FFFDF8')}${svgPeony(42, 33, 3.8, '#E11D48', '#FDA4AF', '#FEF08A')}${svgPeony(78, 33, 3.8, '#E11D48', '#FDA4AF', '#FEF08A')}` },
    { id: 'orn_ext_3', group: 'Cổ Trang Các Triều', layer: 'front', price: 240, name: 'Trâm Bạch Liên Lưu Ly Đại Tống',
      render: () => `${svgPeony(60, 26, 5.0, '#E0F2FE', '#FFFDF8', '#FACC15', '#0D9488')}${svgPearlArch(60, 38, 22, 11, 13, 0.92, '#FFFDF8', Math.PI * 1.1, Math.PI * 1.9)}` },
    { id: 'orn_ext_4', group: 'Cổ Trang Các Triều', layer: 'front', price: 310, deluxeFx: 'epic', name: 'Mũ Địch Phượng Hồng Ngọc Đại Minh',
      render: () => `${svgImperialRubyCrown(60, 25, 0.94, '#FEF08A', '#DC2626', '#0EA5E9')}` },
    { id: 'orn_ext_5', group: 'Cổ Trang Các Triều', layer: 'front', price: 280, deluxeFx: 'epic', name: 'Song Điệp Hắc Kim Huyền Điểu Đại Tần',
      render: () => `${svgButterfly(38, 28, 0.78, -22, '#1C1917', '#FACC15', '#DC2626')}${svgButterfly(82, 28, 0.78, 22, '#1C1917', '#FACC15', '#DC2626')}${svgShouMedallion(60, 32, 4.0, '#FACC15', '#7F1D1D')}` },
    { id: 'orn_ext_6', group: 'Tua rua & Rèm châu', layer: 'front', price: 320, deluxeFx: 'legend', name: 'Rèm Châu Cửu Thiên Thất Bảo Rũ Dài',
      render: () => `${svgBeadedCurtain(36, 43, '#FEF08A', '#FFFDF8', '#38BDF8', 6)}${svgGoldChandelierTassel(22, 43, 42, '#FEF08A', '#DC2626', '#38BDF8')}${svgGoldChandelierTassel(98, 43, 42, '#FEF08A', '#DC2626', '#38BDF8')}` },
    { id: 'orn_ext_7', group: 'Bông tai', layer: 'ear', price: 240, deluxeFx: 'epic', name: 'Hoa Tai Tam Kiềm Phượng Châu Đế Hậu',
      render: () => `${svgTriplePearlEmpressEarrings(41.5, 72.5)}${svgTriplePearlEmpressEarrings(78.5, 72.5)}${makeSparkleCluster(41.5, 79, 78.5, 79)}` },
    { id: 'orn_ext_8', group: 'Bông tai', layer: 'ear', price: 270, deluxeFx: 'epic', name: 'Khuyên Tai Hồng Ngọc Bích Hoàn Cung Đình',
      render: () => `${svgRubyInJadeRingEarrings(41.5, 73)}${svgRubyInJadeRingEarrings(78.5, 73)}` },
    { id: 'orn_ext_9', group: 'Bông tai', layer: 'ear', price: 290, deluxeFx: 'legend', name: 'Hoa Tai Chuông Điểm Thúy Lưu Tô Vàng',
      render: () => `${svgDiancuiBellEarrings(41.2, 72.5)}${svgDiancuiBellEarrings(78.8, 72.5)}${svgGoldTasselEarrings(41.2, 75, '#0EA5E9')}${svgGoldTasselEarrings(78.8, 75, '#0EA5E9')}` },
    { id: 'orn_ext_10', group: 'Vòng cổ & Triều châu', layer: 'neck', price: 340, deluxeFx: 'legend', name: 'Triều Châu Đế Hậu Hổ Phách & Lĩnh Ước',
      render: () => `${svgLingYue('#FEF08A', '#DC2626', true)}${svgPearlStrand(39, 92, 60, 118, 81, 92, 19, 1.35, '#F59E0B', '#DC2626', 5)}` },
    { id: 'orn_ext_11', group: 'Cổ áo & Quạt', layer: 'neck', price: 310, deluxeFx: 'epic', name: 'Vân Kiên Bạch Ngọc & Quạt Bạch Hạc',
      render: () => `${svgWhiteCloudCollar('#FFFDF8', '#38BDF8', '#FACC15')}${svgRoundHandFan(88, 111, 13.5, '#FEF3C7', '#B45309', 'crane')}` },
    { id: 'orn_ext_12', group: 'Hoa điền & Trán', layer: 'face', price: 210, deluxeFx: 'epic', name: 'Hoa Điền Phượng Hoàng Kim Tuyến Ngự Phẩm',
      render: () => `${svgForeheadHoaDien('phoenix', '#DC2626', '#FEF08A')}${makeSparkleCluster(56, 54, 64, 54, '#FEF08A', '#F43F5E')}` },
    { id: 'orn_ext_13', group: 'Hoa điền & Trán', layer: 'face', price: 190, name: 'Hoa Điền Tuyết Liên Băng Ngọc Cố Cung',
      render: () => `${svgForeheadHoaDien('lotus', '#0EA5E9', '#E0F2FE')}` },
    { id: 'orn_q_3', group: 'Độc Quyền Nhiệm Vụ', layer: 'front', questOnly: true, deluxeFx: 'exclusive',
      unlockHint: 'Hoàn thành nhiệm vụ thưởng Hào Quang Thất Vũ Phượng Hoàng',
      name: 'Hào Quang Thất Vũ Phượng Hoàng',
      render: () => `${svgSevenPlumeCrown(60, 21, 0.96, '#FEF08A', '#9D174D', '#EC4899', '#38BDF8')}${svgTwinPhoenixSunburst(60, 26, 0.88, '#FEF08A', '#8F5B05', '#EC4899', '#38BDF8')}` }
  ];

  const NEW_VN_ORNS = [
    { id: 'vnorn_ext_0', group: 'Phượng & Rồng VN', layer: 'front', price: 300, deluxeFx: 'epic', name: 'Trâm Cửu Phượng Pháp Lam Phú Xuân',
      render: () => `${svgGoldPhoenix(60, 24, 0.84, 0, '#FEF08A', '#0E7490', '#DC2626', '#10B981')}${svgVnPhapLamCrest(60, 35, 0.95)}` },
    { id: 'vnorn_ext_1', group: 'Pháp Lam & Cổ Vật', layer: 'front', price: 320, deluxeFx: 'legend', name: 'Song Vũ Khổng Tước Pháp Lam Đại Nội',
      render: () => `${svgPeacockFeatherFan(26, 27, -1, '#0EA5E9', '#FEF08A')}${svgPeacockFeatherFan(94, 27, 1, '#0EA5E9', '#FEF08A')}${svgVnPhapLamCrest(60, 31, 1.05)}` },
    { id: 'vnorn_ext_2', group: 'Trâm & Hoa VN', layer: 'front', price: 240, name: 'Đôi Lược Đồi Mồi Khảm Kim Liên Thăng Long',
      render: () => `${svgVnLuocDoiMoi(40, 37, -24)}${svgVnLuocDoiMoi(80, 37, 24)}${svgPeony(60, 30, 4.8, '#F472B6', '#FCE7F3', '#FEF08A', '#10B981')}` },
    { id: 'vnorn_ext_3', group: 'Trâm & Hoa VN', layer: 'front', price: 260, deluxeFx: 'epic', name: 'Trâm Kim Bộ Dao Sen Vàng Lý–Trần',
      render: () => `${svgHanBuyaoCrown(60, 25, 0.92, '#FEF08A', '#10B981', '#FFFDF8')}` },
    { id: 'vnorn_ext_4', group: 'Tua Châu VN', layer: 'front', price: 310, deluxeFx: 'legend', name: 'Rèm Châu Nam Phương 6 Dải Ngọc Trai',
      render: () => `${svgBeadedCurtain(36, 44, '#FEF08A', '#FFFDF8', '#0EA5E9', 6)}${svgMultiPearlTassel(22, 44, 40, 3, '#FFFDF8', '#FACC15', '#DC2626')}${svgMultiPearlTassel(98, 44, 40, 3, '#FFFDF8', '#FACC15', '#DC2626')}` },
    { id: 'vnorn_ext_5', group: 'Bông tai VN', layer: 'ear', price: 240, deluxeFx: 'epic', name: 'Khuyên Tai Ngọc Trai Đế Hậu Phú Xuân',
      render: () => `${svgTriplePearlEmpressEarrings(41.5, 72.5)}${svgTriplePearlEmpressEarrings(78.5, 72.5)}` },
    { id: 'vnorn_ext_6', group: 'Bông tai VN', layer: 'ear', price: 260, deluxeFx: 'epic', name: 'Hoa Tai San Hô Đỏ Lưu Tô Hậu Lê',
      render: () => `${svgThreePetalCoralEarrings(41.5, 72.5, '#DC2626')}${svgThreePetalCoralEarrings(78.5, 72.5, '#DC2626')}` },
    { id: 'vnorn_ext_7', group: 'Kiềng & Cổ VN', layer: 'neck', price: 340, deluxeFx: 'legend', name: 'Kiềng Vàng Cửu Phượng & Chuỗi Ngọc Bích',
      render: () => `${svgVnKiengVang('#FEF08A', '#DC2626', 'phoenix')}${svgPearlStrand(40, 94, 60, 116, 80, 94, 17, 1.15, '#10B981', '#FEF08A', 4)}` },
    { id: 'vnorn_ext_8', group: 'Phụ kiện VN', layer: 'neck', price: 290, deluxeFx: 'epic', name: 'Quạt Lụa Sen Vàng & Khăn Lụa Xứ Huế',
      render: () => `${svgOrchidRoundFan(86, 112, 13.8, '#FEF3C7', '#7F1D1D')}${svgHandkerchief(33, 111, '#F3E8FF', '#A855F7')}` },
    { id: 'vnorn_ext_9', group: 'Hoa điền VN', layer: 'face', price: 200, deluxeFx: 'epic', name: 'Hoa Điền Kim Liên Hoàng Gia Đại Việt',
      render: () => `${svgForeheadHoaDien('lotus', '#DC2626', '#FEF08A')}${makeSparkleCluster(56, 54, 64, 54, '#FEF08A', '#F472B6')}` },
    { id: 'vnorn_q_3', group: 'Độc Quyền Nhiệm Vụ', layer: 'front', questOnly: true, deluxeFx: 'exclusive',
      unlockHint: 'Hoàn thành nhiệm vụ thưởng Hào Quang Cửu Phượng Đại Việt',
      name: 'Hào Quang Cửu Phượng Đại Việt',
      render: () => `${svgSevenPlumeCrown(60, 21, 0.96, '#FEF08A', '#991B1B', '#EC4899', '#38BDF8')}${svgTwinPhoenixSunburst(60, 26, 0.88, '#FEF08A', '#8F5B05', '#EC4899', '#38BDF8')}` }
  ];

  // ---- 7. BIẾN THỂ MÀU GẤM HOÀNG GIA SẶC SỠ KIÊU SA (10 TRIỀU ĐẠI — NỮ & NAM) ----
  const NEW_TQ_FEMALE_PALS = [
    { id: 'pal_ext_0', group: 'Gấm Cực Phẩm', price: 260, deluxeFx: 'epic', name: 'Lưu Ly Thiên Thanh Hoàng Gia', robeA: '#0284C7', robeB: '#0C4A6E', trim: '#FEF08A', trim2: '#7DD3FC', innerCollar: '#F0F9FF', collarBro: '#1E3A8A', vestA: '#0369A1', vestB: '#082F49', bgA: '#ECFAFF', bgB: '#BFE4F8', flower: '#FEF08A', flower2: '#F472B6', jewel: '#2DD4BF', dianCui: '#38BDF8' },
    { id: 'pal_ext_1', group: 'Gấm Cực Phẩm', price: 320, deluxeFx: 'legend', name: 'Khổng Tước Phỉ Thúy Kim Tuyến', robeA: '#0F766E', robeB: '#042F2E', trim: '#FDE047', trim2: '#5EEAD4', innerCollar: '#F0FDFA', collarBro: '#115E59', vestA: '#0D9488', vestB: '#064E3B', bgA: '#E8FBF7', bgB: '#B0E3D8', flower: '#FDE047', flower2: '#38BDF8', jewel: '#F43F5E', dianCui: '#14B8A6' },
    { id: 'pal_ext_2', group: 'Gấm Cực Phẩm', price: 340, deluxeFx: 'legend', name: 'Hồng Hà Phượng Vũ Cửu Tiêu', robeA: '#BE185D', robeB: '#500724', trim: '#FEF08A', trim2: '#F9A8D4', innerCollar: '#FFF1F2', collarBro: '#881337', vestA: '#9D174D', vestB: '#4C0519', bgA: '#FFF0F7', bgB: '#F4C5DC', flower: '#FEF08A', flower2: '#FDA4AF', jewel: '#38BDF8', dianCui: '#EC4899' },
    { id: 'pal_ext_3', group: 'Gấm Cực Phẩm', price: 290, deluxeFx: 'epic', name: 'Tử Đàn Kim Long Đế Hậu', robeA: '#581C87', robeB: '#2E1065', trim: '#FACC15', trim2: '#D8B4FE', innerCollar: '#FAF5FF', collarBro: '#4C1D95', vestA: '#6B21A8', vestB: '#3B0764', bgA: '#F8F0FF', bgB: '#DAC2F2', flower: '#FACC15', flower2: '#F472B6', jewel: '#38BDF8', dianCui: '#A855F7' },
    { id: 'pal_ext_4', group: 'Đại Đường', price: 270, deluxeFx: 'epic', name: 'Thịnh Đường Mẫu Đơn Chu Kim', robeA: '#E11D48', robeB: '#881337', trim: '#FEF08A', trim2: '#FDBA74', innerCollar: '#FFFBEB', collarBro: '#9F1239', vestA: '#BE123C', vestB: '#4C0519', bgA: '#FFF3F0', bgB: '#F5C4B8', flower: '#FEF08A', flower2: '#F9A8D4', jewel: '#10B981', dianCui: '#0EA5E9' },
    { id: 'pal_ext_5', group: 'Đại Tống', price: 220, name: 'Đại Tống Thiên Thanh Sứ Nhữ', robeA: '#7DD3FC', robeB: '#0369A1', trim: '#FFFDF8', trim2: '#BAE6FD', innerCollar: '#FFFFFF', collarBro: '#075985', vestA: '#38BDF8', vestB: '#0C4A6E', bgA: '#F2FAFF', bgB: '#CCE7F7', flower: '#FFFDF8', flower2: '#FDE047', jewel: '#F472B6', dianCui: '#0284C7' },
    { id: 'pal_ext_6', group: 'Đại Minh', price: 310, deluxeFx: 'legend', name: 'Đại Minh Chu Sa Thất Thải', robeA: '#B91C1C', robeB: '#450A0A', trim: '#FEF08A', trim2: '#38BDF8', innerCollar: '#FFFDF5', collarBro: '#1E3A8A', vestA: '#991B1B', vestB: '#3F0707', bgA: '#FFF7E8', bgB: '#E9C896', flower: '#FACC15', flower2: '#38BDF8', jewel: '#10B981', dianCui: '#0284C7' },
    { id: 'pal_ext_7', group: 'Đại Hán', price: 280, deluxeFx: 'epic', name: 'Đại Hán Huyền Chu Hoàng Kim', robeA: '#292524', robeB: '#0C0A09', trim: '#FACC15', trim2: '#EF4444', innerCollar: '#FEF2F2', collarBro: '#991B1B', vestA: '#7F1D1D', vestB: '#1C1917', bgA: '#F9F3E8', bgB: '#D9C5A8', flower: '#DC2626', flower2: '#FEF08A', jewel: '#10B981', dianCui: '#F59E0B' },
    { id: 'pal_ext_8', group: 'Đại Tần', price: 290, deluxeFx: 'epic', name: 'Đại Tần Huyền Hắc Kim Ấn', robeA: '#18181B', robeB: '#09090B', trim: '#FDE047', trim2: '#DC2626', innerCollar: '#FFFBEB', collarBro: '#7F1D1D', vestA: '#27272A', vestB: '#111113', bgA: '#F5EFE2', bgB: '#D3C09E', flower: '#FACC15', flower2: '#DC2626', jewel: '#F59E0B', dianCui: '#DC2626' },
    { id: 'pal_ext_9', group: 'Gấm Cực Phẩm', price: 250, name: 'Kim Sa Hoàng Hôn Đôn Hoàng', robeA: '#EA580C', robeB: '#7C2D12', trim: '#FEF08A', trim2: '#FDBA74', innerCollar: '#FFF7ED', collarBro: '#9A3412', vestA: '#C2410C', vestB: '#431407', bgA: '#FFF7EC', bgB: '#F2CFA6', flower: '#FEF08A', flower2: '#FB7185', jewel: '#0EA5E9', dianCui: '#14B8A6' },
    { id: 'pal_ext_10', group: 'Gấm Cực Phẩm', price: 330, deluxeFx: 'legend', name: 'Băng Phách Tuyết Ngọc Nguyệt Cung', robeA: '#E0F2FE', robeB: '#60A5FA', trim: '#FEF9C3', trim2: '#FFFFFF', innerCollar: '#FFFFFF', collarBro: '#1D4ED8', vestA: '#93C5FD', vestB: '#1E40AF', bgA: '#F5FAFF', bgB: '#C7E2FA', flower: '#FFFDF8', flower2: '#93C5FD', jewel: '#F472B6', dianCui: '#38BDF8' },
    { id: 'pal_ext_11', group: 'Gấm Cực Phẩm', price: 240, name: 'Anh Đào Phấn Ngọc Xuân Cung', robeA: '#F9A8D4', robeB: '#BE185D', trim: '#FEF08A', trim2: '#FCE7F3', innerCollar: '#FFF5F8', collarBro: '#9D174D', vestA: '#F472B6', vestB: '#831843', bgA: '#FFF5F9', bgB: '#F7D2E2', flower: '#FFFDF8', flower2: '#FDE047', jewel: '#2DD4BF', dianCui: '#EC4899' }
  ];

  const NEW_VN_FEMALE_PALS = [
    { id: 'vnpal_ext_0', group: 'Gấm Cực Phẩm', price: 280, deluxeFx: 'epic', name: 'Pháp Lam Ngũ Sắc Đại Nội Huế', robeA: '#0E7490', robeB: '#164E63', trim: '#FEF08A', trim2: '#5EEAD4', innerCollar: '#ECFEFF', collarBro: '#991B1B', vestA: '#155E75', vestB: '#083344', bgA: '#EEFBFE', bgB: '#BCE4EE', flower: '#FEF08A', flower2: '#FB7185', jewel: '#10B981', dianCui: '#06B6D4' },
    { id: 'vnpal_ext_1', group: 'Gấm Cực Phẩm', price: 330, deluxeFx: 'legend', name: 'Tím Tràng Tiền Kim Phượng Hoàng Gia', robeA: '#6D28D9', robeB: '#3B0764', trim: '#FDE047', trim2: '#DDD6FE', innerCollar: '#FAF5FF', collarBro: '#5B21B6', vestA: '#7C3AED', vestB: '#2E1065', bgA: '#F7F2FF', bgB: '#D8C5F5', flower: '#FDE047', flower2: '#F472B6', jewel: '#38BDF8', dianCui: '#A855F7' },
    { id: 'vnpal_ext_2', group: 'Gấm Cực Phẩm', price: 350, deluxeFx: 'legend', name: 'Minh Hoàng Vàng Chanh Triều Nguyễn', robeA: '#EAB308', robeB: '#854D0E', trim: '#FEF9C3', trim2: '#DC2626', innerCollar: '#FFFBEB', collarBro: '#991B1B', vestA: '#CA8A04', vestB: '#713F12', bgA: '#FFFBE8', bgB: '#EED79B', flower: '#DC2626', flower2: '#FFFDF8', jewel: '#0EA5E9', dianCui: '#10B981' },
    { id: 'vnpal_ext_3', group: 'Lý – Trần Thanh Tao', price: 250, name: 'Ngọc Bích Sen Trắng Thăng Long', robeA: '#10B981', robeB: '#064E3B', trim: '#FEF08A', trim2: '#A7F3D0', innerCollar: '#ECFDF5', collarBro: '#047857', vestA: '#059669', vestB: '#022C22', bgA: '#EEFCF5', bgB: '#BBEAD3', flower: '#FFFDF8', flower2: '#F472B6', jewel: '#FACC15', dianCui: '#14B8A6' },
    { id: 'vnpal_ext_4', group: 'Lý – Trần Thanh Tao', price: 290, deluxeFx: 'epic', name: 'Chu Sa Lam Sơn Đông Kinh', robeA: '#C2410C', robeB: '#7C2D12', trim: '#FEF08A', trim2: '#FDBA74', innerCollar: '#FFF7ED', collarBro: '#991B1B', vestA: '#B91C1C', vestB: '#450A0A', bgA: '#FFF5EB', bgB: '#ECC7A2', flower: '#FEF08A', flower2: '#FB7185', jewel: '#10B981', dianCui: '#0EA5E9' },
    { id: 'vnpal_ext_5', group: 'Gấm Cực Phẩm', price: 320, deluxeFx: 'legend', name: 'Hắc Kim Cửu Phượng Phú Xuân', robeA: '#1C1917', robeB: '#09090B', trim: '#FEF08A', trim2: '#DC2626', innerCollar: '#FFFBEB', collarBro: '#991B1B', vestA: '#292524', vestB: '#111113', bgA: '#F7F0E2', bgB: '#D8C39C', flower: '#FACC15', flower2: '#DC2626', jewel: '#38BDF8', dianCui: '#0EA5E9' },
    { id: 'vnpal_ext_6', group: 'Xứ Huế Mộng Mơ', price: 230, name: 'Sen Hồng Tây Hồ Sương Sớm', robeA: '#EC4899', robeB: '#831843', trim: '#FEF08A', trim2: '#FBCFE8', innerCollar: '#FFF5F8', collarBro: '#9D174D', vestA: '#DB2777', vestB: '#500724', bgA: '#FFF2F7', bgB: '#F4C6D9', flower: '#FFFDF8', flower2: '#FDE047', jewel: '#10B981', dianCui: '#F472B6' },
    { id: 'vnpal_ext_7', group: 'Gấm Cực Phẩm', price: 270, deluxeFx: 'epic', name: 'Hổ Phách Trường Sanh Cung', robeA: '#D97706', robeB: '#78350F', trim: '#FEF08A', trim2: '#FDE68A', innerCollar: '#FFFBEB', collarBro: '#92400E', vestA: '#B45309', vestB: '#451A03', bgA: '#FFF8EB', bgB: '#ECD2A0', flower: '#DC2626', flower2: '#FEF08A', jewel: '#10B981', dianCui: '#0EA5E9' }
  ];

  // ---- 8. MŨ MIỆN, Y PHỤC & MÀU GẤM NAM MỞ RỘNG CHO CẢ 10 TRIỀU ĐẠI ----
  const NEW_TQ_MALE_HATS = [
    { id: 'mhat_ext_qin_1', group: 'Cổ Trang Các Triều', price: 320, deluxeFx: 'epic', name: 'Huyền Kim Thái Nhất Miện Đại Tần',
      render: () => `${svgVnMuBinhThien('#0F0C10', '#FACC15', 12)}<path d="M52,19 L60,11 L68,19 Z" fill="#FACC15" stroke="#7F1D1D" stroke-width="0.6"/><circle cx="60" cy="16" r="2.2" fill="#DC2626"/>` },
    { id: 'mhat_ext_han_1', group: 'Cổ Trang Các Triều', price: 330, deluxeFx: 'epic', name: 'Thông Thiên Kim Quan Hán Vũ Đế',
      render: () => `<path d="M37 45 L41 18 Q60 11 79 18 L83 45 Q60 39 37 45 Z" fill="#181214" stroke="#FEF08A" stroke-width="1.35"/><path d="M44 21 L46 41 M52 18 L52 40 M60 17 L60 40 M68 18 L68 40 M76 21 L74 41" stroke="#FACC15" stroke-width="1.05"/><circle cx="60" cy="29" r="3.4" fill="#DC2626" stroke="#FEF08A" stroke-width="0.65"/>${svgPearlArch(60, 44, 24, 9, 11, 0.85, '#FEF08A', Math.PI * 1.15, Math.PI * 1.85)}` },
    { id: 'mhat_ext_tang_1', group: 'Cổ Trang Các Triều', price: 360, deluxeFx: 'legend', name: 'Dực Thiện Kim Long Quan Thịnh Đường',
      render: () => `<path d="M38 46 C38 26, 47 19, 60 19 C73 19, 82 26, 82 46 Q60 40 38 46 Z" fill="#1A151A" stroke="#FEF08A" stroke-width="1.35"/><path d="M38 35 C22 29, 16 33, 15 39 C22 40, 31 39, 38 38 Z" fill="#1A151A" stroke="#FEF08A" stroke-width="1.05"/><path d="M82 35 C98 29, 104 33, 105 39 C98 40, 89 39, 82 38 Z" fill="#1A151A" stroke="#FEF08A" stroke-width="1.05"/>${svgDragonRoundel(60, 32, 4.4, '#7F1D1D', '#FEF08A', '#38BDF8', 5)}` },
    { id: 'mhat_ext_song_1', group: 'Cổ Trang Các Triều', price: 340, deluxeFx: 'epic', name: 'Trường Sí Bạch Ngọc Quan Đại Tống',
      render: () => `<path d="M40 46 C40 27, 48 21, 60 21 C72 21, 80 27, 80 46 Q60 40 40 46 Z" fill="#141824" stroke="#FEF08A" stroke-width="1.25"/><line x1="6" y1="34" x2="114" y2="34" stroke="#141824" stroke-width="3.6" stroke-linecap="round"/><line x1="6" y1="34" x2="114" y2="34" stroke="#FEF08A" stroke-width="0.9" stroke-linecap="round"/><circle cx="60" cy="33" r="3.2" fill="#38BDF8" stroke="#FEF08A" stroke-width="0.6"/>` },
    { id: 'mhat_ext_ming_1', group: 'Cổ Trang Các Triều', price: 420, deluxeFx: 'legend', name: 'Kim Ti Dực Thiện Cửu Long Quan Đại Minh',
      render: () => `<path d="M38 46 C38 25, 47 18, 60 18 C73 18, 82 25, 82 46 Q60 40 38 46 Z" fill="#B45309" stroke="#FEF08A" stroke-width="1.4"/><path d="M46 24 C40 12, 44 7, 51 14 L52 24 Z" fill="#FEF08A" stroke="#92400E" stroke-width="0.7"/><path d="M74 24 C80 12, 76 7, 69 14 L68 24 Z" fill="#FEF08A" stroke="#92400E" stroke-width="0.7"/>${svgDragonRoundel(60, 33, 4.5, '#7F1D1D', '#FEF08A', '#0EA5E9', 5)}` },
    { id: 'mhat_ext_qing_1', group: 'Hoàng đế', price: 440, deluxeFx: 'legend', name: 'Triều Quan Cửu Châu Đông Châu Đại Thanh',
      render: () => `<path d="M29 46 C31 23, 45 18, 60 18 C75 18, 89 23, 91 46 Q60 39 29 46 Z" fill="#991B1B" stroke="#FEF08A" stroke-width="1.2"/><path d="M25 46 C25 39, 40 35, 60 35 C80 35, 95 39, 95 46 C95 52, 85 55, 79 54 C74 46, 46 46, 41 54 C35 55, 25 52, 25 46 Z" fill="#181416" stroke="#FEF08A" stroke-width="1.35"/><circle cx="60" cy="42" r="3.0" fill="#FFFDF8" stroke="#FACC15" stroke-width="0.7"/><rect x="57" y="10" width="6" height="8" rx="1.5" fill="#FACC15" stroke="#8F5B05" stroke-width="0.5"/><circle cx="60" cy="8.5" r="3.4" fill="#FFFDF8" stroke="#FACC15" stroke-width="0.8"/>${svgPearlArch(60, 44, 30, 10, 9, 0.85, '#FEF08A', Math.PI * 1.15, Math.PI * 1.85)}` }
  ];

  const NEW_VN_MALE_HATS = [
    { id: 'vnmhat_ext_ly_0', group: 'Hoàng đế', price: 360, deluxeFx: 'epic', name: 'Bình Thiên Thập Nhị Châu Triều Lý',
      render: () => `${svgVnMuBinhThien('#064E3B', '#FEF08A', 12)}<circle cx="60" cy="18" r="2.6" fill="#10B981" stroke="#FEF08A" stroke-width="0.6"/>` },
    { id: 'vnmhat_ext_tran_0', group: 'Hoàng đế', price: 380, deluxeFx: 'epic', name: 'Xung Thiên Kim Long Bạch Đằng Triều Trần',
      render: () => `${svgVnMuXungThien('#FEF08A', '#7F1D1D')}${svgDragonRoundel(60, 32, 4.2, '#450A0A', '#FEF08A', '#FACC15', 5)}` },
    { id: 'vnmhat_ext_le_0', group: 'Hoàng đế', price: 410, deluxeFx: 'legend', name: 'Xung Thiên Pháp Lam Lam Sơn Hậu Lê',
      render: () => `${svgVnMuXungThien('#FEF08A', '#1E3A8A')}${svgVnPhapLamCrest(60, 34, 0.86)}` },
    { id: 'vnmhat_ext_ng_0', group: 'Hoàng đế', price: 450, deluxeFx: 'legend', name: 'Mũ Cửu Long Hoàng Kim Đại Triều Phú Xuân',
      render: () => `${svgVnMuCuuLong('#FEF08A', '#991B1B', '#38BDF8')}${svgPearlArch(60, 46, 26, 13, 13, 0.9, '#FFFDF8', Math.PI * 1.12, Math.PI * 1.88)}` }
  ];

  const NEW_TQ_MALE_ROBES = [
    { id: 'mrb_ext_qin_1', group: 'Cổ Trang Các Triều', price: 340, deluxeFx: 'epic', name: 'Huyền Kim Long Bào Thủy Hoàng Đại Tần',
      render: (rc) => `${svgSeawaves(116, '#FACC15', '#18181B')}${svgHanFretworkCollar('#18181B', '#991B1B', '#FFFBEB', '#FACC15', 'quju')}${svgDragonRoundel(32, 110, 6.4, '#18181B', '#FACC15', '#DC2626', 5)}${svgDragonRoundel(88, 110, 6.4, '#18181B', '#FACC15', '#DC2626', 5)}` },
    { id: 'mrb_ext_han_1', group: 'Cổ Trang Các Triều', price: 360, deluxeFx: 'epic', name: 'Đại Hán Xích Long Lễ Bào Vị Ương',
      render: (rc) => `${svgSeawaves(116, '#FEF08A', '#7F1D1D')}${svgHanFretworkCollar('#991B1B', '#1C1917', '#FFFDF5', '#FEF08A', 'quju')}${svgDragonRoundel(60, 111, 7.2, '#7F1D1D', '#FEF08A', '#10B981', 5)}` },
    { id: 'mrb_ext_tang_1', group: 'Cổ Trang Các Triều', price: 410, deluxeFx: 'legend', name: 'Hoàng Kim Cửu Long Bào Thịnh Đường',
      render: (rc) => `${svgSeawaves(116, '#FEF08A', '#92400E')}${svgCloudCollar('#B45309', '#FEF08A', 8, '#DC2626')}${svgDragonRoundel(60, 111, 7.6, '#7F1D1D', '#FEF08A', '#38BDF8', 5)}${svgDragonRoundel(31, 109, 5.4, '#7F1D1D', '#FEF08A', '#38BDF8', 5)}${svgDragonRoundel(89, 109, 5.4, '#7F1D1D', '#FEF08A', '#38BDF8', 5)}` },
    { id: 'mrb_ext_song_1', group: 'Cổ Trang Các Triều', price: 370, deluxeFx: 'epic', name: 'Thông Thiên Giáng Sa Bào Đại Tống',
      render: (rc) => `${svgSeawaves(116, '#E0F2FE', '#991B1B')}<path d="M46 90 Q60 105 74 90 L72 96 Q60 110 48 96 Z" fill="#FFFDF8" stroke="#FEF08A" stroke-width="1.25"/>${svgDragonRoundel(60, 112, 7.0, '#991B1B', '#FEF08A', '#38BDF8', 5)}${svgPearlStrand(41, 93, 60, 115, 79, 93, 15, 1.05, '#FFFDF8', '#FACC15', 4)}` },
    { id: 'mrb_ext_ming_1', group: 'Cổ Trang Các Triều', price: 430, deluxeFx: 'legend', name: 'Thập Nhị Chương Cổn Bào Đại Minh',
      render: (rc) => `${svgSeawaves(116, '#FEF08A', '#1E3A8A')}${svgCloudCollar('#1E3A8A', '#FEF08A', 8, '#DC2626')}${svgDragonRoundel(31, 109, 6.4, '#7F1D1D', '#FEF08A', '#0EA5E9', 5)}${svgDragonRoundel(89, 109, 6.4, '#7F1D1D', '#FEF08A', '#0EA5E9', 5)}${svgDragonRoundel(60, 113, 6.8, '#1E3A8A', '#FEF08A', '#FACC15', 5)}` },
    { id: 'mrb_ext_qing_1', group: 'Hoàng đế', price: 450, deluxeFx: 'legend', name: 'Minh Hoàng Long Bào Thập Nhị Chương Đại Thanh',
      render: (rc) => `${svgSeawaves(116, '#FEF08A', '#0C4A6E')}${svgCloudCollar('#0C4A6E', '#FEF08A', 8, '#DC2626')}${svgDragonRoundel(31, 109, 6.6, '#78350F', '#FEF08A', '#38BDF8', 5)}${svgDragonRoundel(89, 109, 6.6, '#78350F', '#FEF08A', '#38BDF8', 5)}${svgPearlStrand(39, 92, 60, 117.5, 81, 92, 19, 1.35, '#FACC15', '#DC2626', 5)}` }
  ];

  const NEW_VN_MALE_ROBES = [
    { id: 'vnmrb_ext_ly_0', group: 'Hoàng đế', price: 360, deluxeFx: 'epic', name: 'Long Cổn Giao Lĩnh Hoàng Kim Triều Lý',
      render: (rc) => `${svgSeawaves(116, '#FEF08A', '#065F46')}${svgVnAoGiaoLinh('#CA8A04', '#FFFBEB', '#FEF08A', '#DC2626', 'phoenix')}${svgDragonRoundel(60, 110, 6.8, '#065F46', '#FEF08A', '#FACC15', 5)}` },
    { id: 'vnmrb_ext_tran_0', group: 'Hoàng đế', price: 380, deluxeFx: 'epic', name: 'Hoàng Bào Đông A Kim Giáp Triều Trần',
      render: (rc) => `${svgVnAoGiapTuong('#7F1D1D', '#FEF08A', '#CA8A04')}${svgDragonRoundel(60, 109, 6.4, '#450A0A', '#FEF08A', '#38BDF8', 5)}` },
    { id: 'vnmrb_ext_le_0', group: 'Hoàng đế', price: 410, deluxeFx: 'legend', name: 'Hoàng Bào Viên Lĩnh Đại Triều Hậu Lê',
      render: (rc) => `${svgSeawaves(116, '#FEF08A', '#1E3A8A')}${svgVnAoVienLinh('#B91C1C', '#FEF08A', '#FFFBEB', 'dragon')}${svgCloudCollar('#1E3A8A', '#FEF08A', 8, '#DC2626')}` },
    { id: 'vnmrb_ext_ng_0', group: 'Hoàng đế', price: 450, deluxeFx: 'legend', name: 'Hoàng Bào Pháp Lam Cửu Long Phú Xuân',
      render: (rc) => `${svgSeawaves(116, '#FEF08A', '#0E7490')}${svgVnAoVienLinh('#CA8A04', '#FEF08A', '#FFFBEB', 'dragon')}${svgDragonRoundel(31, 110, 6.0, '#0E7490', '#FEF08A', '#38BDF8', 5)}${svgDragonRoundel(89, 110, 6.0, '#0E7490', '#FEF08A', '#38BDF8', 5)}${svgVnKiengVang('#FEF08A', '#DC2626', 'phoenix')}` }
  ];

  const NEW_TQ_MALE_PALS = [
    { id: 'mpal_ext_0', group: 'Hoàng đế', price: 280, deluxeFx: 'epic', name: 'Lưu Ly Thiên Tử Long Uyên', robeA: '#0369A1', robeB: '#082F49', trim: '#FEF08A', trim2: '#38BDF8', innerCollar: '#F0F9FF', collarBro: '#1E3A8A', vestA: '#0C4A6E', vestB: '#041E30', bgA: '#ECF8FF', bgB: '#B9DBF0', flower: '#FEF08A', flower2: '#38BDF8', jewel: '#2DD4BF', dianCui: '#0EA5E9' },
    { id: 'mpal_ext_1', group: 'Hoàng đế', price: 320, deluxeFx: 'legend', name: 'Chu Sa Nhật Nguyệt Thống Nhất', robeA: '#991B1B', robeB: '#3B0505', trim: '#FEF08A', trim2: '#F59E0B', innerCollar: '#FFFBEB', collarBro: '#7F1D1D', vestA: '#7F1D1D', vestB: '#2A0404', bgA: '#FFF5E8', bgB: '#E7C18E', flower: '#FEF08A', flower2: '#F59E0B', jewel: '#38BDF8', dianCui: '#0EA5E9' },
    { id: 'mpal_ext_2', group: 'Hoàng tử', price: 230, name: 'Khổng Tước Thanh Vương Hoàng Tử', robeA: '#0F766E', robeB: '#042F2E', trim: '#FDE047', trim2: '#5EEAD4', innerCollar: '#F0FDFA', collarBro: '#115E59', vestA: '#134E4A', vestB: '#022C22', bgA: '#EBFBF8', bgB: '#B8E0D8', flower: '#FDE047', flower2: '#5EEAD4', jewel: '#38BDF8', dianCui: '#14B8A6' }
  ];

  const NEW_VN_MALE_PALS = [
    { id: 'vnmpal_ext_0', group: 'Hoàng đế', price: 300, deluxeFx: 'legend', name: 'Pháp Lam Hoàng Kim Đại Nam', robeA: '#CA8A04', robeB: '#713F12', trim: '#FEF9C3', trim2: '#0EA5E9', innerCollar: '#FFFBEB', collarBro: '#0E7490', vestA: '#0E7490', vestB: '#083344', bgA: '#FFFBE8', bgB: '#EAD49B', flower: '#DC2626', flower2: '#FEF08A', jewel: '#38BDF8', dianCui: '#06B6D4' },
    { id: 'vnmpal_ext_1', group: 'Hoàng đế', price: 290, deluxeFx: 'epic', name: 'Đông A Huyền Chu Triều Trần', robeA: '#7F1D1D', robeB: '#2A0505', trim: '#FEF08A', trim2: '#FACC15', innerCollar: '#FFFBEB', collarBro: '#18181B', vestA: '#450A0A', vestB: '#181416', bgA: '#FDF3E7', bgB: '#DEC09A', flower: '#FEF08A', flower2: '#DC2626', jewel: '#10B981', dianCui: '#0EA5E9' },
    { id: 'vnmpal_ext_2', group: 'Hoàng tử', price: 220, name: 'Ngọc Bích Thăng Long Thái Tử', robeA: '#047857', robeB: '#022C22', trim: '#FDE047', trim2: '#6EE7B7', innerCollar: '#ECFDF5', collarBro: '#065F46', vestA: '#065F46', vestB: '#022C22', bgA: '#ECFDF5', bgB: '#B9E5CE', flower: '#FDE047', flower2: '#FFFDF8', jewel: '#38BDF8', dianCui: '#10B981' }
  ];

  // Đăng ký an toàn không trùng ID vào các mảng tủ đồ gốc
  function registerUnique(targetArr, items) {
    if (!Array.isArray(targetArr) || !Array.isArray(items)) return;
    const exist = new Set(targetArr.map(x => x && x.id));
    items.forEach(it => {
      if (!it || !it.id || exist.has(it.id)) return;
      targetArr.push(it);
      exist.add(it.id);
      if (it.deluxeFx) DELUXE_FX_ITEM_MAP[it.id] = it.deluxeFx;
    });
  }

  if (typeof WARDROBE_HEADPIECES_FEMALE !== 'undefined') registerUnique(WARDROBE_HEADPIECES_FEMALE, NEW_TQ_HEADS);
  if (typeof WARDROBE_HEADPIECES_VN !== 'undefined')     registerUnique(WARDROBE_HEADPIECES_VN, NEW_VN_HEADS);
  if (typeof WARDROBE_ROBES_FEMALE !== 'undefined')      registerUnique(WARDROBE_ROBES_FEMALE, NEW_TQ_ROBES);
  if (typeof WARDROBE_ROBES_VN !== 'undefined')          registerUnique(WARDROBE_ROBES_VN, NEW_VN_ROBES);
  if (typeof WARDROBE_ORNAMENTS_FEMALE !== 'undefined')  registerUnique(WARDROBE_ORNAMENTS_FEMALE, NEW_TQ_ORNS);
  if (typeof WARDROBE_ORNAMENTS_VN !== 'undefined')      registerUnique(WARDROBE_ORNAMENTS_VN, NEW_VN_ORNS);
  if (typeof ALL_FEMALE_PALETTES !== 'undefined')        registerUnique(ALL_FEMALE_PALETTES, NEW_TQ_FEMALE_PALS);
  if (typeof VN_FEMALE_PALETTES !== 'undefined')         registerUnique(VN_FEMALE_PALETTES, NEW_VN_FEMALE_PALS);
  if (typeof WARDROBE_MALE_HATS !== 'undefined')         registerUnique(WARDROBE_MALE_HATS, NEW_TQ_MALE_HATS);
  if (typeof VN_MALE_HATS !== 'undefined')               registerUnique(VN_MALE_HATS, NEW_VN_MALE_HATS);
  if (typeof WARDROBE_MALE_ROBES !== 'undefined')        registerUnique(WARDROBE_MALE_ROBES, NEW_TQ_MALE_ROBES);
  if (typeof VN_MALE_ROBES !== 'undefined')              registerUnique(VN_MALE_ROBES, NEW_VN_MALE_ROBES);
  if (typeof ALL_MALE_PALETTES !== 'undefined')          registerUnique(ALL_MALE_PALETTES, NEW_TQ_MALE_PALS);
  if (typeof VN_MALE_PALETTES !== 'undefined')           registerUnique(VN_MALE_PALETTES, NEW_VN_MALE_PALS);

  // ---- 9. MỞ RỘNG 10 BỘ QUÀ ĐỘC QUYỀN NHIỆM VỤ (GỒM 8 CẶP KỲ ĐẦU TRANG TRÍ SẴN!) ----
  if (typeof EXCLUSIVE_REWARD_BUNDLES !== 'undefined') {
    Object.assign(EXCLUSIVE_REWARD_BUNDLES, {
      ex_head_3:  { cat: 'head', icon: '👑', name: 'Phượng Quan Cửu Thiên / Hoàng Hà',    tqId: 'hw_q_3',  vnId: 'vnhw_q_3',  desc: 'Kỳ đầu trang trí sẵn độc quyền nhiệm vụ bậc Chí Tôn' },
      ex_head_4:  { cat: 'head', icon: '🦚', name: 'Khổng Tước Lưu Ly / Pháp Lam',        tqId: 'hw_q_4',  vnId: 'vnhw_q_4',  desc: 'Điền Tử & Khăn Vành Dây Khổng Tước độc quyền nhiệm vụ' },
      ex_head_5:  { cat: 'head', icon: '❄️', name: 'Minh Nguyệt Tuyết Liên / Bạch Liên',  tqId: 'hw_q_5',  vnId: 'vnhw_q_5',  desc: 'Đại Lạp Sí & Mũ Bạch Liên Minh Nguyệt độc quyền nhiệm vụ' },
      ex_head_6:  { cat: 'head', icon: '🌺', name: 'Thịnh Đường / Đông Kinh Mẫu Đơn',     tqId: 'hw_q_6',  vnId: 'vnhw_q_6',  desc: 'Phượng Bộ Diêu & Hoa Quan Mẫu Đơn độc quyền nhiệm vụ' },
      ex_head_7:  { cat: 'head', icon: '🐉', name: 'Đại Minh / Phú Xuân Long Phượng Quan',tqId: 'hw_q_7',  vnId: 'vnhw_q_7',  desc: 'Mũ Long Phượng Đại Triều độc quyền nhiệm vụ' },
      ex_head_8:  { cat: 'head', icon: '🪷', name: 'Đại Tống / Cố Đô Bách Hoa Trân Châu', tqId: 'hw_q_8',  vnId: 'vnhw_q_8',  desc: 'Hoa Quan Bách Hoa Trân Châu độc quyền nhiệm vụ' },
      ex_head_9:  { cat: 'head', icon: '💚', name: 'Đại Hán / Đại Việt Kim Bộ Dao Ngọc',  tqId: 'hw_q_9',  vnId: 'vnhw_q_9',  desc: 'Kỳ đầu Kim Bộ Dao Phỉ Thúy & Ngọc Bích độc quyền nhiệm vụ' },
      ex_head_10: { cat: 'head', icon: '☀️', name: 'Đại Tần / Lạc Hồng Nhật Nguyệt Quan', tqId: 'hw_q_10', vnId: 'vnhw_q_10', desc: 'Huyền Điểu & Lạc Hồng Nhật Nguyệt độc quyền nhiệm vụ' },
      ex_robe_3:  { cat: 'robe', icon: '👘', name: 'Nghê Thường / Nhật Bình Cửu Thiên',   tqId: 'rb_q_3',  vnId: 'vnrb_q_3',  desc: 'Lễ phục Cửu Thiên Phượng Vũ độc quyền nhiệm vụ' },
      ex_orn_3:   { cat: 'orn',  icon: '✨', name: 'Hào Quang Thất Vũ / Cửu Phượng',      tqId: 'orn_q_3', vnId: 'vnorn_q_3', desc: 'Trang sức Hào Quang Phượng Hoàng độc quyền nhiệm vụ' }
    });
  }

  // ---- 10. BỔ SUNG 40 NHIỆM VỤ MỚI KHÔNG TRÙNG LẶP -> ĐỦ 140 NHIỆM VỤ XOAY VÒNG 7 NGÀY (22/NGÀY) ----
  // 56 Dễ (8/ngày × 7) + 49 Vừa (7/ngày × 7) + 35 Khó (5/ngày × 7) = 140 nhiệm vụ xoay vòng + 1 Đăng nhập + 1 Online riêng/ngày = 22/ngày!
  const EXTRA_40_QUESTS = [
    // 16 NHIỆM VỤ DỄ MỚI (q101..q116)
    { id: 'q101', diff: 'easy', type: 'buddha_pray',      icon: '🪷', title: 'Hương trầm Phật Đường',    desc: 'Dâng hương, chép kinh hoặc phóng sinh tại Phật Đường 1 lần', target: 1, xp: 300, rankPoints: 120, treasury: 55 },
    { id: 'q102', diff: 'easy', type: 'pve_patrol',       icon: '🗺️', title: 'Tuần tra biên ải',         desc: 'Tuần tra hoặc xuất quân bình định Châu Phủ 1 lần',           target: 1, xp: 325, rankPoints: 130, treasury: 55 },
    { id: 'q103', diff: 'easy', type: 'pet_care',         icon: '🐾', title: 'Chăm sóc thú cưng',        desc: 'Cho ăn, vuốt ve hoặc đón thú cưng Ngự Uyển 1 lần',          target: 1, xp: 280, rankPoints: 115, treasury: 50 },
    { id: 'q104', diff: 'easy', type: 'commerce_invest',  icon: '🏪', title: 'Thu lợi Thương Phố',       desc: 'Thu lợi nhuận hoặc nâng cấp Thương Hội Nội Vụ 1 lần',       target: 1, xp: 310, rankPoints: 125, treasury: 60 },
    { id: 'q105', diff: 'easy', type: 'prison_judge',     icon: '⛓️', title: 'Thẩm vấn Hình Ty',         desc: 'Tống giam hoặc thẩm vấn phạm nhân tại Hình Ty 1 lần',       target: 1, xp: 340, rankPoints: 135, treasury: 55 },
    { id: 'q106', diff: 'easy', type: 'secret_memorial',  icon: '📜', title: 'Ngự phê Mật Chiết',        desc: 'Phê duyệt hoặc mật tra 1 bản Mật Chiết tại Chính Điện',     target: 1, xp: 310, rankPoints: 125, treasury: 55 },
    { id: 'q107', diff: 'easy', type: 'emperor_cultivate',icon: '🏹', title: 'Tu dưỡng Long Thể',        desc: 'Kỵ xạ, thư pháp hoặc luyện đan tại Chính Điện 1 lần',       target: 1, xp: 320, rankPoints: 130, treasury: 55 },
    { id: 'q108', diff: 'easy', type: 'photo_studio',     icon: '📸', title: 'Lưu ảnh hoàng gia',        desc: 'Mở và lưu ảnh kỷ niệm tại Phòng Chụp Ảnh 1 lần',            target: 1, xp: 275, rankPoints: 110, treasury: 50 },
    { id: 'q109', diff: 'easy', type: 'royal_tour',       icon: '🎭', title: 'Cải trang vi hành',        desc: 'Khởi hành Vi Hành dân gian hoặc Du ngoạn Tứ Quý 1 lần',     target: 1, xp: 330, rankPoints: 135, treasury: 55 },
    { id: 'q110', diff: 'easy', type: 'imperial_envoy',   icon: '🐫', title: 'Tiếp đón sứ thần',         desc: 'Tiếp nhận cống phẩm vạn quốc tại Hành Cung 1 lần',          target: 1, xp: 320, rankPoints: 130, treasury: 60 },
    { id: 'q111', diff: 'easy', type: 'medical_care',     icon: '🩺', title: 'Bắt mạch Thái Y Viện',     desc: 'Bắt mạch, khám bệnh hoặc sắc thuốc tại Thái Y Viện 1 lần',  target: 1, xp: 290, rankPoints: 115, treasury: 50 },
    { id: 'q112', diff: 'easy', type: 'royal_spy',        icon: '🕵️', title: 'Phái thám tử mật vụ',      desc: 'Phái mật thám dò xét phủ đệ đại thần 1 lần',                target: 1, xp: 335, rankPoints: 135, treasury: 55 },
    { id: 'q113', diff: 'easy', type: 'grand_project',    icon: '🏛️', title: 'Khởi công kỳ quan',        desc: 'Rót vốn xây dựng Đại Công Trình triều đại 1 lần',           target: 1, xp: 350, rankPoints: 145, treasury: 60 },
    { id: 'q114', diff: 'easy', type: 'summer_resort',    icon: '🏕️', title: 'Ngự giá Hành Cung',        desc: 'Ngự giá nghỉ mát hoặc cử hành lễ điển Điển Chế 1 lần',      target: 1, xp: 330, rankPoints: 135, treasury: 55 },
    { id: 'q115', diff: 'easy', type: 'inner_stipend',    icon: '💰', title: 'Ban phát bổng lộc',        desc: 'Phát bổng lộc hoặc giải điềm Thiên Tượng tại Nội Vụ 1 lần', target: 1, xp: 300, rankPoints: 120, treasury: 55 },
    { id: 'q116', diff: 'easy', type: 'kvk_action',       icon: '⚔️', title: 'Điểm binh quân doanh',     desc: 'Nâng cấp, cứu thương hoặc xuất binh trong KvK 1 lần',       target: 1, xp: 340, rankPoints: 140, treasury: 60 },

    // 14 NHIỆM VỤ VỪA MỚI (q117..q130 — 5 bộ thưởng Kỳ đầu trang trí sẵn độc quyền!)
    { id: 'q117', diff: 'medium', type: 'buddha_pray',      icon: '🙏', title: 'Thành tâm lễ Phật',        desc: 'Dâng hương / chép kinh / phóng sinh 3 lần tại Phật Đường',  target: 3, xp: 560, rankPoints: 240, treasury: 60, rewardBundle: 'ex_head_4' },
    { id: 'q118', diff: 'medium', type: 'pve_patrol',       icon: '🚩', title: 'Bình định tứ phương',      desc: 'Tuần tra hoặc xuất quân Châu Phủ 3 lần',                     target: 3, xp: 600, rankPoints: 255, treasury: 65, rewardBundle: 'ex_head_5' },
    { id: 'q119', diff: 'medium', type: 'pet_care',         icon: '🐱', title: 'Ngự Uyển rộn ràng',        desc: 'Chăm sóc thú cưng hoàng gia 3 lần',                          target: 3, xp: 520, rankPoints: 220, treasury: 55, bonusTreasury: 25 },
    { id: 'q120', diff: 'medium', type: 'commerce_invest',  icon: '⛵', title: 'Hưng thịnh thương đạo',    desc: 'Thu lợi hoặc đầu tư Thương Hội 2 lần',                       target: 2, xp: 575, rankPoints: 245, treasury: 65, rewardBundle: 'ex_head_8' },
    { id: 'q121', diff: 'medium', type: 'prison_judge',     icon: '⚖️', title: 'Minh kính cao huyền',      desc: 'Thẩm vấn hoặc xét xử tại Hình Ty 3 lần',                     target: 3, xp: 610, rankPoints: 260, treasury: 60, bonusTreasury: 25 },
    { id: 'q122', diff: 'medium', type: 'secret_memorial',  icon: '🖋️', title: 'Chu phê long án',          desc: 'Ngự phê 3 bản Mật Chiết tại Chính Điện',                     target: 3, xp: 590, rankPoints: 250, treasury: 60, rewardBundle: 'ex_head_9' },
    { id: 'q123', diff: 'medium', type: 'royal_tour',       icon: '🛶', title: 'Sát dân hiểu tình',        desc: 'Khởi hành Vi Hành hoặc Tứ Quý 2 lần',                        target: 2, xp: 560, rankPoints: 235, treasury: 60, bonusTreasury: 25 },
    { id: 'q124', diff: 'medium', type: 'medical_care',     icon: '🌿', title: 'An khang lục cung',        desc: 'Khám bệnh hoặc sắc thuốc Thái Y Viện 3 lần',                 target: 3, xp: 540, rankPoints: 225, treasury: 55, bonusTreasury: 20 },
    { id: 'q125', diff: 'medium', type: 'royal_spy',        icon: '🏮', title: 'Lưới trời lồng lộng',      desc: 'Phái mật thám do thám phủ đệ 2 lần',                         target: 2, xp: 620, rankPoints: 265, treasury: 65, rewardBundle: 'ex_head_10' },
    { id: 'q126', diff: 'medium', type: 'grand_project',    icon: '🏗️', title: 'Kiến thiết giang sơn',     desc: 'Rót vốn xây dựng Đại Công Trình 2 lần',                      target: 2, xp: 640, rankPoints: 275, treasury: 70, bonusTreasury: 30 },
    { id: 'q127', diff: 'medium', type: 'imperial_envoy',   icon: '💎', title: 'Vạn quốc triều bái',       desc: 'Tiếp nhận cống phẩm sứ thần 2 lần',                          target: 2, xp: 580, rankPoints: 245, treasury: 65, bonusTreasury: 25 },
    { id: 'q128', diff: 'medium', type: 'emperor_cultivate',icon: '🔥', title: 'Văn võ song toàn',         desc: 'Tu dưỡng Long Thể tại Chính Điện 2 lần',                     target: 2, xp: 550, rankPoints: 230, treasury: 60, bonusTreasury: 20 },
    { id: 'q129', diff: 'medium', type: 'inner_stipend',    icon: '🔭', title: 'Thuận thiên trị quốc',     desc: 'Phát bổng lộc hoặc giải điềm Thiên Tượng 2 lần',             target: 2, xp: 540, rankPoints: 230, treasury: 60, bonusTreasury: 20 },
    { id: 'q130', diff: 'medium', type: 'kvk_action',       icon: '🛡️', title: 'Chỉnh bị binh mã',         desc: 'Nâng cấp quân doanh hoặc điều binh KvK 2 lần',               target: 2, xp: 630, rankPoints: 270, treasury: 70, bonusTreasury: 30 },

    // 10 NHIỆM VỤ KHÓ MỚI (q131..q140 — 5 bộ thưởng Kỳ đầu & Lễ phục Chí Tôn độc quyền!)
    { id: 'q131', diff: 'hard', type: 'secret_memorial',  icon: '👑', title: 'Vạn cơ tại ngự án',         desc: 'Ngự phê 6 bản Mật Chiết tại Chính Điện trong ngày',          target: 6, xp: 980,  rankPoints: 430, treasury: 95,  rewardBundle: 'ex_head_3' },
    { id: 'q132', diff: 'hard', type: 'pve_patrol',       icon: '🐉', title: 'Uy chấn biên cương',        desc: 'Tuần tra hoặc xuất quân bình định Châu Phủ 5 lần',           target: 5, xp: 1050, rankPoints: 460, treasury: 100, rewardBundle: 'ex_head_6' },
    { id: 'q133', diff: 'hard', type: 'grand_project',    icon: '🏯', title: 'Thiên cổ kỳ quan',          desc: 'Rót vốn xây dựng Đại Công Trình 4 lần trong ngày',           target: 4, xp: 1120, rankPoints: 480, treasury: 110, rewardBundle: 'ex_head_7' },
    { id: 'q134', diff: 'hard', type: 'buddha_pray',      icon: '✨', title: 'Vạn phúc giáng lâm',        desc: 'Dâng hương / chép kinh / phóng sinh 6 lần tại Phật Đường',   target: 6, xp: 920,  rankPoints: 400, treasury: 90,  rewardBundle: 'ex_robe_3' },
    { id: 'q135', diff: 'hard', type: 'prison_judge',     icon: '⚔️', title: 'Thiết diện thanh thiên',    desc: 'Xét xử / thẩm vấn tại Hình Ty 5 lần trong ngày',             target: 5, xp: 980,  rankPoints: 425, treasury: 95,  rewardBundle: 'ex_orn_3' },
    { id: 'q136', diff: 'hard', type: 'commerce_invest',  icon: '💰', title: 'Phú quốc cường binh',       desc: 'Thu lợi hoặc nâng cấp Thương Hội 4 lần',                     target: 4, xp: 960,  rankPoints: 415, treasury: 95,  bonusTreasury: 40 },
    { id: 'q137', diff: 'hard', type: 'royal_spy',        icon: '👁️', title: 'Thấu tỏ triều đình',        desc: 'Phái mật thám hoặc tịch biên tham quan 4 lần',               target: 4, xp: 1020, rankPoints: 445, treasury: 100, bonusTreasury: 40 },
    { id: 'q138', diff: 'hard', type: 'pet_care',         icon: '🦚', title: 'Bách thú triều nghi',       desc: 'Chăm sóc thú cưng Ngự Uyển 6 lần trong ngày',                target: 6, xp: 880,  rankPoints: 385, treasury: 85,  bonusTreasury: 35 },
    { id: 'q139', diff: 'hard', type: 'medical_care',     icon: '💊', title: 'Thần y hộ quốc',            desc: 'Bắt mạch / khám bệnh / sắc thuốc Thái Y Viện 6 lần',         target: 6, xp: 900,  rankPoints: 390, treasury: 85,  bonusTreasury: 35 },
    { id: 'q140', diff: 'hard', type: 'kvk_action',       icon: '🔥', title: 'Thống lĩnh tam quân',       desc: 'Thực hiện 4 lượt nâng cấp, luyện quân hoặc xuất trận KvK',   target: 4, xp: 1100, rankPoints: 470, treasury: 105, bonusTreasury: 45 }
  ];

  if (typeof MASTER_QUEST_POOL !== 'undefined') registerUnique(MASTER_QUEST_POOL, EXTRA_40_QUESTS);

  // ---- 11. GẮN BẮT SỰ KIỆN TỰ ĐỘNG CHO TẤT CẢ LOẠI NHIỆM VỤ MỚI ----
  const QUEST_CLICK_HOOKS = [
    { sel: '#bh-act-incense, #bh-act-sutra, #bh-act-fertility, #bh-act-pardon', type: 'buddha_pray' },
    { sel: '#pve-spawn-patrol, #pve-btn-attack', type: 'pve_patrol' },
    { sel: '#pg-buy, #pg-feed, #pg-play', type: 'pet_care' },
    { sel: '#ia-com-collect, [data-com-up]', type: 'commerce_invest' },
    { sel: '#btn-pr-do-arrest, #btn-pr-interrogate, #btn-pr-torture, #btn-pr-pardon, #btn-pr-exile, #btn-pr-poison, #btn-pr-behead', type: 'prison_judge' },
    { sel: '[data-emp-seal]', type: 'secret_memorial' },
    { sel: '[data-emp-cult]', type: 'emperor_cultivate' },
    { sel: '#ps-btn-download', type: 'photo_studio' },
    { sel: '#hub-tour-go, #hub-btn-start-season', type: 'royal_tour' },
    { sel: '[data-envoy-accept]', type: 'imperial_envoy' },
    { sel: '#med-act-pulse, #med-act-checkup, #med-act-brew, #med-act-all', type: 'medical_care' },
    { sel: '#emp-btn-spy-track, #emp-btn-spy-raid', type: 'royal_spy' },
    { sel: '#emp-btn-fund-proj', type: 'grand_project' },
    { sel: '#qr-btn-go-summer, #qr-btn-silk-rite, #qr-btn-kunning, #qr-btn-home-visit', type: 'summer_resort' },
    { sel: '#ia-pay-all, #ia-astro-resolve, #ia-let-check, [data-let-claim]', type: 'inner_stipend' },
    { sel: '#kvk-btn-upg-barracks, #kvk-btn-upg-castle, #kvk-btn-upg-vault, #kvk-btn-heal-all, #kvk-act-attack, #kvk-act-skill', type: 'kvk_action' }
  ];

  if (!window._htgpQuestHooksBound) {
    window._htgpQuestHooksBound = true;
    document.addEventListener('click', (ev) => {
      if (typeof recordQuestProgress !== 'function') return;
      const target = ev.target && ev.target.closest ? ev.target.closest('button') : null;
      if (!target || target.disabled) return;
      for (let i = 0; i < QUEST_CLICK_HOOKS.length; i++) {
        const h = QUEST_CLICK_HOOKS[i];
        if (target.matches(h.sel)) {
          recordQuestProgress(h.type, 1);
          break;
        }
      }
    }, true);
  }

  if (typeof _portraitSvgCache !== 'undefined' && _portraitSvgCache && typeof _portraitSvgCache.clear === 'function') {
    _portraitSvgCache.clear();
  }

  window.HTGP_COUTURE_V4 = {
    version: '4.0',
    addedCounts: {
      tqHeads: NEW_TQ_HEADS.length,
      vnHeads: NEW_VN_HEADS.length,
      tqRobes: NEW_TQ_ROBES.length,
      vnRobes: NEW_VN_ROBES.length,
      tqOrns: NEW_TQ_ORNS.length,
      vnOrns: NEW_VN_ORNS.length,
      tqFemalePals: NEW_TQ_FEMALE_PALS.length,
      vnFemalePals: NEW_VN_FEMALE_PALS.length,
      tqMaleHats: NEW_TQ_MALE_HATS.length,
      vnMaleHats: NEW_VN_MALE_HATS.length,
      tqMaleRobes: NEW_TQ_MALE_ROBES.length,
      vnMaleRobes: NEW_VN_MALE_ROBES.length,
      tqMalePals: NEW_TQ_MALE_PALS.length,
      vnMalePals: NEW_VN_MALE_PALS.length,
      extraQuests: EXTRA_40_QUESTS.length
    }
  };
})();
