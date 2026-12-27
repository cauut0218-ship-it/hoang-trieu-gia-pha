'use strict';

// =========================================================================
    // HỆ THỐNG v127: BẢN ĐỒ CHÂU PHỦ PVE • TỪ NINH PHẬT ĐƯỜNG • NỘI VỤ PHỦ
    // BÍ MẬT ẨN • ĐẠI TIỆC SINH THẦN • KHÂM THIÊN GIÁM • THÚ CƯNG • THƯƠNG HỘI • THƯ HÒA THÂN
    // =========================================================================
    let pveMapScale = 0.72, pveMapX = 12, pveMapY = 10, pveMapPanAbortCtrl = null, pveMarchAnimId = null;
    let buddhaScale = 0.76, buddhaX = 12, buddhaY = 10, buddhaPanAbortCtrl = null;
    let petGardenScale = 0.74, petGardenX = 12, petGardenY = 10, petGardenPanAbortCtrl = null;
    let tourMapScale = 0.74, tourMapX = 12, tourMapY = 10, tourMapPanAbortCtrl = null;

    function getTourRoadRoute(spotId) {
      // Tuyến đường lát đá & cầu son khớp 100% với buildTourMapSvg()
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
      const top = princes.slice(0, 4);
      const maxS = Math.max(100, ...(top.map(x => x.score) || [100]));
      const bars = top.map((item, i) => {
        const bx = 95 + i * 125;
        const bh = Math.max(16, Math.round((item.score / maxS) * 56));
        const col = item.p.isCrownPrince ? '#FACC15' : (i === 0 ? '#EF4444' : '#D97706');
        return `<g>
          <rect x="${bx - 22}" y="${116 - bh}" width="44" height="${bh}" rx="4" fill="${col}" stroke="#FEF9C3" stroke-width="1.4"/>
          <text x="${bx}" y="${111 - bh}" text-anchor="middle" font-size="10" font-weight="800" fill="#FEF08A">${item.score}</text>
          <text x="${bx}" y="130" text-anchor="middle" font-size="9.5" font-weight="700" fill="#FFF7DF">${escapeCloudHtml((item.p.given || item.p.name).slice(0, 10))}</text>
        </g>`;
      }).join('');
      return `<svg viewBox="0 0 600 142" class="w-full rounded-xl border-2 border-[#C9A24B]" style="display:block;background:linear-gradient(180deg,#4E0B0B 0%,#260505 100%);">
        <rect x="8" y="8" width="584" height="126" rx="8" fill="none" stroke="#D4A93F" stroke-width="1.2" opacity="0.55"/>
        <rect x="175" y="14" width="250" height="26" rx="13" fill="#7F1D1D" stroke="#FACC15" stroke-width="1.8"/>
        <text x="300" y="31" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="800" fill="#FEF08A">⚔️ CỤC DIỆN CỬU LONG ĐOẠT ĐÍCH</text>
        <line x1="40" y1="116" x2="560" y2="116" stroke="#C9A24B" stroke-width="1.5" opacity="0.65"/>
        ${top.length ? bars : '<text x="300" y="84" text-anchor="middle" font-size="12" fill="#FDE68A">Chưa có Hoàng tử đủ 12 tuổi tham gia tranh ngôi</text>'}
      </svg>`;
    }

        function getTourMapSpots() {
      const vn = isVN();
      return [
        { id: 'tour_market',  icon: '🏮', name: vn ? 'Chợ Đêm Thăng Long' : 'Chợ Đêm Trường An',  shortTag: 'Kỳ ngộ Mỹ Nhân',   x: 300, y: 235, desc: 'Phố đèn lồng náo nhiệt — dễ kỳ ngộ mỹ nhân dân gian hoặc nghe chuyện phố thị.' },
        { id: 'tour_tea',     icon: '🍵', name: vn ? 'Trà Quán Hồ Tây'    : 'Trà Quán Văn Nhân',  shortTag: 'Gặp Hiền Tài',     x: 615, y: 175, desc: 'Nơi tao nhân mặc khách hội tụ — dễ gặp danh sĩ hiến kế trị quốc (+Uy vọng).' },
        { id: 'tour_pier',    icon: '⛵', name: vn ? 'Bến Thuyền Sông Hồng': 'Bến Thuyền Giang Nam',shortTag: 'Thương Buôn & Mỹ Nhân', x: 925, y: 265, desc: 'Thuyền buồm tấp nập — kiểm tra thương buôn (+Ngân khố) hoặc kỳ ngộ giai nhân sông nước.' },
        { id: 'tour_yamen',   icon: '🏛️', name: vn ? 'Phủ Đường Trấn Thủ' : 'Phủ Đường Châu Phủ', shortTag: 'Bắt Quan Tham',    x: 270, y: 515, desc: 'Thanh tra sổ sách quan lại — bắt quả tang quan tham sung công +115 Ngân khố!' },
        { id: 'tour_temple',  icon: '⛩️', name: vn ? 'Chùa Cổ Non Thiêng' : 'Miếu Cổ Ngoại Thành',shortTag: 'Cầu Phúc An Khang',x: 635, y: 540, desc: 'Cổ tự linh thiêng trên đồi thông — dâng hương nhận +15 Phúc khí & +4 Khí huyết.' },
        { id: 'tour_village', icon: '🌾', name: vn ? 'Làng Quê Đồng Bằng' : 'Thôn Làng Nông Gia', shortTag: 'An Dân Khuyến Nông',x: 945, y: 505, desc: 'Thăm hỏi mùa màng đồng lúa — tăng mạnh Dân tâm & tuyển binh lực.' }
      ];
    }

    function buildTourMapSvg() {
      const pine = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
        <ellipse cx="3" cy="12" rx="11" ry="4" fill="#1E3A1E" opacity="0.24"/>
        <rect x="-2.4" y="2" width="4.8" height="10" rx="1" fill="#6B4423"/>
        <polygon points="0,-24 -12,-6 12,-6" fill="#1E6B43"/>
        <polygon points="0,-16 -15,1 15,1" fill="#2A8554"/>
        <polygon points="0,-8 -17,7 17,7" fill="#165032"/>
        <polygon points="0,-24 0,-6 12,-6" fill="#34A867" opacity="0.5"/>
      </g>`;
      const blossom = (x, y, s = 1, c1 = '#F472B6', c2 = '#FBCFE8') => `<g transform="translate(${x},${y}) scale(${s})">
        <ellipse cx="2" cy="13" rx="13" ry="4.5" fill="#365314" opacity="0.22"/>
        <path d="M-2,12 Q-1,2 -6,-5 M2,12 Q2,3 7,-4" stroke="#6B3E26" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <circle cx="-8" cy="-8" r="10" fill="${c1}"/>
        <circle cx="8" cy="-7" r="9.5" fill="${c1}"/>
        <circle cx="0" cy="-14" r="11" fill="${c2}"/>
        <circle cx="-3" cy="-5" r="7" fill="#FDF2F8" opacity="0.8"/>
        <circle cx="5" cy="-11" r="5" fill="#F9A8D4"/>
      </g>`;
      const willow = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
        <ellipse cx="0" cy="14" rx="14" ry="4" fill="#14532D" opacity="0.2"/>
        <path d="M-2,14 Q-1,0 1,-10" stroke="#5C3A21" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <ellipse cx="0" cy="-12" rx="18" ry="11" fill="#4ADE80" opacity="0.92"/>
        <path d="M-14,-8 Q-17,4 -13,12 M-7,-8 Q-9,6 -6,14 M0,-7 Q0,7 1,15 M8,-8 Q10,6 7,14 M14,-8 Q17,4 13,12" stroke="#16A34A" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      </g>`;
      const maple = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
        <ellipse cx="2" cy="12" rx="12" ry="4" fill="#451A03" opacity="0.22"/>
        <rect x="-2.2" y="1" width="4.4" height="11" fill="#5C3A21"/>
        <circle cx="-7" cy="-6" r="9" fill="#DC2626"/>
        <circle cx="7" cy="-5" r="9" fill="#EA580C"/>
        <circle cx="0" cy="-13" r="10.5" fill="#F97316"/>
        <circle cx="3" cy="-9" r="5.5" fill="#FACC15" opacity="0.85"/>
      </g>`;
      const house = (x, y, w = 44, h = 24, roof = '#8B1E1E', wall = '#FFF8EB', lantern = false) => `<g transform="translate(${x},${y})">
        <ellipse cx="3" cy="${h + 3}" rx="${w * 0.62}" ry="6" fill="#292524" opacity="0.22"/>
        <rect x="${-w/2}" y="0" width="${w}" height="${h}" rx="2" fill="${wall}" stroke="#8C6B48" stroke-width="1.5"/>
        <rect x="${-w/2 + 5}" y="6" width="8" height="8" rx="1" fill="#FEF08A" stroke="#92400E" stroke-width="1"/>
        <rect x="${w/2 - 13}" y="6" width="8" height="8" rx="1" fill="#FEF08A" stroke="#92400E" stroke-width="1"/>
        <rect x="-5.5" y="${h - 13}" width="11" height="13" rx="1" fill="#7C2D12"/>
        <path d="M${-w/2 - 9},3 Q0,-19 ${w/2 + 9},3 L${w/2 + 5},6 L${-w/2 - 5},6 Z" fill="${roof}" stroke="#F5D67F" stroke-width="1.6"/>
        <line x1="${-w/2 - 4}" y1="-3" x2="${w/2 + 4}" y2="-3" stroke="#FEF08A" stroke-width="1" opacity="0.55"/>
        ${lantern ? `<circle cx="${-w/2 - 3}" cy="9" r="3.4" fill="#EF4444" stroke="#FEF08A" stroke-width="0.9"/><circle cx="${w/2 + 3}" cy="9" r="3.4" fill="#EF4444" stroke="#FEF08A" stroke-width="0.9"/>` : ''}
      </g>`;
      const boat = (x, y, s = 1, sail = true) => `<g transform="translate(${x},${y}) scale(${s})"><g class="tour-boat-bob">
        <ellipse cx="0" cy="14" rx="28" ry="6" fill="#0369A1" opacity="0.32"/>
        <path d="M-28,4 Q0,16 28,4 L20,14 L-20,14 Z" fill="#7C2D12" stroke="#D97706" stroke-width="1.4"/>
        <rect x="-12" y="-3" width="24" height="8" rx="2" fill="#991B1B" stroke="#FEF08A" stroke-width="1"/>
        ${sail ? `<line x1="0" y1="-34" x2="0" y2="5" stroke="#5C3A21" stroke-width="2.2"/><path d="M1,-32 Q22,-18 18,2 L1,3 Z" fill="#FFFDF5" stroke="#C9A24B" stroke-width="1.3"/><path d="M-1,-26 Q-16,-15 -13,2 L-1,3 Z" fill="#FEF3C7" stroke="#C9A24B" stroke-width="1.1"/>` : `<circle cx="-16" cy="1" r="3" fill="#EF4444" stroke="#FEF08A" stroke-width="0.8"/><circle cx="16" cy="1" r="3" fill="#EF4444" stroke="#FEF08A" stroke-width="0.8"/>`}
      </g></g>`;
      const flowerPatch = (x, y) => `<g transform="translate(${x},${y})">
        <circle cx="-7" cy="2" r="2.6" fill="#F472B6"/><circle cx="0" cy="-3" r="2.8" fill="#FACC15"/>
        <circle cx="8" cy="1" r="2.5" fill="#FB7185"/><circle cx="3" cy="5" r="2.3" fill="#FFFDF5"/>
        <circle cx="-4" cy="-4" r="2.2" fill="#C084FC"/>
      </g>`;
      const cloud = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})" opacity="0.62"><g class="emp-cloud">
        <ellipse cx="0" cy="0" rx="34" ry="11" fill="#FFFDF8"/>
        <ellipse cx="-16" cy="-5" rx="18" ry="9" fill="#FFFDF8"/>
        <ellipse cx="15" cy="-4" rx="20" ry="8.5" fill="#FFFDF8"/>
      </g></g>`;

      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 700" width="1200" height="700" style="position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;">
        <defs>
          <linearGradient id="tmMeadow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#C8E69D"/>
            <stop offset="45%" stop-color="#A8D67E"/>
            <stop offset="100%" stop-color="#88BE62"/>
          </linearGradient>
          <linearGradient id="tmRiverGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#38BDF8"/>
            <stop offset="50%" stop-color="#0EA5E9"/>
            <stop offset="100%" stop-color="#0369A1"/>
          </linearGradient>
          <radialGradient id="tmLake" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#67E8F9"/>
            <stop offset="70%" stop-color="#0EA5E9"/>
            <stop offset="100%" stop-color="#0284C7"/>
          </radialGradient>
          <linearGradient id="tmHill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#65A30D"/>
            <stop offset="100%" stop-color="#3F6212"/>
          </linearGradient>
        </defs>

        <!-- Nền đồng cỏ xanh mướt & đồi nhấp nhô rực rỡ -->
        <rect width="1200" height="700" fill="url(#tmMeadow)"/>
        <ellipse cx="190" cy="120" rx="220" ry="95" fill="#9ED16F" opacity="0.65"/>
        <ellipse cx="640" cy="590" rx="210" ry="110" fill="#7FB556" opacity="0.68"/>
        <ellipse cx="1010" cy="145" rx="220" ry="95" fill="#93C767" opacity="0.62"/>
        <ellipse cx="260" cy="560" rx="210" ry="95" fill="#B6DB85" opacity="0.58"/>

        <!-- Dãy đồi núi xanh lam thơ mộng phía chân trời trên -->
        <g opacity="0.88">
          <path d="M0,118 Q130,30 270,108 Q410,18 550,96 Q700,22 860,104 Q1020,24 1200,98 L1200,0 L0,0 Z" fill="#52796F" opacity="0.34"/>
          <path d="M0,132 Q110,68 235,122 Q365,56 510,118 Q680,52 840,124 Q1010,62 1200,115 L1200,0 L0,0 Z" fill="#6B9E57" opacity="0.42"/>
        </g>

        <!-- Tường Hoàng Thành & Cổng Ngọ Môn góc trên trái (nơi Hoàng thượng cải trang xuất cung) -->
        <g transform="translate(26,18)">
          <rect x="0" y="24" width="215" height="44" rx="4" fill="#991B1B" stroke="#FACC15" stroke-width="2.2"/>
          <path d="M-8,26 Q107,-4 223,26 Z" fill="#D97706" stroke="#FEF08A" stroke-width="2"/>
          <rect x="86" y="38" width="42" height="30" rx="18" fill="#3B0707" stroke="#FEF08A" stroke-width="1.5"/>
          <line x1="22" y1="24" x2="22" y2="-4" stroke="#FEF08A" stroke-width="2"/><polygon class="tour-lantern-sway" points="22,-4 42,2 22,8" fill="#DC2626" stroke="#FACC15" stroke-width="0.9"/>
          <line x1="193" y1="24" x2="193" y2="-4" stroke="#FEF08A" stroke-width="2"/><polygon class="tour-lantern-sway" points="193,-4 213,2 193,8" fill="#DC2626" stroke="#FACC15" stroke-width="0.9"/>
          <text x="107" y="20" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="800" fill="#FEF9C3">🏯 HOÀNG THÀNH</text>
        </g>

        <!-- Hồ Tây / Hồ Sen xanh ngọc phía Trà Quán -->
        <ellipse cx="620" cy="185" rx="145" ry="74" fill="#E6D5A7" opacity="0.7"/>
        <ellipse cx="620" cy="185" rx="134" ry="64" fill="url(#tmLake)" stroke="#BAE6FD" stroke-width="2.5"/>
        <!-- Lá sen & hoa sen hồng trên hồ -->
        <circle cx="536" cy="176" r="11" fill="#16A34A"/><circle cx="539" cy="173" r="4.5" fill="#F472B6"/>
        <circle cx="560" cy="212" r="9.5" fill="#15803D"/><circle cx="562" cy="209" r="4" fill="#FB7185"/>
        <circle cx="696" cy="166" r="10.5" fill="#16A34A"/><circle cx="698" cy="163" r="4.2" fill="#F472B6"/>
        <circle cx="684" cy="214" r="11" fill="#22C55E"/><circle cx="687" cy="211" r="4.5" fill="#F9A8D4"/>

        <!-- Cánh đồng lúa vàng óng & xanh non góc phải dưới (Làng Quê) -->
        <g transform="translate(805,418)">
          <rect x="0" y="0" width="350" height="236" rx="28" fill="#EAB308" opacity="0.34" stroke="#A16207" stroke-width="2"/>
          <rect x="14" y="14" width="152" height="94" rx="10" fill="#FDE047" stroke="#CA8A04" stroke-width="1.8"/>
          <rect x="180" y="14" width="156" height="94" rx="10" fill="#BEF264" stroke="#65A30D" stroke-width="1.8"/>
          <rect x="14" y="122" width="152" height="98" rx="10" fill="#A3E635" stroke="#4D7C0F" stroke-width="1.8"/>
          <rect x="180" y="122" width="156" height="98" rx="10" fill="#FACC15" stroke="#B45309" stroke-width="1.8"/>
          <path d="M26,42 L154,42 M26,72 L154,72 M192,42 L324,42 M192,72 L324,72 M26,154 L154,154 M26,184 L154,184 M192,154 L324,154 M192,184 L324,184" stroke="#FFFFFF" stroke-width="1.5" stroke-dasharray="10 8" opacity="0.55"/>
        </g>

        <!-- Đồi Chùa Cổ Non Thiêng phía giữa dưới -->
        <ellipse cx="635" cy="542" rx="138" ry="82" fill="#5D9440" stroke="#3F6212" stroke-width="2" opacity="0.9"/>
        <ellipse cx="635" cy="532" rx="102" ry="56" fill="#77B354" opacity="0.9"/>
        <!-- Bậc thang đá lên chùa -->
        <g stroke="#E7DFD1" stroke-width="22" opacity="0.85"><line x1="635" y1="622" x2="635" y2="550"/></g>
        <g stroke="#92400E" stroke-width="1.5">
          <line x1="624" y1="612" x2="646" y2="612"/><line x1="624" y1="600" x2="646" y2="600"/><line x1="624" y1="588" x2="646" y2="588"/><line x1="624" y1="576" x2="646" y2="576"/>
        </g>

        <!-- Dòng sông Giang Nam rộng lớn uốn lượn với bờ cát vàng & sóng trắng -->
        <path d="M-20,382 C200,320 385,432 605,362 C825,292 985,392 1220,325" fill="none" stroke="#E7D4A6" stroke-width="68" stroke-linecap="round"/>
        <path d="M-20,382 C200,320 385,432 605,362 C825,292 985,392 1220,325" fill="none" stroke="#7DD3FC" stroke-width="50" stroke-linecap="round"/>
        <path d="M-20,382 C200,320 385,432 605,362 C825,292 985,392 1220,325" fill="none" stroke="url(#tmRiverGrad)" stroke-width="38" stroke-linecap="round"/>
        <path d="M10,378 C205,318 390,428 605,358 C825,288 985,388 1195,323" fill="none" stroke="#E0F2FE" stroke-width="3" stroke-dasharray="16 18" opacity="0.82"/>

        <!-- Đường lát đá cổ nối liền 6 khu vực -->
        <g fill="none" stroke-linecap="round">
          <path d="M140,86 L300,235 L615,175 L925,265" stroke="#8C6B42" stroke-width="16"/>
          <path d="M140,86 L300,235 L615,175 L925,265" stroke="#EFE1C2" stroke-width="10"/>
          <path d="M300,235 L462,380 L270,515 L635,540 L945,505 L925,265" stroke="#8C6B42" stroke-width="16"/>
          <path d="M300,235 L462,380 L270,515 L635,540 L945,505 L925,265" stroke="#EFE1C2" stroke-width="10"/>
        </g>

        <!-- 2 Cầu đá lan can son vàng bắc qua sông -->
        <g transform="translate(462,380) rotate(-9)">
          <rect x="-26" y="-26" width="52" height="52" rx="6" fill="#E8DAC0" stroke="#78350F" stroke-width="2.2"/>
          <rect x="-26" y="-27" width="52" height="7" rx="2" fill="#991B1B" stroke="#FACC15" stroke-width="1"/>
          <rect x="-26" y="20" width="52" height="7" rx="2" fill="#991B1B" stroke="#FACC15" stroke-width="1"/>
          <circle cx="-18" cy="-23.5" r="2.6" fill="#FEF08A"/><circle cx="18" cy="-23.5" r="2.6" fill="#FEF08A"/>
          <circle cx="-18" cy="23.5" r="2.6" fill="#FEF08A"/><circle cx="18" cy="23.5" r="2.6" fill="#FEF08A"/>
        </g>
        <g transform="translate(932,340) rotate(-8)">
          <rect x="-24" y="-25" width="48" height="50" rx="6" fill="#E8DAC0" stroke="#78350F" stroke-width="2.2"/>
          <rect x="-24" y="-26" width="48" height="7" rx="2" fill="#991B1B" stroke="#FACC15" stroke-width="1"/>
          <rect x="-24" y="19" width="48" height="7" rx="2" fill="#991B1B" stroke="#FACC15" stroke-width="1"/>
        </g>

        <!-- Thuyền buồm & Thuyền hoa trên sông -->
        ${boat(175, 354, 0.9, false)}
        ${boat(695, 336, 1.0, false)}
        ${boat(825, 326, 1.15, true)}
        ${boat(1065, 338, 1.05, true)}

        <!-- 1. Khu Chợ Đêm rực rỡ đèn lồng (quanh 300, 235) -->
        ${house(215, 210, 48, 26, '#B91C1C', '#FFF7ED', true)}
        ${house(278, 162, 52, 26, '#D97706', '#FEF3C7', true)}
        ${house(378, 206, 48, 25, '#9F1239', '#FFF1F2', true)}
        ${house(232, 272, 42, 22, '#B45309', '#FFFBEB', true)}
        <!-- Dây đèn lồng đỏ ngang phố chợ -->
        <path d="M225,214 Q298,236 372,212" fill="none" stroke="#991B1B" stroke-width="1.4"/>
        <circle cx="255" cy="222" r="4" fill="#EF4444" stroke="#FEF08A" stroke-width="1"/>
        <circle cx="298" cy="227" r="4.5" fill="#F97316" stroke="#FEF08A" stroke-width="1"/>
        <circle cx="342" cy="221" r="4" fill="#EF4444" stroke="#FEF08A" stroke-width="1"/>

        <!-- 2. Đình Trà Quán 2 tầng ven hồ (quanh 615, 175) -->
        <g transform="translate(615,126)">
          <rect x="-22" y="-4" width="44" height="22" fill="#FFFBEB" stroke="#92400E" stroke-width="1.5"/>
          <polygon points="-34,-2 0,-22 34,-2" fill="#0F766E" stroke="#FDE047" stroke-width="1.6"/>
          <polygon points="-24,-18 0,-34 24,-18" fill="#0D9488" stroke="#FEF08A" stroke-width="1.5"/>
        </g>

        <!-- 3. Bến Thuyền & Kho Thương Hội (quanh 925, 265) -->
        <rect x="875" y="294" width="94" height="14" rx="3" fill="#92400E" stroke="#FDE68A" stroke-width="1.2"/>
        ${house(865, 224, 52, 26, '#1E40AF', '#EFF6FF', false)}
        ${house(988, 232, 48, 25, '#0F766E', '#F0FDFA', false)}

        <!-- 4. Phủ Đường Châu Phủ & Nhà Dân (quanh 270, 515) -->
        ${house(270, 442, 66, 30, '#334155', '#F8FAFC', true)}
        ${house(178, 492, 46, 24, '#475569', '#FFFDF8', false)}
        ${house(352, 520, 44, 23, '#64748B', '#FFF8EB', false)}
        ${house(196, 560, 42, 22, '#78350F', '#FEF3C7', false)}

        <!-- 5. Bảo Tháp Chùa Cổ 3 tầng (quanh 635, 540) -->
        <g transform="translate(708,494)">
          <rect x="-18" y="4" width="36" height="18" fill="#FFF8EB" stroke="#92400E" stroke-width="1.4"/>
          <polygon points="-28,6 0,-10 28,6" fill="#B45309" stroke="#FEF08A" stroke-width="1.5"/>
          <rect x="-13" y="-22" width="26" height="14" fill="#FFF8EB" stroke="#92400E" stroke-width="1.3"/>
          <polygon points="-22,-20 0,-34 22,-20" fill="#D97706" stroke="#FEF08A" stroke-width="1.5"/>
          <polygon points="-14,-34 0,-48 14,-34" fill="#F59E0B" stroke="#FEF9C3" stroke-width="1.4"/>
        </g>

        <!-- 6. Nhà Nông Gia ven đồng lúa (quanh 945, 505) -->
        ${house(862, 468, 42, 22, '#A16207', '#FEF9C3', false)}
        ${house(1038, 476, 44, 22, '#92400E', '#FFFBEB', false)}
        ${house(1022, 562, 40, 21, '#78350F', '#FFF8EB', false)}

        <!-- Rừng cây đa sắc: Liễu rủ ven sông, Hoa đào hồng, Phong đỏ, Thông xanh & thảm hoa -->
        ${willow(365, 342, 1.05)}${willow(535, 348, 1.0)}${willow(745, 306, 1.05)}${willow(1005, 378, 1.0)}
        ${blossom(130, 178, 1.1)}${blossom(460, 148, 1.15)}${blossom(752, 152, 1.1)}${blossom(1088, 185, 1.15)}
        ${blossom(882, 578, 1.05)}${blossom(1108, 568, 1.05)}
        ${maple(525, 515, 1.15)}${maple(745, 558, 1.12)}${maple(572, 608, 1.05)}
        ${pine(82, 265, 1.1)}${pine(115, 305, 0.95)}${pine(102, 495, 1.12)}${pine(128, 605, 1.05)}
        ${pine(422, 588, 1.05)}${pine(1132, 250, 1.1)}${pine(1140, 445, 1.0)}
        ${flowerPatch(398, 298)}${flowerPatch(530, 265)}${flowerPatch(785, 240)}${flowerPatch(415, 475)}${flowerPatch(785, 610)}${flowerPatch(145, 435)}
        ${cloud(390, 56, 1.05)}${cloud(885, 64, 1.1)}${cloud(1080, 96, 0.85)}
      </svg>`;
    }


    // -------------------------------------------------------------------------
    // BẢN ĐỒ TỨ QUÝ CUNG ĐÌNH (XUÂN DU • HẠ THỬ • THU LIỆP • ĐÔNG YẾN) & MINH HỌA ĐỘNG
    // -------------------------------------------------------------------------
    let seasonalMapScale = 0.72, seasonalMapX = 12, seasonalMapY = 10, seasonalMapPanAbortCtrl = null;
    let seasonalAnimId = null;
    let tourAnimId = null;

    function getSeasonalMapWaypoints(seasonKey) {
      if (seasonKey === 'spring') {
        return [
          { id: 'sp_gate',   day: 1, icon: '🏯', name: 'Cung Khởi Giá',       x: 185, y: 520, desc: 'Xa giá Hoàng Đế & Phi tần rời Chính Điện khởi hành Xuân Du.' },
          { id: 'sp_bridge', day: 2, icon: '🌉', name: 'Cầu Cửu Khúc',        x: 475, y: 365, desc: 'Dạo bước cầu son bắc qua hồ Uyên Ương ngắm cá chép & hoa sen.' },
          { id: 'sp_pav',    day: 3, icon: '🌸', name: 'Đình Thưởng Hoa Đào', x: 790, y: 245, desc: 'Ngâm thơ thưởng trà hoa đào, ban thưởng trâm ngọc tăng thánh sủng.' },
          { id: 'sp_feast',  day: 4, icon: '🥂', name: 'Ngự Uyển Xuân Yến',   x: 1015, y: 455, desc: 'Khai tiệc Xuân Yến dưới tán đào hồng rồi khởi giá hồi cung.' }
        ];
      }
      if (seasonKey === 'summer') {
        return [
          { id: 'su_gate',  day: 1, icon: '🏯', name: 'Cổng Bắc Khởi Giá',   x: 175, y: 525, desc: 'Đoàn Ngự Giá rời kinh thành tiến về Hành Cung Tỵ Thử.' },
          { id: 'su_pier',  day: 2, icon: '⛵', name: 'Bến Thuyền Rồng',     x: 465, y: 405, desc: 'Xuống thuyền rồng lướt sóng hồ xanh đón gió mát mùa hạ.' },
          { id: 'su_lotus', day: 3, icon: '🪷', name: 'Hồ Sen Ngàn Đóa',     x: 760, y: 270, desc: 'Thưởng sen hái đài, bầu không khí thanh mát dễ sinh hỷ tín.' },
          { id: 'su_pal',   day: 4, icon: '🏔️', name: 'Hành Cung Tỵ Thử',    x: 1015, y: 215, desc: 'Nghỉ mát tại Hành Cung trên núi xanh trước khi hồi cung.' }
        ];
      }
      if (seasonKey === 'autumn') {
        return [
          { id: 'au_camp',  day: 1, icon: '⛺', name: 'Ngự Doanh Hoàng Kim', x: 185, y: 515, desc: 'Dựng trướng vàng Mộc Lan, kiểm duyệt cấm quân & chiến mã.' },
          { id: 'au_maple', day: 2, icon: '🍁', name: 'Rừng Phong Đỏ',       x: 495, y: 360, desc: 'Phi ngựa xuyên rừng phong đỏ thắm rực rỡ sắc thu.' },
          { id: 'au_hunt',  day: 3, icon: '🏹', name: 'Bãi Săn Bạch Lộc',    x: 805, y: 235, desc: 'Hoàng thượng giương cung xạ tiễn, dương oai võ nghệ (+Quân sự).' },
          { id: 'au_moon',  day: 4, icon: '🌕', name: 'Đàn Tế Nguyệt Thu',   x: 1015, y: 465, desc: 'Tế trăng Trung Thu & thưởng bánh ngự yến rồi hồi cung.' }
        ];
      }
      return [
        { id: 'wi_gate',  day: 1, icon: '🏯', name: 'Ngọ Môn Tuyết Phủ',   x: 185, y: 520, desc: 'Đèn lồng đỏ thắp sáng lối đi giữa màn tuyết trắng tinh khôi.' },
        { id: 'wi_plum',  day: 2, icon: '🌺', name: 'Vườn Hồng Mai Tuyết', x: 485, y: 365, desc: 'Thưởng mai nở giữa tuyết đông, xoa dịu sóng ngầm lục cung.' },
        { id: 'wi_hall',  day: 3, icon: '🏮', name: 'Điện Thái Hòa Đại Yến',x: 795, y: 245, desc: 'Tụ hội Đế Hậu, Thái Hậu & Lục cung khai tiệc Trừ Tịch.' },
        { id: 'wi_fire',  day: 4, icon: '🎆', name: 'Đài Pháo Hoa Đón Xuân',x: 1015, y: 465, desc: 'Ngắm pháo hoa rực sáng trời đêm, ban lộc đầu năm rồi hồi cung.' }
      ];
    }

    function buildSeasonalMapSvg(seasonKey) {
      const wps = getSeasonalMapWaypoints(seasonKey);
      const pathD = `M${wps[0].x},${wps[0].y} Q${(wps[0].x+wps[1].x)/2},${wps[0].y-40} ${wps[1].x},${wps[1].y} T${wps[2].x},${wps[2].y} T${wps[3].x},${wps[3].y}`;

      const bgGrads = {
        spring: ['#E5F4C8', '#C6E79B', '#96C96E', '#7DD3FC', '#0EA5E9', '🌸 BẢN ĐỒ XUÂN DU NGỰ HOA VIÊN'],
        summer: ['#C8EBD4', '#9AD8B4', '#6BB890', '#38BDF8', '#0284C7', '🪷 BẢN ĐỒ HÀNH CUNG TRÁNH NÓNG TỴ THỬ'],
        autumn: ['#FDE6B6', '#F4C67A', '#D99B4E', '#60A5FA', '#2563EB', '🏹 BẢN ĐỒ THU LIỆP MỘC LAN & TẾ TRĂNG'],
        winter: ['#E2E8F0', '#CBD5E1', '#94A3B8', '#93C5FD', '#3B82F6', '❄️ BẢN ĐỒ GIA YẾN TRỪ TỊCH TỬ CẤM THÀNH']
      };
      const [c1, c2, c3, w1, w2, title] = bgGrads[seasonKey] || bgGrads.spring;

      const pavilion = (x, y, roof = '#991B1B', trim = '#FACC15') => `<g transform="translate(${x},${y})">
        <ellipse cx="0" cy="24" rx="46" ry="12" fill="#000" opacity="0.22"/>
        <rect x="-32" y="-4" width="64" height="28" rx="3" fill="#FFFDF5" stroke="#78350F" stroke-width="1.8"/>
        <rect x="-24" y="2" width="12" height="16" fill="#FEF08A" stroke="#92400E" stroke-width="1"/>
        <rect x="12" y="2" width="12" height="16" fill="#FEF08A" stroke="#92400E" stroke-width="1"/>
        <rect x="-6" y="6" width="12" height="18" fill="#7F1D1D"/>
        <polygon points="-48,-2 0,-34 48,-2" fill="${roof}" stroke="${trim}" stroke-width="2"/>
        <polygon points="-32,-20 0,-46 32,-20" fill="${roof}" stroke="${trim}" stroke-width="1.6"/>
        <circle cx="-38" cy="4" r="4" fill="#EF4444" stroke="#FEF08A" stroke-width="1" class="tour-lantern-sway"/>
        <circle cx="38" cy="4" r="4" fill="#EF4444" stroke="#FEF08A" stroke-width="1" class="tour-lantern-sway"/>
      </g>`;

      const decorTree = (x, y, s = 1) => {
        if (seasonKey === 'spring') return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-2.5" y="2" width="5" height="12" fill="#6B3E26"/><circle cx="-9" cy="-7" r="11" fill="#F472B6"/><circle cx="9" cy="-6" r="10.5" fill="#FB7185"/><circle cx="0" cy="-15" r="12" fill="#FBCFE8"/></g>`;
        if (seasonKey === 'summer') return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-2.5" y="2" width="5" height="12" fill="#5C3A21"/><circle cx="-9" cy="-7" r="11" fill="#15803D"/><circle cx="9" cy="-6" r="10.5" fill="#16A34A"/><circle cx="0" cy="-15" r="12" fill="#4ADE80"/></g>`;
        if (seasonKey === 'autumn') return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-2.5" y="2" width="5" height="12" fill="#5C3A21"/><circle cx="-9" cy="-7" r="11" fill="#DC2626"/><circle cx="9" cy="-6" r="10.5" fill="#EA580C"/><circle cx="0" cy="-15" r="12" fill="#F59E0B"/></g>`;
        return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-2.5" y="2" width="5" height="12" fill="#475569"/><polygon points="0,-24 -14,-4 14,-4" fill="#334155"/><polygon points="0,-14 -17,4 17,4" fill="#1E293B"/><polygon points="0,-24 -8,-12 8,-12" fill="#F8FAFC"/></g>`;
      };

      // Hiệu ứng rơi theo mùa (hoa đào / tuyết / lá phong)
      let particlesSvg = '';
      const pCoords = [[120,120],[280,180],[440,110],[620,160],[780,120],[960,150],[1080,220],[220,340],[540,420],[880,380],[1040,340],[360,260]];
      if (seasonKey === 'spring') {
        particlesSvg = pCoords.map(([px, py], i) => `<ellipse class="seasonal-petal" style="animation-delay:${(i*0.45).toFixed(2)}s" cx="${px}" cy="${py}" rx="5" ry="3" fill="${i%2?'#F472B6':'#FBCFE8'}"/>`).join('');
      } else if (seasonKey === 'winter') {
        particlesSvg = pCoords.map(([px, py], i) => `<circle class="seasonal-snow" style="animation-delay:${(i*0.38).toFixed(2)}s" cx="${px}" cy="${py}" r="${3 + (i%3)}" fill="#FFFFFF" opacity="0.9"/>`).join('');
      } else if (seasonKey === 'autumn') {
        particlesSvg = pCoords.map(([px, py], i) => `<ellipse class="seasonal-petal" style="animation-delay:${(i*0.5).toFixed(2)}s" cx="${px}" cy="${py}" rx="5.5" ry="3" fill="${i%2?'#EA580C':'#F59E0B'}"/>`).join('');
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
        <!-- Dãy núi cung đình phía chân trời -->
        <path d="M0,145 Q160,42 340,128 Q540,34 740,120 Q960,28 1200,124 L1200,0 L0,0 Z" fill="${seasonKey==='winter'?'#64748B':'#4B7458'}" opacity="0.38"/>
        <!-- Hồ Uyên Ương / Hồ Sen cung đình trung tâm -->
        <ellipse cx="585" cy="390" rx="235" ry="118" fill="#E7D4A6" opacity="0.72"/>
        <ellipse cx="585" cy="390" rx="218" ry="104" fill="url(#smWater_${seasonKey})" stroke="#E0F2FE" stroke-width="3"/>
        ${seasonKey === 'autumn' ? '<circle cx="1015" cy="120" r="44" fill="#FEF08A" opacity="0.88"/><circle cx="1015" cy="120" r="62" fill="#FACC15" opacity="0.22"/>' : ''}
        <!-- Thuyền rồng nhấp nhô trên hồ -->
        <g transform="translate(590,415)"><g class="tour-boat-bob">
          <path d="M-34,4 Q0,18 34,4 L24,15 L-24,15 Z" fill="#991B1B" stroke="#FACC15" stroke-width="1.6"/>
          <rect x="-16" y="-8" width="32" height="12" rx="2" fill="#D97706" stroke="#FEF08A" stroke-width="1.2"/>
          <polygon points="-22,-8 0,-22 22,-8" fill="#B91C1C" stroke="#FEF08A" stroke-width="1.2"/>
        </g></g>
        <!-- Con đường Ngự Lộ lát đá nối 4 trạm nghi lễ -->
        <path d="${pathD}" fill="none" stroke="#8C6B42" stroke-width="18" stroke-linecap="round"/>
        <path id="season-road-path" d="${pathD}" fill="none" stroke="#F6E9CE" stroke-width="11" stroke-linecap="round"/>
        <path d="${pathD}" fill="none" stroke="#B45309" stroke-width="2" stroke-dasharray="10 10" opacity="0.75"/>
        <!-- Kiến trúc cung đình tại 4 trạm -->
        ${pavilion(wps[0].x, wps[0].y - 16, '#8B1E1E', '#FACC15')}
        ${pavilion(wps[2].x, wps[2].y - 18, seasonKey==='summer'?'#0F766E':'#B91C1C', '#FEF08A')}
        ${pavilion(wps[3].x, wps[3].y - 18, '#B45309', '#FEF9C3')}
        <!-- Cây cối 4 mùa rải khắp vườn ngự -->
        ${decorTree(115, 240, 1.2)}${decorTree(265, 220, 1.1)}${decorTree(375, 195, 1.15)}
        ${decorTree(655, 185, 1.15)}${decorTree(920, 175, 1.2)}${decorTree(1095, 260, 1.15)}
        ${decorTree(120, 410, 1.1)}${decorTree(315, 560, 1.15)}${decorTree(755, 555, 1.15)}${decorTree(1105, 545, 1.1)}
        <!-- Mây trôi -->
        <g class="emp-cloud" opacity="0.62"><ellipse cx="240" cy="78" rx="46" ry="13" fill="#FFFDF8"/><ellipse cx="940" cy="72" rx="52" ry="14" fill="#FFFDF8"/></g>
        ${particlesSvg}
        <!-- Hoành phi Cung Đình phía trên -->
        <rect x="335" y="16" width="530" height="38" rx="19" fill="#7F1D1D" stroke="#FACC15" stroke-width="2.4"/>
        <text x="600" y="40" text-anchor="middle" font-family="Georgia,serif" font-size="14.5" font-weight="800" fill="#FEF08A">${title}</text>
      </svg>`;
    }

    function buildEnvoyStageSvg(envoyName) {
      return `<svg viewBox="0 0 600 118" class="w-full rounded-xl border-2 border-[#C9A24B]" style="display:block;background:linear-gradient(180deg,#5C1010 0%,#3A0909 62%,#D6C3A0 63%,#EFE3CE 100%);">
        <rect x="190" y="10" width="220" height="28" rx="14" fill="#7F1D1D" stroke="#FACC15" stroke-width="1.8"/>
        <text x="300" y="28" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="800" fill="#FEF08A">🐫 ĐẠI ĐIỆN TIẾP SỨ TRIỀU CỐNG</text>
        <path d="M0,90 L600,90" stroke="#991B1B" stroke-width="18" opacity="0.88"/>
        <path d="M0,81 L600,81 M0,99 L600,99" stroke="#FACC15" stroke-width="1.8"/>
        <g class="envoy-march-anim">
          <text x="115" y="92" font-size="24">🐫</text>
          <text x="165" y="92" font-size="22">🎁</text>
          <text x="210" y="92" font-size="24">🐎</text>
          <text x="260" y="92" font-size="20">🚩</text>
        </g>
        <text x="485" y="94" text-anchor="middle" font-size="10.5" font-weight="800" fill="#FEF08A">${escapeCloudHtml(envoyName || 'Sứ Đoàn Tiến Cống')}</text>
      </svg>`;
    }

    function buildMedicalStageSvg(hasIll, hasPreg) {
      return `<svg viewBox="0 0 600 112" class="w-full rounded-xl border-2 border-[#C9A24B]" style="display:block;background:linear-gradient(180deg,#1F3A34 0%,#122521 100%);">
        <rect x="10" y="10" width="580" height="92" rx="8" fill="none" stroke="#C9A24B" stroke-width="1.4" opacity="0.55"/>
        <!-- Ấm sắc thuốc & khói thảo dược bay lên -->
        <g transform="translate(96,68)">
          <path class="bh-smoke" d="M-6,-22 Q-14,-38 0,-52 M6,-22 Q14,-38 0,-52" fill="none" stroke="#CCFBF1" stroke-width="2.6" opacity="0.72"/>
          <ellipse cx="0" cy="14" rx="28" ry="8" fill="#F97316" opacity="0.6"/>
          <path class="bh-flame" d="M-14,14 Q-6,2 0,10 Q6,0 14,14 Z" fill="#FACC15"/>
          <ellipse cx="0" cy="0" rx="22" ry="15" fill="#92400E" stroke="#F5D67F" stroke-width="2"/>
          <rect x="-12" y="-16" width="24" height="5" rx="2" fill="#B45309" stroke="#FEF08A" stroke-width="1.2"/>
        </g>
        <!-- Đường nhịp mạch tượng động -->
        <path class="med-pulse-line" d="M185,62 L245,62 L262,36 L278,82 L294,46 L310,62 L415,62" fill="none" stroke="${hasIll ? '#F87171' : '#34D399'}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="300" y="28" text-anchor="middle" font-family="Georgia,serif" font-size="12.5" font-weight="800" fill="#FEF08A">🩺 THÁI Y VIỆN — CHẨN MẠCH &amp; SẮC THUỐC</text>
        <text x="498" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="${hasIll ? '#FCA5A5' : '#86EFAC'}">${hasIll ? '⚠️ Có phi tần đang bệnh' : '✨ Lục cung khang kiện'}</text>
        <text x="498" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#FDE68A">${hasPreg ? '🤰 Cần thuốc An Thai' : '🍵 Sẵn sàng bồi bổ'}</text>
      </svg>`;
    }


    function bindGenericPanZoom(opts) {
      const { vpId, cvId, lblId, zinId, zoutId, zrstId, contentW, contentH, getState, setState, getCtrl, setCtrl } = opts;
      if (getCtrl()) { try { getCtrl().abort(); } catch (e) {} }
      const ctrl = new AbortController();
      setCtrl(ctrl);
      const sig = ctrl.signal;
      const vp = document.getElementById(vpId);
      if (!vp) return { apply: () => {}, center: () => {} };

      const interactiveSel = 'button, a, input, [data-bh-pick], [data-pg-pick], [data-pve-node], [data-tour-spot], [data-pr-pick], [data-pr-empty], [data-pr-landmark], [data-com-node], [data-envoy-node]';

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
        const sc = Math.max(0.26, Math.min(0.95, Math.min((vpW - 14) / contentW, (vpH - 14) / contentH)));
        const nx = Math.round((vpW - contentW * sc) / 2);
        const ny = Math.max(8, Math.round((vpH - contentH * sc) / 2));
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
    // A. BẢN ĐỒ CHÂU PHỦ & DẸP LOẠN (PVE) — SVG ĐỊA HÌNH NÚI SÔNG ĐỒI CỎ CHI TIẾT
    // -------------------------------------------------------------------------
    function ensurePveProvinces() {
      if (!state) return [];
      const vn = isVN();
      if (!Array.isArray(state.pveProvinces) || state.pveProvinces.length < 7) {
        state.pveProvinces = [
          { id: 'prov_cap',  name: vn ? 'Kinh Thành Trung Ương' : 'Kinh Đô Tử Cấm Thành', x: 630, y: 360, isCapital: true,  rebel: false, rebelName: '', power: 0, rewardSilver: 0, terrain: 'Hoàng Thành' },
          { id: 'prov_n',    name: vn ? 'Ải Bắc Quan Ngoại'     : 'Bắc Cương Nhạn Môn Quan', x: 620, y: 125, isCapital: false, rebel: false, rebelName: '', power: 68, rewardSilver: 145, terrain: 'Núi tuyết & Ải đá' },
          { id: 'prov_nw',   name: vn ? 'Tây Bắc Sơn Cước'      : 'Tây Vực Ngọc Môn Quan',   x: 245, y: 185, isCapital: false, rebel: true,  rebelName: 'Giặc Thảo Khấu Biên Ải', power: 64, rewardSilver: 135, terrain: 'Hoang mạc & Núi cao' },
          { id: 'prov_sw',   name: vn ? 'Tây Nguyên Đại Ngàn'   : 'Ba Thục Hiểm Trở',        x: 255, y: 545, isCapital: false, rebel: false, rebelName: '', power: 66, rewardSilver: 130, terrain: 'Rừng rậm & Đồi núi' },
          { id: 'prov_ne',   name: vn ? 'Đông Bắc Hải Ải'       : 'Liêu Đông Thiết Thành',   x: 1005, y: 190, isCapital: false, rebel: false, rebelName: '', power: 72, rewardSilver: 155, terrain: 'Đồi thông & Biển Bắc' },
          { id: 'prov_se',   name: vn ? 'Hải Phòng Cửa Biển'    : 'Giang Nam Thủy Trấn',     x: 1010, y: 525, isCapital: false, rebel: false, rebelName: '', power: 62, rewardSilver: 140, terrain: 'Sông lớn & Đồng bằng' },
          { id: 'prov_s',    name: vn ? 'Nam Bộ Phú Quý'        : 'Lĩnh Nam Biên Thùy',      x: 640, y: 635, isCapital: false, rebel: false, rebelName: '', power: 65, rewardSilver: 135, terrain: 'Đồng cỏ & Sông ngòi' }
        ];
      }
      return state.pveProvinces;
    }

    function buildPveTerrainSvg() {
      const mtn = (x, y, s, cL, cR, snow = false) => `<g transform="translate(${x},${y}) scale(${s})">
        <ellipse cx="6" cy="24" rx="56" ry="14" fill="#1E3A2F" opacity="0.22"/>
        <polygon points="0,-64 -58,24 58,24" fill="${cL}" stroke="#2F4F3E" stroke-width="1.4"/>
        <polygon points="0,-64 4,24 58,24" fill="${cR}"/>
        <polygon points="0,-64 -18,-10 -58,24 4,24" fill="#FFFFFF" opacity="0.1"/>
        ${snow ? '<polygon points="0,-64 -20,-34 -9,-26 0,-36 10,-25 21,-34" fill="#F8FAFC"/><polygon points="0,-64 10,-25 21,-34" fill="#CBD5E1" opacity="0.7"/>' : ''}
      </g>`;
      const pine = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
        <ellipse cx="2" cy="10" rx="10" ry="3.5" fill="#14532D" opacity="0.24"/>
        <rect x="-2" y="2" width="4" height="8" fill="#6B4423"/>
        <polygon points="0,-20 -11,-4 11,-4" fill="#15803D"/>
        <polygon points="0,-12 -14,3 14,3" fill="#166534"/>
        <polygon points="0,-20 0,-4 11,-4" fill="#4ADE80" opacity="0.4"/>
      </g>`;
      const blossom = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
        <rect x="-2" y="1" width="4" height="9" fill="#6B3E26"/>
        <circle cx="-6" cy="-5" r="8" fill="#F472B6"/>
        <circle cx="6" cy="-4" r="8" fill="#FB7185"/>
        <circle cx="0" cy="-11" r="9" fill="#FBCFE8"/>
      </g>`;
      const maple = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
        <rect x="-2" y="1" width="4" height="9" fill="#5C3A21"/>
        <circle cx="-6" cy="-5" r="8" fill="#DC2626"/>
        <circle cx="6" cy="-4" r="8" fill="#EA580C"/>
        <circle cx="0" cy="-11" r="9" fill="#F59E0B"/>
      </g>`;
      const village = (x, y, roof = '#8B1E1E') => `<g transform="translate(${x},${y})">
        <rect x="-24" y="0" width="22" height="14" fill="#FFF8EB" stroke="#78350F" stroke-width="1.1"/>
        <polygon points="-28,1 -13,-10 2,1" fill="${roof}" stroke="#FEF08A" stroke-width="1"/>
        <rect x="4" y="5" width="20" height="13" fill="#FEF3C7" stroke="#78350F" stroke-width="1.1"/>
        <polygon points="0,6 14,-4 28,6" fill="#B45309" stroke="#FEF08A" stroke-width="1"/>
      </g>`;
      const ship = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
        <path d="M-20,4 Q0,13 20,4 L14,11 L-14,11 Z" fill="#7C2D12"/>
        <line x1="0" y1="-26" x2="0" y2="5" stroke="#451A03" stroke-width="1.8"/>
        <path d="M1,-24 Q17,-12 14,3 L1,3 Z" fill="#FFFDF5" stroke="#C9A24B" stroke-width="1.1"/>
        <path d="M-1,-18 Q-12,-10 -10,3 L-1,3 Z" fill="#FEF3C7" stroke="#C9A24B" stroke-width="1"/>
      </g>`;
      const cloud = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})" opacity="0.52">
        <ellipse cx="0" cy="0" rx="36" ry="12" fill="#FFFFFF"/>
        <ellipse cx="-18" cy="-5" rx="20" ry="9" fill="#FFFFFF"/>
        <ellipse cx="18" cy="-4" rx="22" ry="9" fill="#FFFFFF"/>
      </g>`;

      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1260 760" width="1260" height="760" style="position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;">
        <defs>
          <linearGradient id="pveMeadow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#D9ECB2"/>
            <stop offset="45%" stop-color="#AED981"/>
            <stop offset="100%" stop-color="#87BC62"/>
          </linearGradient>
          <radialGradient id="pveDesert" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FDE68A" stop-opacity="0.92"/>
            <stop offset="70%" stop-color="#F59E0B" stop-opacity="0.38"/>
            <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="pveRiver" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#38BDF8"/>
            <stop offset="50%" stop-color="#0EA5E9"/>
            <stop offset="100%" stop-color="#0369A1"/>
          </linearGradient>
          <linearGradient id="pveSea" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#7DD3FC" stop-opacity="0.72"/>
            <stop offset="35%" stop-color="#0EA5E9" stop-opacity="0.92"/>
            <stop offset="100%" stop-color="#075985" stop-opacity="0.98"/>
          </linearGradient>
        </defs>

        <!-- Nền lãnh thổ đa vùng sinh thái rực rỡ -->
        <rect width="1260" height="760" fill="url(#pveMeadow)"/>
        <!-- Vùng sa mạc & cồn cát vàng Tây Bắc -->
        <ellipse cx="220" cy="185" rx="235" ry="135" fill="url(#pveDesert)"/>
        <!-- Đồi cỏ xanh ngọc & đồng bằng màu mỡ -->
        <ellipse cx="620" cy="340" rx="280" ry="155" fill="#C4E396" opacity="0.72"/>
        <ellipse cx="640" cy="610" rx="310" ry="135" fill="#B5DF7D" opacity="0.72"/>
        <ellipse cx="265" cy="560" rx="235" ry="140" fill="#7AB358" opacity="0.62"/>
        <!-- Cánh đồng lúa vàng phương Nam -->
        <g transform="translate(520,560)" opacity="0.72">
          <rect x="0" y="0" width="110" height="58" rx="10" fill="#FDE047" stroke="#CA8A04" stroke-width="1.5"/>
          <rect x="122" y="14" width="115" height="54" rx="10" fill="#BEF264" stroke="#65A30D" stroke-width="1.5"/>
        </g>

        <!-- Biển Đông xanh biếc với bờ cát vàng, sóng trắng & thuyền chiến -->
        <path d="M1110,0 C1055,145 1130,285 1085,425 C1045,555 1105,665 1055,760 L1260,760 L1260,0 Z" fill="#FDE68A" opacity="0.75"/>
        <path d="M1126,0 C1072,145 1146,285 1100,425 C1060,555 1120,665 1072,760 L1260,760 L1260,0 Z" fill="url(#pveSea)"/>
        <path d="M1142,120 Q1172,110 1202,120 M1128,285 Q1162,274 1196,285 M1115,470 Q1148,460 1182,470 M1110,640 Q1144,630 1178,640" fill="none" stroke="#E0F2FE" stroke-width="2.4" opacity="0.72"/>
        ${ship(1182, 195, 1.05)}${ship(1164, 545, 1.15)}

        <!-- Đại Giang uốn lượn bờ cát vàng + Nhánh sông Bắc + Hồ sen -->
        <path d="M-20,315 C150,275 265,400 435,368 C585,336 720,448 895,418 C1015,396 1068,462 1138,472" fill="none" stroke="#ECD7A3" stroke-width="54" stroke-linecap="round"/>
        <path d="M-20,315 C150,275 265,400 435,368 C585,336 720,448 895,418 C1015,396 1068,462 1138,472" fill="none" stroke="#7DD3FC" stroke-width="38" stroke-linecap="round"/>
        <path d="M-20,315 C150,275 265,400 435,368 C585,336 720,448 895,418 C1015,396 1068,462 1138,472" fill="none" stroke="url(#pveRiver)" stroke-width="28" stroke-linecap="round"/>
        <path d="M12,313 C155,274 268,396 435,365 C585,333 720,445 895,415" fill="none" stroke="#E0F2FE" stroke-width="3" stroke-dasharray="14 16" opacity="0.85"/>
        <!-- Nhánh sông Bắc -->
        <path d="M475,-10 C492,95 448,182 508,276 C528,308 522,336 508,358" fill="none" stroke="#ECD7A3" stroke-width="28" stroke-linecap="round"/>
        <path d="M475,-10 C492,95 448,182 508,276 C528,308 522,336 508,358" fill="none" stroke="url(#pveRiver)" stroke-width="16" stroke-linecap="round"/>
        ${ship(332, 366, 0.72)}${ship(748, 412, 0.76)}

        <!-- Đường quan lộ lát đá nối Kinh Đô với 6 Châu Phủ -->
        <g fill="none" stroke-linecap="round">
          <path d="M630,360 L620,125 M630,360 L245,185 M630,360 L255,545 M630,360 L1005,190 M630,360 L1010,525 M630,360 L640,635" stroke="#8C6B42" stroke-width="12"/>
          <path d="M630,360 L620,125 M630,360 L245,185 M630,360 L255,545 M630,360 L1005,190 M630,360 L1010,525 M630,360 L640,635" stroke="#F3E5C3" stroke-width="6.5"/>
          <path d="M630,360 L620,125 M630,360 L245,185 M630,360 L255,545 M630,360 L1005,190 M630,360 L1010,525 M630,360 L640,635" stroke="#B45309" stroke-width="1.6" stroke-dasharray="10 10" opacity="0.6"/>
        </g>

        <!-- 2 Cầu đá lan can son vàng bắc qua Đại Giang -->
        <g transform="translate(462,360) rotate(-10)">
          <rect x="-22" y="-21" width="44" height="42" rx="5" fill="#E8DAC0" stroke="#78350F" stroke-width="2.2"/>
          <rect x="-22" y="-22" width="44" height="6" fill="#991B1B" stroke="#FACC15" stroke-width="1"/>
          <rect x="-22" y="16" width="44" height="6" fill="#991B1B" stroke="#FACC15" stroke-width="1"/>
        </g>
        <g transform="translate(835,422) rotate(-8)">
          <rect x="-22" y="-21" width="44" height="42" rx="5" fill="#E8DAC0" stroke="#78350F" stroke-width="2.2"/>
          <rect x="-22" y="-22" width="44" height="6" fill="#991B1B" stroke="#FACC15" stroke-width="1"/>
          <rect x="-22" y="16" width="44" height="6" fill="#991B1B" stroke="#FACC15" stroke-width="1"/>
        </g>

        <!-- KINH THÀNH TRUNG ƯƠNG (Tử Cấm Thành nguy nga ở tâm 630, 360) -->
        <g transform="translate(630,360)">
          <rect x="-86" y="-66" width="172" height="132" rx="12" fill="#38BDF8" opacity="0.45" stroke="#0284C7" stroke-width="2"/>
          <rect x="-74" y="-54" width="148" height="108" rx="8" fill="#F5E6C8" stroke="#991B1B" stroke-width="5"/>
          <rect x="-74" y="-54" width="148" height="108" rx="8" fill="none" stroke="#FACC15" stroke-width="1.5"/>
          <!-- 4 Chòi canh góc tường thành -->
          <rect x="-80" y="-60" width="16" height="16" fill="#991B1B" stroke="#FACC15" stroke-width="1.4"/>
          <rect x="64" y="-60" width="16" height="16" fill="#991B1B" stroke="#FACC15" stroke-width="1.4"/>
          <rect x="-80" y="44" width="16" height="16" fill="#991B1B" stroke="#FACC15" stroke-width="1.4"/>
          <rect x="64" y="44" width="16" height="16" fill="#991B1B" stroke="#FACC15" stroke-width="1.4"/>
          <!-- Điện Thái Hòa mái vàng 2 tầng -->
          <rect x="-34" y="-24" width="68" height="40" fill="#B91C1C" stroke="#FEF08A" stroke-width="1.6"/>
          <polygon points="-46,-20 0,-46 46,-20" fill="#EAB308" stroke="#92400E" stroke-width="1.8"/>
          <polygon points="-32,-34 0,-54 32,-34" fill="#FACC15" stroke="#92400E" stroke-width="1.6"/>
        </g>

        <!-- Làng dân cư & Thành quách phụ xung quanh 6 Châu Phủ -->
        ${village(552, 412, '#991B1B')}${village(712, 315, '#B45309')}
        ${village(172, 232, '#B45309')}${village(318, 578, '#0F766E')}
        ${village(932, 238, '#1E40AF')}${village(942, 565, '#9F1239')}
        ${village(565, 658, '#8B1E1E')}

        <!-- Dãy núi non trùng điệp đa sắc (Tuyết sơn Bắc + Núi xanh Nam) -->
        ${mtn(115, 118, 1.38, '#6B8E78', '#3F5D4B', true)}
        ${mtn(195, 98, 1.18, '#7A9B82', '#496853', true)}
        ${mtn(382, 82, 1.15, '#648374', '#3D564A', true)}
        ${mtn(530, 74, 1.28, '#5E7D70', '#385147', true)}
        ${mtn(718, 80, 1.32, '#6A8B7A', '#405B4E', true)}
        ${mtn(905, 102, 1.25, '#5B7C68', '#365041', true)}
        ${mtn(102, 495, 1.28, '#55824F', '#32542F', false)}
        ${mtn(175, 622, 1.15, '#65965C', '#3C6436', false)}
        ${mtn(430, 665, 1.05, '#5E8E57', '#385F34', false)}
        ${mtn(845, 662, 1.1, '#588652', '#345831', false)}

        <!-- Rừng thông, hoa đào hồng & cây phong đỏ rải khắp bản đồ -->
        ${pine(340, 245, 1.05)}${pine(368, 260, 0.92)}${pine(325, 272, 0.88)}
        ${pine(782, 225, 1.08)}${pine(812, 240, 0.94)}${pine(760, 254, 0.88)}
        ${pine(378, 482, 1.05)}${pine(406, 498, 0.92)}${pine(356, 508, 0.88)}
        ${pine(888, 565, 1.02)}${pine(916, 582, 0.9)}${pine(138, 385, 1.0)}
        ${blossom(520, 295, 1.05)}${blossom(748, 368, 1.05)}${blossom(698, 515, 1.05)}${blossom(1042, 420, 1.0)}
        ${maple(265, 438, 1.08)}${maple(855, 295, 1.08)}${maple(492, 545, 1.05)}
        ${cloud(300, 52, 0.95)}${cloud(820, 56, 1.05)}${cloud(1115, 76, 0.85)}

        <!-- La bàn Hoàng Gia sắc nét góc trên trái -->
        <g transform="translate(74,72)">
          <circle cx="0" cy="0" r="38" fill="#FFFDF6" fill-opacity="0.94" stroke="#8B1E1E" stroke-width="2.5"/>
          <circle cx="0" cy="0" r="31" fill="none" stroke="#C9A24B" stroke-width="1.4" stroke-dasharray="3 3"/>
          <polygon points="0,-26 -6,-4 0,-9 6,-4" fill="#B91C1C"/>
          <polygon points="0,26 -6,4 0,9 6,4" fill="#78350F"/>
          <polygon points="-24,0 -4,-5 -8,0 -4,5" fill="#C9A24B"/>
          <polygon points="24,0 4,-5 8,0 4,5" fill="#C9A24B"/>
          <circle cx="0" cy="0" r="4" fill="#FACC15" stroke="#8B1E1E" stroke-width="1.2"/>
          <text x="0" y="-28" text-anchor="middle" font-size="9" font-weight="800" fill="#8B1E1E">BẮC</text>
          <text x="0" y="36" text-anchor="middle" font-size="8" font-weight="700" fill="#5C4634">NAM</text>
        </g>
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
          { name: 'Bộ Binh',   icon: '🛡️', color: '#B91C1C', count: Math.max(200, tr.infantry || 1200),   offX: 0,   offY: -30, isRanged: false },
          { name: 'Kỵ Binh',   icon: '🐎', color: '#D97706', count: Math.max(150, tr.cavalry || 700),     offX: -36, offY: -10, isRanged: false },
          { name: 'Thương Binh',icon: '🔱', color: '#1D4ED8', count: Math.max(150, tr.spearmen || 850),   offX: 36,  offY: -10, isRanged: false },
          { name: 'Cung Thủ',  icon: '🏹', color: '#15803D', count: Math.max(150, tr.archers || 750),     offX: -28, offY: 32,  isRanged: true  },
          { name: 'Cấm Quân',  icon: '👑', color: '#7C3AED', count: Math.max(100, tr.royalGuard || 350),  offX: 28,  offY: 32,  isRanged: false }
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

          // Đường hành quân vàng động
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

          // Thanh máu trại địch khi giao chiến
          if (battleP > 0) {
            const hpPct = Math.max(0.05, 1 - battleP * 0.95);
            ctx.save();
            ctx.fillStyle = 'rgba(24, 12, 12, 0.85)';
            ctx.fillRect(targetX - 48, targetY - 58, 96, 12);
            ctx.fillStyle = '#EF4444';
            ctx.fillRect(targetX - 46, targetY - 56, 92 * hpPct, 8);
            ctx.strokeStyle = '#FEF08A';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(targetX - 48, targetY - 58, 96, 12);
            ctx.restore();

            if (statusEl) statusEl.textContent = `⚔️ 5 Đạo Quân đang giao chiến ác liệt tại ${prov.name} (${Math.round(battleP * 100)}%)!`;
          }

          // Vẽ 5 đạo quân chuẩn KvK
          const ease = marchP < 0.5 ? 2 * marchP * marchP : 1 - Math.pow(-2 * marchP + 2, 2) / 2;
          armies.forEach((a, idx) => {
            const spread = 0.65 + ease * 0.65;
            let ax = startX + (targetX - startX) * ease + a.offX * spread;
            let ay = startY + (targetY - startY) * ease + a.offY * spread;
            if (battleP > 0) {
              const ang = (idx / 5) * Math.PI * 2 + battleP * 0.5;
              const rad = a.isRanged ? 68 : 42;
              const jitter = Math.sin(elapsed * 0.025 + idx) * (a.isRanged ? 2 : 5);
              ax = targetX + Math.cos(ang) * (rad + jitter);
              ay = targetY + Math.sin(ang) * (rad + jitter);

              // Mũi tên từ Cung Thủ / tia chém cận chiến
              if (a.isRanged && Math.sin(elapsed * 0.03 + idx) > 0.2) {
                const arrowP = (elapsed * 0.004 + idx * 0.3) % 1;
                const arX = ax + (targetX - ax) * arrowP;
                const arY = ay + (targetY - ay) * arrowP - Math.sin(arrowP * Math.PI) * 24;
                ctx.save();
                ctx.strokeStyle = '#FEF08A';
                ctx.lineWidth = 2.5;
                ctx.beginPath();
                ctx.moveTo(arX - (targetX - ax) * 0.08, arY - (targetY - ay) * 0.08);
                ctx.lineTo(arX, arY);
                ctx.stroke();
                ctx.restore();
              } else if (!a.isRanged && Math.random() < 0.25) {
                sparks.push({ x: targetX + (Math.random() - 0.5) * 44, y: targetY + (Math.random() - 0.5) * 34, life: 1, dmg: randInt(120, 380) });
              }
            }

            // Vòng tròn quân KvK
            ctx.save();
            ctx.beginPath();
            ctx.arc(ax, ay, 20, 0, Math.PI * 2);
            ctx.fillStyle = a.color;
            ctx.fill();
            ctx.lineWidth = 3;
            ctx.strokeStyle = '#FEF08A';
            ctx.stroke();

            // Icon binh chủng
            ctx.font = '16px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(a.icon, ax, ay);

            // Thanh máu đạo quân
            const unitHp = Math.max(0.55, 1 - battleP * (0.14 + idx * 0.04));
            ctx.fillStyle = 'rgba(0,0,0,0.75)';
            ctx.fillRect(ax - 22, ay - 30, 44, 6);
            ctx.fillStyle = '#22C55E';
            ctx.fillRect(ax - 21, ay - 29, 42 * unitHp, 4);

            // Nhãn tên + số quân
            ctx.fillStyle = 'rgba(28, 12, 10, 0.86)';
            ctx.fillRect(ax - 34, ay + 21, 68, 15);
            ctx.strokeStyle = '#D4A93F';
            ctx.lineWidth = 1;
            ctx.strokeRect(ax - 34, ay + 21, 68, 15);
            ctx.fillStyle = '#FFEBA8';
            ctx.font = 'bold 9.5px sans-serif';
            ctx.fillText(`${a.name} (${a.count})`, ax, ay + 29);
            ctx.restore();
          });

          // Vẽ hiệu ứng tia lửa & sát thương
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
              ? `🏆 5 đạo quân đại thắng tại ${prov.name}, thu +${prov.rewardSilver || 135} Ngân khố & +7 Uy vọng!`
              : `⚔️ 5 đạo quân gây tổn thất lớn cho địch tại ${prov.name} (chiến lực địch còn ${prov.power}), có thể tiếp tục tiến công!`;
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
                ${p.isCapital ? '👑 Kinh Đô An Định' : (p.rebel ? `⚠️ ${escapeCloudHtml(p.rebelName || 'Phản loạn')} (${p.power})` : '✅ Thái Bình')}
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
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FFF7DF] text-[#8B1E1E] border border-[#C9A24B]">⚔️ Bình định: ${daily.battleCount}/5</span>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${rebelCnt ? 'bg-red-100 text-red-800 border border-red-300' : 'bg-emerald-100 text-emerald-800 border border-emerald-300'}">
                  ${rebelCnt ? `🔥 ${rebelCnt} châu phủ có biến` : '✅ Thái bình'}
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

            <div class="rounded-xl border-2 border-[#C9A24B] bg-[#FFF9EC] p-2.5 shrink-0 space-y-1.5 text-xs">
              <div id="pve-march-status" class="${lastBattleNote ? '' : 'hidden'} rounded-lg bg-white border border-[#D5BF94] px-2.5 py-1 text-[11px] font-bold text-[#8B1E1E]">${escapeCloudHtml(lastBattleNote)}</div>
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div class="font-royal font-bold text-sm text-[#8B1E1E]">${curP.isCapital ? '🏯' : (curP.rebel ? '🔥' : '🏰')} ${escapeCloudHtml(curP.name)} <span class="text-[10.5px] font-normal text-[#765840]">(${escapeCloudHtml(curP.terrain)})</span></div>
                  <div class="text-[11px] text-[#5C4634]">
                    ${curP.isCapital ? 'Kinh Đô — nơi xuất phát 5 đạo quân (Bộ, Kỵ, Thương, Cung, Cấm Quân) đi bình định biên cương.' : (curP.rebel ? `Địch thủ: <strong class="text-red-700">${escapeCloudHtml(curP.rebelName)}</strong> (Chiến lực ${curP.power}) • Thưởng: <strong>+${curP.rewardSilver} Ngân khố</strong>` : 'Châu phủ thái bình, thu thuế ổn định.')}
                  </div>
                </div>
                ${curP.rebel ? `
                  <button id="pve-btn-attack" type="button" class="btn-primary px-3.5 py-2 rounded-xl text-xs shrink-0" ${battleLeft <= 0 || isMarching ? 'disabled style="opacity:0.55"' : ''}>
                    ${battleLeft <= 0 ? '✓ Hết 5 lượt hôm nay' : '⚔️ Xuất 5 Đạo Quân Dẹp Loạn'}
                  </button>
                ` : ''}
              </div>
              ${curP.rebel && cmds.length ? `
                <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-0.5">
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
          lastBattleNote = `🔍 Tuần tra (${d.patrolCount}/10): Phát hiện ${t.rebelName} quấy nhiễu tại ${t.name}!`;
          addLog(`🔥 Tuần tra biên ải: Phát hiện ${t.rebelName} tại ${t.name}!`);
          saveGame(); renderPve(true);
          showToast(`🔥 Phát hiện ${t.rebelName} tại ${t.name}!`, true);
        });
      }

      renderPve(false);
    }

    // -------------------------------------------------------------------------
    // B. TỪ NINH PHẬT ĐƯỜNG — MINH HỌA SVG TƯỢNG PHẬT, LƯ HƯƠNG, NẾN, HOA SEN + THU PHÓNG
    // -------------------------------------------------------------------------
    function buildBuddhaHallSvg() {
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 680" width="1080" height="680" style="position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;">
        <defs>
          <radialGradient id="bhGlow" cx="50%" cy="32%" r="48%">
            <stop offset="0%" stop-color="#FEF08A" stop-opacity="0.58"/>
            <stop offset="45%" stop-color="#D97706" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#2A0B08" stop-opacity="0.95"/>
          </radialGradient>
          <linearGradient id="bhGold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FEF9C3"/>
            <stop offset="45%" stop-color="#FACC15"/>
            <stop offset="100%" stop-color="#A16207"/>
          </linearGradient>
          <linearGradient id="bhFloor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#5C2018"/>
            <stop offset="100%" stop-color="#2D0F0B"/>
          </linearGradient>
        </defs>

        <rect width="1080" height="680" fill="#320E0A"/>
        <rect width="1080" height="470" fill="url(#bhGlow)"/>
        <polygon points="0,470 1080,470 1080,680 0,680" fill="url(#bhFloor)"/>
        <line x1="0" y1="470" x2="1080" y2="470" stroke="#D4A93F" stroke-width="3"/>

        <rect x="44" y="0" width="46" height="680" fill="#7F1D1D" stroke="#D4A93F" stroke-width="2.5"/>
        <rect x="990" y="0" width="46" height="680" fill="#7F1D1D" stroke="#D4A93F" stroke-width="2.5"/>
        <rect x="370" y="18" width="340" height="54" rx="8" fill="#5C0E0E" stroke="#FACC15" stroke-width="3"/>
        <text x="540" y="54" text-anchor="middle" font-family="Georgia, serif" font-size="25" font-weight="800" fill="#FEF08A" letter-spacing="6">TỪ NINH PHẬT ĐƯỜNG</text>

        <path d="M90,0 L270,0 Q230,130 160,210 Q115,260 90,340 Z" fill="#B45309" opacity="0.72" stroke="#FACC15" stroke-width="2"/>
        <path d="M990,0 L810,0 Q850,130 920,210 Q965,260 990,340 Z" fill="#B45309" opacity="0.72" stroke="#FACC15" stroke-width="2"/>

        <circle cx="540" cy="215" r="126" fill="#FEF08A" opacity="0.14"/>
        <circle class="bh-halo-spin" cx="540" cy="215" r="98" fill="none" stroke="#FEF08A" stroke-width="2.5" stroke-dasharray="8 6" opacity="0.82"/>
        <circle cx="540" cy="170" r="44" fill="#FEF08A" opacity="0.28" stroke="#FDE047" stroke-width="1.8"/>

        <g transform="translate(540, 235)">
          <circle cx="0" cy="-98" r="10" fill="url(#bhGold)" stroke="#854D0E" stroke-width="1.2"/>
          <circle cx="0" cy="-72" r="24" fill="url(#bhGold)" stroke="#854D0E" stroke-width="1.5"/>
          <ellipse cx="-26" cy="-68" rx="4.5" ry="11" fill="url(#bhGold)" stroke="#854D0E" stroke-width="1"/>
          <ellipse cx="26" cy="-68" rx="4.5" ry="11" fill="url(#bhGold)" stroke="#854D0E" stroke-width="1"/>
          <circle cx="0" cy="-76" r="2.2" fill="#DC2626"/>
          <path d="M-11,-70 Q-7,-67 -3,-70 M3,-70 Q7,-67 11,-70" fill="none" stroke="#78350F" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M-6,-58 Q0,-54 6,-58" fill="none" stroke="#78350F" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M-46,35 C-48,-12 -32,-44 0,-46 C32,-44 48,-12 46,35 Z" fill="url(#bhGold)" stroke="#854D0E" stroke-width="1.8"/>
          <path d="M-36,-32 Q0,-6 38,-22 M-42,10 Q0,28 42,10" fill="none" stroke="#92400E" stroke-width="1.8" opacity="0.7"/>
          <ellipse cx="0" cy="18" rx="22" ry="10" fill="#FEF08A" stroke="#854D0E" stroke-width="1.4"/>
          <path d="M-78,42 Q-52,18 -26,42 Q0,16 26,42 Q52,18 78,42 L68,66 L-68,66 Z" fill="#F472B6" stroke="#FEF08A" stroke-width="1.6"/>
          <path d="M-60,48 Q-30,26 0,48 Q30,26 60,48 L52,68 L-52,68 Z" fill="#F9A8D4" stroke="#FEF08A" stroke-width="1.4"/>
          <rect x="-86" y="66" width="172" height="18" rx="5" fill="#92400E" stroke="#FACC15" stroke-width="2"/>
        </g>

        <rect x="240" y="320" width="600" height="148" rx="8" fill="#5B1912" stroke="#D4A93F" stroke-width="3"/>
        <rect x="260" y="336" width="560" height="116" rx="4" fill="none" stroke="#FACC15" stroke-width="1.4" opacity="0.72"/>

        <g transform="translate(540,362)">
          <path class="bh-smoke" d="M-12,-40 Q-22,-66 -6,-88 Q6,-110 -8,-132" fill="none" stroke="#F8FAFC" stroke-width="3.2" opacity="0.58"/>
          <path class="bh-smoke" style="animation-delay:1.1s" d="M10,-40 Q22,-68 6,-92 Q-4,-114 10,-136" fill="none" stroke="#FEF9C3" stroke-width="2.8" opacity="0.52"/>
          <path class="bh-smoke" style="animation-delay:2.1s" d="M0,-44 Q-10,-72 4,-98 Q12,-120 0,-142" fill="none" stroke="#FEF08A" stroke-width="2.4" opacity="0.46"/>
          <line x1="-8" y1="-16" x2="-10" y2="-40" stroke="#DC2626" stroke-width="2"/><circle cx="-10" cy="-41" r="2.2" fill="#F97316"/>
          <line x1="0" y1="-16" x2="0" y2="-44" stroke="#DC2626" stroke-width="2"/><circle cx="0" cy="-45" r="2.4" fill="#F97316"/>
          <line x1="8" y1="-16" x2="10" y2="-40" stroke="#DC2626" stroke-width="2"/><circle cx="10" cy="-41" r="2.2" fill="#F97316"/>
          <ellipse cx="0" cy="4" rx="42" ry="22" fill="#B45309" stroke="#FEF08A" stroke-width="2"/>
          <ellipse cx="0" cy="-12" rx="34" ry="8" fill="#78350F" stroke="#FACC15" stroke-width="1.5"/>
          <rect x="-24" y="24" width="48" height="10" rx="4" fill="#78350F" stroke="#FACC15" stroke-width="1.4"/>
        </g>

        <g transform="translate(360,350)">
          <rect x="-8" y="-32" width="16" height="54" rx="3" fill="#DC2626" stroke="#FEF08A" stroke-width="1.2"/>
          <path class="bh-flame" d="M0,-54 Q8,-40 0,-32 Q-8,-40 0,-54 Z" fill="#FDE047"/>
          <circle cx="0" cy="-42" r="14" fill="#FEF08A" opacity="0.28"/>
          <rect x="-18" y="22" width="36" height="10" rx="3" fill="#B45309" stroke="#FEF08A" stroke-width="1.2"/>
        </g>
        <g transform="translate(720,350)">
          <rect x="-8" y="-32" width="16" height="54" rx="3" fill="#DC2626" stroke="#FEF08A" stroke-width="1.2"/>
          <path class="bh-flame" d="M0,-54 Q8,-40 0,-32 Q-8,-40 0,-54 Z" fill="#FDE047"/>
          <circle cx="0" cy="-42" r="14" fill="#FEF08A" opacity="0.28"/>
          <rect x="-18" y="22" width="36" height="10" rx="3" fill="#B45309" stroke="#FEF08A" stroke-width="1.2"/>
        </g>
        <g transform="translate(285,360)">
          <ellipse cx="0" cy="8" rx="18" ry="24" fill="#0D9488" stroke="#CCFBF1" stroke-width="1.4"/>
          <line x1="-4" y1="-14" x2="-12" y2="-48" stroke="#15803D" stroke-width="2.5"/>
          <line x1="4" y1="-14" x2="10" y2="-52" stroke="#15803D" stroke-width="2.5"/>
          <circle cx="-12" cy="-52" r="9" fill="#F472B6" stroke="#FFF1F2" stroke-width="1"/>
          <circle cx="10" cy="-56" r="10" fill="#FB7185" stroke="#FFF1F2" stroke-width="1"/>
        </g>
        <g transform="translate(795,360)">
          <ellipse cx="0" cy="8" rx="18" ry="24" fill="#0D9488" stroke="#CCFBF1" stroke-width="1.4"/>
          <line x1="-4" y1="-14" x2="-10" y2="-52" stroke="#15803D" stroke-width="2.5"/>
          <line x1="4" y1="-14" x2="12" y2="-48" stroke="#15803D" stroke-width="2.5"/>
          <circle cx="-10" cy="-56" r="10" fill="#FB7185" stroke="#FFF1F2" stroke-width="1"/>
          <circle cx="12" cy="-52" r="9" fill="#F472B6" stroke="#FFF1F2" stroke-width="1"/>
        </g>

        <ellipse cx="300" cy="605" rx="74" ry="26" fill="#9E1B1B" stroke="#FACC15" stroke-width="3"/>
        <ellipse cx="540" cy="612" rx="84" ry="28" fill="#B45309" stroke="#FEF08A" stroke-width="3.5"/>
        <ellipse cx="780" cy="605" rx="74" ry="26" fill="#9E1B1B" stroke="#FACC15" stroke-width="3"/>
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
            <div class="px-2.5 py-0.5 rounded-full bg-[#3A0A0A]/90 text-[#FFEBA8] border border-[#FACC15] text-[10.5px] font-bold whitespace-nowrap shadow">
              ${isCenter ? '🙏 ' : ''}${escapeCloudHtml(ch.given || ch.name)} (${escapeCloudHtml(ch.rank)})
            </div>
          </button>
        ` : '';

        openModal(
          '🪷 Từ Ninh Phật Đường — Dâng Hương & Cầu Phúc',
          `
            <div class="flex flex-wrap items-center justify-between gap-1.5 shrink-0">
              <div class="flex items-center gap-1">
                <button id="bh-zoom-out" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-xs">−</button>
                <span id="bh-zoom-label" class="text-xs font-bold text-[#8B1E1E] min-w-[40px] text-center">76%</span>
                <button id="bh-zoom-in" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-xs">+</button>
                <button id="bh-zoom-reset" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-xs">Đặt lại</button>
              </div>
              <span class="px-3 py-1 rounded-full bg-[#FFF7DF] text-[#8B1E1E] border border-[#C9A24B] text-[11px] font-extrabold">
                ✨ Phúc Khí Hoàng Triều: ${state.buddhaBlessing}
              </span>
            </div>

            <div id="bh-viewport" class="tree-viewport manor-viewport">
              <div id="bh-canvas" class="buddha-hall-canvas">
                ${buildBuddhaHallSvg()}
                ${cushionSlot(leftChar, 300, 540, false)}
                ${cushionSlot(centerChar, 540, 545, true)}
                ${cushionSlot(rightChar, 780, 540, false)}
              </div>
            </div>

            <div class="rounded-xl border-2 border-[#C9A24B] bg-[#FFF9EC] p-2.5 shrink-0 space-y-2 text-xs">
              ${cur ? `
                <div class="flex items-center gap-2.5 p-2 rounded-xl bg-white/90 border border-[#D9C9A8]">
                  <div class="portrait-box ${cur.rank === 'Hoàng hậu' ? 'empress-box' : (cur.role === 'emperor' ? 'emperor-box' : (cur.role === 'dowager' ? 'dowager-box' : ''))} w-14 h-14 shrink-0">${generatePortraitSVG(cur)}</div>
                  <div class="min-w-0 flex-1 space-y-0.5">
                    <div class="flex items-center justify-between gap-1.5">
                      <span class="font-royal font-extrabold text-sm text-[#8B1E1E] truncate">${escapeCloudHtml(cur.name)}</span>
                      <span class="px-2 py-0.5 rounded-full bg-[#EFE3CE] text-[#8B1E1E] text-[9.5px] font-bold shrink-0">${escapeCloudHtml(cur.rank)}</span>
                    </div>
                    <div class="flex flex-wrap items-center gap-1.5 text-[10px] font-bold text-[#5C4634]">
                      <span>📿 Chép kinh: ${cur.buddhaMerit || 0}</span>
                      <span>• ❤️ Khí huyết +${cur.healthBonus || 0}</span>
                      ${cur.ill ? '<span class="text-red-700">• 🤒 Đang bệnh</span>' : '<span class="text-emerald-700">• ✨ Khỏe mạnh</span>'}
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
                <button id="bh-act-pardon" type="button" class="btn-soft py-1.5 rounded-xl text-[11px]" ${!isCold ? 'disabled style="opacity:0.45"' : ''}>🙏 Ân Xá Lãnh Cung</button>
              </div>
            </div>
          `,
          'buddha_hall'
        );

        const card = document.getElementById('modal-card');
        if (card) { card.classList.remove('kvk-hub-wide', 'edict-wide'); card.classList.add('manor-wide'); }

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
          addLog(`🪷 ${cur.name} dâng hương tại Từ Ninh Phật Đường (+12 Phúc khí, +4 Dân tâm, giảm sóng ngầm).`);
          saveGame(); renderAll(); renderBuddha(true);
          showToast(`🕯️ ${cur.given || cur.name} đã dâng hương tích phúc!`, true);
        });

        document.getElementById('bh-act-sutra')?.addEventListener('click', () => {
          if (!cur) return;
          state.buddhaBlessing = (state.buddhaBlessing || 0) + 6;
          cur.ill = false;
          cur.healthBonus = Math.min(25, (cur.healthBonus || 0) + 4);
          cur.buddhaMerit = (cur.buddhaMerit || 0) + 1;
          addLog(`📜 ${cur.name} thành tâm chép kinh nơi Phật Đường, thân tâm an lạc, giải trừ bệnh tật.`);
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
            addLog(`🌸 Linh ứng Phật Đường! ${cur.name} phóng sinh cầu tự và bất ngờ hoài long thai!`);
            showToast(`🌸 Linh ứng! ${cur.given} đã hoài long thai!`, true);
          } else {
            cur.favor = clamp((cur.favor || 50) + 6);
            addLog(`🕊️ ${cur.name} phóng sinh cầu tự tại Phật Đường (+15 Phúc khí, +6 Thánh sủng).`);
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
          addLog(`🙏 Nhờ thành tâm lễ Phật, ${cur.name} được Hoàng thượng ân xá rời Lãnh cung, phục vị ${cur.rank}!`);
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
      if (!Array.isArray(state.royalPets) || state.royalPets.length < 4) {
        state.royalPets = [
          { id: 'pet_cat',    type: 'cat',    name: 'Mèo Trắng Từ Ninh',  cost: 45, owned: false, ownerId: null, perk: '+4 Thánh sủng & giảm căng thẳng hậu cung' },
          { id: 'pet_dog',    type: 'dog',    name: 'Chó Ngự Bắc Kinh',   cost: 55, owned: false, ownerId: null, perk: 'Phát hiện độc dược trong thức ăn bảo hộ chủ nhân' },
          { id: 'pet_parrot', type: 'parrot', name: 'Vẹt Xanh Biết Nói',  cost: 60, owned: false, ownerId: null, perk: 'Nghe lén mật mưu, hỗ trợ điều tra Bí Mật Ẩn' },
          { id: 'pet_deer',   type: 'deer',   name: 'Bạch Lộc Ngự Uyển',  cost: 80, owned: false, ownerId: null, perk: '+6 Dân tâm & +10 Phúc khí mỗi năm' }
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
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 660" width="1120" height="660" style="position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;">
        <defs>
          <linearGradient id="pgGrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D9EDC2"/><stop offset="100%" stop-color="#B5D894"/></linearGradient>
          <radialGradient id="pgPond" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#7DD3FC"/><stop offset="100%" stop-color="#0284C7"/></radialGradient>
        </defs>
        <!-- Thảm cỏ Ngự Uyển -->
        <rect width="1120" height="660" fill="url(#pgGrass)"/>
        <!-- Tường cung son vàng phía sau -->
        <rect x="0" y="0" width="1120" height="86" fill="#7F1D1D"/>
        <rect x="0" y="82" width="1120" height="10" fill="#FACC15"/>
        <!-- Hoành phi Ngự Uyển Thú Cưng -->
        <rect x="360" y="14" width="400" height="50" rx="10" fill="#5C0E0E" stroke="#FEF08A" stroke-width="2.5"/>
        <text x="560" y="46" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="800" fill="#FFEBA8" letter-spacing="3">🐾 NGỰ UYỂN THÚ CƯNG</text>

        <!-- Lối đi lát đá trắng -->
        <path d="M560,92 L560,660 M120,350 L1000,350" stroke="#EFE4CE" stroke-width="44" stroke-linecap="round"/>
        <path d="M560,92 L560,660 M120,350 L1000,350" stroke="#D5C29F" stroke-width="2" stroke-dasharray="10 8"/>

        <!-- Hồ Cá Koi ở trung tâm + Cầu gỗ đỏ -->
        <ellipse cx="560" cy="350" rx="120" ry="74" fill="url(#pgPond)" stroke="#E5D5B5" stroke-width="6"/>
        <circle cx="515" cy="335" r="10" fill="#16A34A" opacity="0.85"/><circle cx="520" cy="330" r="4" fill="#F472B6"/>
        <circle cx="605" cy="368" r="12" fill="#16A34A" opacity="0.85"/><circle cx="608" cy="364" r="4.5" fill="#FB7185"/>
        <ellipse cx="552" cy="346" rx="8" ry="3.5" fill="#F97316"/>
        <ellipse cx="578" cy="330" rx="7" ry="3" fill="#EF4444"/>

        <!-- Khu 1 (Trái trên): Nhà Gỗ Gấm Son Cho Mèo Trắng -->
        <g transform="translate(245,215)">
          <ellipse cx="0" cy="48" rx="105" ry="44" fill="#FFF7ED" stroke="#C9A24B" stroke-width="2" opacity="0.9"/>
          <rect x="-56" y="-44" width="112" height="52" rx="6" fill="#FFFDF8" stroke="#991B1B" stroke-width="2.2"/>
          <polygon points="-70,-40 0,-82 70,-40" fill="#991B1B" stroke="#FACC15" stroke-width="2.5"/>
          <text x="0" y="-52" text-anchor="middle" font-size="11" font-weight="800" fill="#FFEBA8">CÁT TƯỜNG MIÊU CÁC</text>
        </g>

        <!-- Khu 2 (Phải trên): Chuồng Gỗ Son Cho Chó Ngự Bắc Kinh -->
        <g transform="translate(875,215)">
          <ellipse cx="0" cy="48" rx="105" ry="44" fill="#FEF3C7" stroke="#C9A24B" stroke-width="2" opacity="0.9"/>
          <rect x="-58" y="-44" width="116" height="52" rx="6" fill="#FFFBEB" stroke="#B45309" stroke-width="2.2"/>
          <polygon points="-72,-40 0,-82 72,-40" fill="#B45309" stroke="#FEF08A" stroke-width="2.5"/>
          <text x="0" y="-52" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFDF5">NGỰ KHUYỂN ĐIỆN</text>
        </g>

        <!-- Khu 3 (Trái dưới): Đình Lục Giác & Giá Đậu Vàng Cho Vẹt -->
        <g transform="translate(245,500)">
          <ellipse cx="0" cy="44" rx="105" ry="42" fill="#ECFDF5" stroke="#10B981" stroke-width="2" opacity="0.9"/>
          <rect x="-4" y="-56" width="8" height="72" fill="#92400E"/>
          <rect x="-46" y="-46" width="92" height="8" rx="4" fill="#D97706" stroke="#FEF08A" stroke-width="1.5"/>
          <text x="0" y="-64" text-anchor="middle" font-size="11" font-weight="800" fill="#065F46">THÚY VŨ ĐÌNH (VẸT)</text>
        </g>

        <!-- Khu 4 (Phải dưới): Bãi Cỏ Hoa & Cây Đào Cho Bạch Lộc -->
        <g transform="translate(875,500)">
          <ellipse cx="0" cy="44" rx="115" ry="46" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2" opacity="0.88"/>
          <rect x="64" y="-60" width="12" height="76" fill="#78350F"/>
          <circle cx="70" cy="-70" r="32" fill="#F472B6" opacity="0.86"/>
          <circle cx="48" cy="-54" r="22" fill="#F9A8D4" opacity="0.86"/>
          <circle cx="92" cy="-54" r="22" fill="#FB7185" opacity="0.86"/>
          <text x="-10" y="-62" text-anchor="middle" font-size="11" font-weight="800" fill="#1E3A8A">BẠCH LỘC HOA VIÊN</text>
        </g>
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
        const owner = cur.ownerId ? getChar(cur.ownerId) : null;

        const slotsHtml = list.map(pt => {
          const pos = coords[pt.id] || { x: 560, y: 350 };
          const isAct = pt.id === cur.id;
          const ow = pt.ownerId ? getChar(pt.ownerId) : null;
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
                <div class="px-3 py-2 rounded-xl bg-white/85 border-2 border-dashed border-[#C9A24B] text-[10.5px] font-bold text-[#765840] shadow">
                  🔒 Chưa đón ${escapeCloudHtml(pt.name)}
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
              <button id="pg-back-ia" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-[10.5px]">↩️ Về Nội Vụ Phủ</button>
            </div>

            <div id="pg-viewport" class="tree-viewport manor-viewport">
              <div id="pg-canvas" class="pet-garden-canvas">
                ${buildPetSanctuarySvg()}
                ${slotsHtml}
              </div>
            </div>

            <div class="rounded-xl border-2 border-[#C9A24B] bg-[#FFF9EC] p-2.5 shrink-0 space-y-2 text-xs">
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2 min-w-0">
                  <div class="shrink-0 rounded-lg overflow-hidden border border-[#C9A24B] w-11 h-11">${svgRoyalPet(cur.type)}</div>
                  <div class="min-w-0">
                    <div class="font-royal font-bold text-sm text-[#8B1E1E] truncate">${escapeCloudHtml(cur.name)} ${cur.owned ? `<span class="text-[10.5px] text-rose-700">❤️ Thân mật ${cur.affection || 20}/100</span>` : ''}</div>
                    <div class="text-[10.5px] text-[#5C4634] truncate">${escapeCloudHtml(cur.perk)} • Chủ: <strong>${owner ? escapeCloudHtml(owner.name) : 'Ngự Uyển chung'}</strong></div>
                  </div>
                </div>
                ${!cur.owned ? `<button id="pg-buy" type="button" class="btn-gold px-3.5 py-2 rounded-xl text-xs shrink-0">🐾 Đón Về Nuôi (-${cur.cost})</button>` : ''}
              </div>
              ${cur.owned ? `
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  <button id="pg-feed" type="button" class="btn-gold py-1.5 rounded-xl text-[11px]">🍖 Cho Ăn (-5)</button>
                  <button id="pg-play" type="button" class="btn-primary py-1.5 rounded-xl text-[11px]">💕 Vuốt Ve</button>
                  <button id="pg-rename" type="button" class="btn-soft py-1.5 rounded-xl text-[11px]">🏷️ Đổi Tên</button>
                  <button id="pg-owner" type="button" class="btn-soft py-1.5 rounded-xl text-[11px]">👑 Chọn Chủ Nhân</button>
                </div>
              ` : ''}
            </div>
          `,
          'pet_sanctuary'
        );

        const card = document.getElementById('modal-card');
        if (card) { card.classList.remove('kvk-hub-wide', 'edict-wide'); card.classList.add('manor-wide'); }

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
      const ledger = ensurePrisonLedger();
      ledger.unshift({
        id: uid('prl'),
        year: state.year || 1,
        charId: charObj ? charObj.id : '',
        name: charObj ? charObj.name : 'Phạm nhân',
        rank: charObj ? (charObj.rank || '') : '',
        zone: (charObj && (charObj.prisonZone === 'minister' || charObj.role === 'minister')) ? 'Thiên Lao' : 'Thận Hình Ty',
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
      const curInZone = getPrisoners(zone);
      if (curInZone.length >= 4) {
        showToast(`⛓️ ${zone === 'minister' ? 'Thiên Lao Đại Thần' : 'Thận Hình Ty Hậu Cung'} đã đủ 4/4 buồng giam! Hãy xét xử bớt tù nhân trước.`, true);
        return false;
      }
      c.inPrison = true;
      c.prisonZone = zone;
      c.prisonYear = state.year || 1;
      c.prisonCrime = crimeText || (zone === 'minister' ? PRISON_CRIMES_MINISTER[0] : PRISON_CRIMES_HAREM[0]);
      c.prisonConfession = Math.min(100, Math.max(10, c.role === 'minister' ? Math.round((c.corruption || 25) * 0.4) : 15));
      c.prisonHealth = 100;
      c.prisonNotes = [`Năm ${state.year}: Bị tống vào ${zone === 'minister' ? 'Thiên Lao Đại Thần' : 'Thận Hình Ty'} chờ xét xử (Tội danh: ${c.prisonCrime}).`];
      if (c.role === 'consort') {
        c.confined = true;
        if (Array.isArray(state.haremManagers)) {
          state.haremManagers = state.haremManagers.filter(id => id !== c.id);
          state.actingManagerId = state.haremManagers[0] || null;
        }
      }
      ensureHistory(c);
      c.history.push(`Năm ${state.year}: Bị tống vào ${zone === 'minister' ? 'Thiên Lao' : 'Thận Hình Ty'} chờ xét xử (${c.prisonCrime}).`);
      addPrisonLedgerEntry(c, '🔒 Tống Giam', `Bị giam chờ xét xử vì tội "${c.prisonCrime}".`);
      addLog(`⛓️ Hoàng thượng hạ chỉ tống ${c.rank} ${c.name} vào ${zone === 'minister' ? 'Thiên Lao Đại Thần' : 'Thận Hình Ty'} chờ xét xử (${c.prisonCrime})!`);
      showToast(`⛓️ Đã tống ${c.given || c.name} vào ${zone === 'minister' ? 'Thiên Lao' : 'Thận Hình Ty'}!`, true);
      saveGame();
      renderAll();
      return true;
    }

    function releasePrisoner(charId, mode = 'pardon') {
      if (!state) return;
      const c = getChar(charId);
      if (!c || !c.alive || !c.inPrison) return;
      const zoneName = c.prisonZone === 'minister' ? 'Thiên Lao' : 'Thận Hình Ty';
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
        const rep = replaceMinister(c, 'thay thế đại thần bị cách chức tại Thiên Lao');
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
      const c = getChar(charId);
      if (!c || !c.alive || !c.inPrison) return;
      const crime = c.prisonCrime || 'Trọng tội cung đình';
      if (method === 'behead') {
        let confiscate = 0;
        if (c.role === 'minister') {
          confiscate = Math.round(120 + (c.corruption || 25) * 2.6 + randInt(0, 60));
          state.treasury += confiscate;
        }
        addPrisonLedgerEntry(c, '⚔️ Xử Trảm', `Chém đầu tại Pháp Trường Ngọ Môn vì tội "${crime}"${confiscate > 0 ? ` (Tịch thu +${confiscate}💰)` : ''}.`);
        c.inPrison = false;
        c.prisonZone = '';
        state.prestige = clamp((state.prestige || 75) + 5);
        markDeceased(c, `Bị xử trảm tại Pháp Trường Ngọ Môn (${crime})`, `⚔️ Pháp Trường Ngọ Môn nổi trống! Xử trảm ${c.rank} ${c.name} vì tội "${crime}"${confiscate > 0 ? ` — tịch thu gia sản sung quốc khố +${confiscate}💰` : ''}!`);
        if (c.role === 'minister') {
          const rep = replaceMinister(c, 'thay thế đại thần bị xử trảm');
          if (rep) addLog(`🏛️ Triều đình bổ nhiệm ${rep.name} nhậm chức ${rep.rank}.`);
        }
        showToast(`⚔️ Đã xử trảm ${c.given || c.name} tại Pháp Trường Ngọ Môn${confiscate > 0 ? ` (+${confiscate}💰)` : ''}!`, true);
      } else {
        addPrisonLedgerEntry(c, '🍵 Ban Rượu Độc', `Ban rượu độc & lụa trắng tại Thận Hình Ty vì tội "${crime}".`);
        c.inPrison = false;
        c.prisonZone = '';
        state.prestige = clamp((state.prestige || 75) + 3);
        markDeceased(c, `Ban rượu độc & lụa trắng tại Thận Hình Ty (${crime})`, `🍵 Hoàng thượng ban rượu độc & ba thước lụa trắng tại Thận Hình Ty cho ${c.rank} ${c.name} vì tội "${crime}".`);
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
      const list = getPrisoners('all');
      list.forEach(c => {
        c.prisonHealth = Math.max(0, (c.prisonHealth ?? 100) - randInt(6, 12));
        if (!Array.isArray(c.prisonNotes)) c.prisonNotes = [];
        if (c.prisonHealth <= 0) {
          const zoneName = c.prisonZone === 'minister' ? 'Thiên Lao' : 'Thận Hình Ty';
          addPrisonLedgerEntry(c, '🪦 Chết Trong Ngục', `Kiệt sức qua đời trong ${zoneName} khi đang chờ xét xử.`);
          c.inPrison = false;
          c.prisonZone = '';
          markDeceased(c, `Chết bệnh trong ${zoneName} khi chờ xét xử`, `🪦 ${c.rank} ${c.name} kiệt sức qua đời trong ${zoneName} khi đang chờ xét xử.`);
          if (c.role === 'minister') replaceMinister(c, 'thay thế đại thần chết trong Thiên Lao');
        } else {
          c.prisonNotes.unshift(`Năm ${state.year}: Giam giữ chờ xét xử (Sức khỏe còn ${c.prisonHealth}%).`);
          if (c.prisonNotes.length > 8) c.prisonNotes.length = 8;
        }
      });
    }

    function buildPrisonMapSvg() {
      const torch = (x, y) => `<g transform="translate(${x},${y})">
        <circle cx="0" cy="-6" r="18" fill="#F97316" opacity="0.22"/>
        <rect x="-2" y="0" width="4" height="12" fill="#57534E"/>
        <ellipse cx="0" cy="-4" rx="4.5" ry="7" fill="#F97316"/>
        <ellipse cx="0" cy="-3" rx="2.3" ry="4" fill="#FEF08A"/>
      </g>`;
      const lantern = (x, y, col = '#DC2626') => `<g transform="translate(${x},${y})">
        <line x1="0" y1="-10" x2="0" y2="-4" stroke="#A8A29E" stroke-width="1.5"/>
        <ellipse cx="0" cy="4" rx="7" ry="9" fill="${col}" stroke="#FEF08A" stroke-width="1.3"/>
        <circle cx="0" cy="4" r="15" fill="${col}" opacity="0.18"/>
        <line x1="0" y1="13" x2="0" y2="20" stroke="#FACC15" stroke-width="1.4"/>
      </g>`;
      const guard = (x, y) => `<g transform="translate(${x},${y})">
        <ellipse cx="0" cy="18" rx="9" ry="3.5" fill="#000" opacity="0.35"/>
        <rect x="-6" y="1" width="12" height="16" rx="3" fill="#7F1D1D" stroke="#FACC15" stroke-width="1.1"/>
        <circle cx="0" cy="-5" r="5" fill="#FDE68A"/>
        <path d="M-7,-8 Q0,-15 7,-8 Z" fill="#1C1917" stroke="#FACC15" stroke-width="1"/>
        <line x1="8" y1="-16" x2="8" y2="18" stroke="#D6D3D1" stroke-width="2"/>
        <polygon points="8,-22 5,-14 11,-14" fill="#E5E7EB"/>
      </g>`;
      const cellBox = (x, y, code, accent) => `<g transform="translate(${x},${y})">
        <rect x="-74" y="-58" width="148" height="116" rx="8" fill="#1C1917" stroke="${accent}" stroke-width="2.5"/>
        <rect x="-66" y="-50" width="132" height="100" rx="5" fill="#292524" stroke="#57534E" stroke-width="1.2"/>
        <ellipse cx="34" cy="26" rx="22" ry="11" fill="#A16207" opacity="0.32"/>
        <g stroke="#78716C" stroke-width="2.4" opacity="0.55">
          <line x1="-54" y1="-50" x2="-54" y2="50"/><line x1="-36" y1="-50" x2="-36" y2="50"/>
          <line x1="-18" y1="-50" x2="-18" y2="50"/><line x1="0" y1="-50" x2="0" y2="50"/>
          <line x1="18" y1="-50" x2="18" y2="50"/><line x1="36" y1="-50" x2="36" y2="50"/>
          <line x1="54" y1="-50" x2="54" y2="50"/>
        </g>
        <rect x="-42" y="-66" width="84" height="16" rx="4" fill="#27272A" stroke="#C9A24B" stroke-width="1.2"/>
        <text x="0" y="-55" text-anchor="middle" font-size="9.5" font-weight="800" fill="#FEF08A">${code}</text>
      </g>`;

      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1260 760" width="1260" height="760" style="position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;">
        <defs>
          <linearGradient id="prFloor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#3B3430"/>
            <stop offset="50%" stop-color="#2E2926"/>
            <stop offset="100%" stop-color="#241F1D"/>
          </linearGradient>
          <linearGradient id="prRoofRed" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#991B1B"/>
            <stop offset="100%" stop-color="#450A0A"/>
          </linearGradient>
          <linearGradient id="prRoofDark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#44403C"/>
            <stop offset="100%" stop-color="#1C1917"/>
          </linearGradient>
          <radialGradient id="prCourtGlow" cx="50%" cy="46%" r="36%">
            <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
          </radialGradient>
        </defs>

        <rect width="1260" height="760" fill="url(#prFloor)"/>
        <g stroke="#44403C" stroke-width="1" opacity="0.45">
          <path d="M0,120 H1260 M0,200 H1260 M0,280 H1260 M0,360 H1260 M0,440 H1260 M0,520 H1260 M0,600 H1260 M0,680 H1260"/>
          <path d="M120,0 V760 M240,0 V760 M360,0 V760 M480,0 V760 M600,0 V760 M720,0 V760 M840,0 V760 M960,0 V760 M1080,0 V760 M1200,0 V760"/>
        </g>
        <rect width="1260" height="760" fill="url(#prCourtGlow)"/>

        <rect x="20" y="20" width="1220" height="720" rx="16" fill="none" stroke="#78716C" stroke-width="14"/>
        <rect x="20" y="20" width="1220" height="720" rx="16" fill="none" stroke="#C9A24B" stroke-width="2" opacity="0.65"/>
        <rect x="10" y="10" width="44" height="44" rx="6" fill="#44403C" stroke="#C9A24B" stroke-width="2"/>
        <rect x="1206" y="10" width="44" height="44" rx="6" fill="#44403C" stroke="#C9A24B" stroke-width="2"/>
        <rect x="10" y="706" width="44" height="44" rx="6" fill="#44403C" stroke="#C9A24B" stroke-width="2"/>
        <rect x="1206" y="706" width="44" height="44" rx="6" fill="#44403C" stroke="#C9A24B" stroke-width="2"/>

        <rect x="572" y="128" width="116" height="585" fill="#44403C" opacity="0.72" stroke="#78716C" stroke-width="2"/>
        <rect x="396" y="328" width="468" height="48" fill="#44403C" opacity="0.65" stroke="#78716C" stroke-width="1.5"/>

        <g>
          <rect x="48" y="148" width="368" height="372" rx="12" fill="#231E1C" stroke="#D97706" stroke-width="2.5"/>
          <path d="M40,152 Q232,108 424,152 Z" fill="url(#prRoofDark)" stroke="#C9A24B" stroke-width="2"/>
          <rect x="96" y="124" width="272" height="26" rx="6" fill="#1C1917" stroke="#FACC15" stroke-width="1.6"/>
          <text x="232" y="141" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="800" fill="#FEF08A">🏛️ KHU A • THIÊN LAO ĐẠI THẦN</text>
          ${cellBox(148, 270, 'Lao Giáp', '#B45309')}
          ${cellBox(318, 270, 'Lao Ất', '#B45309')}
          ${cellBox(148, 425, 'Lao Bính', '#B45309')}
          ${cellBox(318, 425, 'Lao Đinh', '#B45309')}
        </g>

        <g>
          <rect x="844" y="148" width="368" height="372" rx="12" fill="#2A1818" stroke="#DC2626" stroke-width="2.5"/>
          <path d="M836,152 Q1028,108 1220,152 Z" fill="url(#prRoofRed)" stroke="#F2D16B" stroke-width="2"/>
          <rect x="892" y="124" width="272" height="26" rx="6" fill="#450A0A" stroke="#FACC15" stroke-width="1.6"/>
          <text x="1028" y="141" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="800" fill="#FFEBA8">👑 KHU B • NGỤC HẬU CUNG</text>
          ${cellBox(942, 270, 'Ngục Tý', '#DC2626')}
          ${cellBox(1112, 270, 'Ngục Sửu', '#DC2626')}
          ${cellBox(942, 425, 'Ngục Dần', '#DC2626')}
          ${cellBox(1112, 425, 'Ngục Mão', '#DC2626')}
        </g>

        <g transform="translate(630,350)">
          <rect x="-150" y="-120" width="300" height="236" rx="14" fill="#3B1414" stroke="#D4A93F" stroke-width="3"/>
          <path d="M-164,-114 Q0,-168 164,-114 Z" fill="url(#prRoofRed)" stroke="#FACC15" stroke-width="2.4"/>
          <rect x="-92" y="-104" width="184" height="26" rx="5" fill="#1C1917" stroke="#FACC15" stroke-width="1.8"/>
          <text x="0" y="-87" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="800" fill="#FEF08A">⚖️ MINH KÍNH CAO HUYỀN</text>
          <rect x="-86" y="-44" width="172" height="36" rx="6" fill="#7C2D12" stroke="#F5D67F" stroke-width="2"/>
          <rect x="-64" y="-36" width="20" height="20" rx="3" fill="#991B1B" stroke="#FEF08A" stroke-width="1.2"/>
          <line x1="-58" y1="-34" x2="-58" y2="-46" stroke="#EF4444" stroke-width="2.5"/>
          <line x1="-52" y1="-34" x2="-52" y2="-48" stroke="#FACC15" stroke-width="2.5"/>
          <rect x="-16" y="-38" width="32" height="24" rx="2" fill="#FFFDF5" stroke="#B45309" stroke-width="1.2"/>
          <text x="0" y="-23" text-anchor="middle" font-size="8.5" font-weight="800" fill="#7F1D1D">ÁN QUYỂN</text>
          <rect x="-46" y="26" width="92" height="44" rx="6" fill="#292524" stroke="#A8A29E" stroke-width="1.6" stroke-dasharray="5 4"/>
          <text x="0" y="96" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="800" fill="#FFEBA8">CÔNG ĐƯỜNG THẬN HÌNH TY</text>
        </g>

        <g transform="translate(232,618)">
          <rect x="-184" y="-66" width="368" height="106" rx="10" fill="#292220" stroke="#A8A29E" stroke-width="2"/>
          <text x="0" y="-44" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="800" fill="#FDE68A">⛓️ KHU C • KHO HÌNH CỤ &amp; KHẨU CUNG</text>
          <rect x="-152" y="-22" width="66" height="18" rx="3" fill="#78350F" stroke="#D97706" stroke-width="1.4"/>
          <rect x="-44" y="-26" width="54" height="26" rx="4" fill="#92400E" stroke="#F5D67F" stroke-width="1.4"/>
          <circle cx="-17" cy="-13" r="7" fill="#1C1917" stroke="#FACC15" stroke-width="1.1"/>
          <rect x="64" y="-28" width="88" height="28" rx="4" fill="#451A03" stroke="#C9A24B" stroke-width="1.4"/>
        </g>

        <g transform="translate(1028,618)">
          <rect x="-184" y="-66" width="368" height="106" rx="10" fill="#3B0D0D" stroke="#EF4444" stroke-width="2.4"/>
          <text x="0" y="-44" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="800" fill="#FCA5A5">⚔️ KHU D • PHÁP TRƯỜNG NGỌ MÔN</text>
          <rect x="-152" y="-26" width="136" height="44" rx="6" fill="#7F1D1D" stroke="#FACC15" stroke-width="1.8"/>
          <circle cx="34" cy="-6" r="19" fill="#991B1B" stroke="#FACC15" stroke-width="2"/>
          <circle cx="34" cy="-6" r="12" fill="#FEF3C7" stroke="#92400E" stroke-width="1.2"/>
          <rect x="86" y="-26" width="76" height="44" rx="6" fill="#1C1917" stroke="#EF4444" stroke-width="1.6"/>
        </g>

        <g transform="translate(630,686)">
          <rect x="-132" y="-30" width="264" height="52" rx="6" fill="#5C1010" stroke="#C9A24B" stroke-width="2.4"/>
          <path d="M-148,-28 Q0,-64 148,-28 Z" fill="url(#prRoofDark)" stroke="#FACC15" stroke-width="2"/>
          <rect x="-86" y="-44" width="172" height="22" rx="4" fill="#1C1917" stroke="#FACC15" stroke-width="1.6"/>
          <text x="0" y="-29" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="800" fill="#FEF08A">慎刑司 • THẬN HÌNH TY</text>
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
          addLog(`💰 Thẩm vấn ${curP.rank} ${curP.name} tại Thiên Lao thu hồi +${silver}💰 tang vật sung công!`);
        }
        curP.prisonNotes.unshift(`Năm ${state.year}: Thẩm vấn công đường (+${gain}% khẩu cung)${extra}`);
        addPrisonLedgerEntry(curP, '📜 Thẩm Vấn', `Khẩu cung đạt ${curP.prisonConfession}%${extra}`);
        saveGame(); renderAll();
        showToast(`📜 Thẩm vấn xong: Khẩu cung ${curP.prisonConfession}%${extra ? ' (Truy thu tang vật!)' : ''}`, true);
        renderPrison(true);
      }

      function doTorture(curP) {
        if (!curP) return;
        const gain = randInt(35, 50);
        const hpLoss = randInt(22, 34);
        curP.prisonConfession = Math.min(100, (curP.prisonConfession || 0) + gain);
        curP.prisonHealth = Math.max(0, (curP.prisonHealth ?? 100) - hpLoss);
        if (!Array.isArray(curP.prisonNotes)) curP.prisonNotes = [];
        if (curP.prisonHealth <= 0) {
          const zoneName = curP.prisonZone === 'minister' ? 'Thiên Lao' : 'Thận Hình Ty';
          addPrisonLedgerEntry(curP, '🪦 Tử Vong Khi Gia Hình', `Trọng thương bỏ mạng tại ${zoneName}.`);
          curP.inPrison = false;
          curP.prisonZone = '';
          markDeceased(curP, `Tử vong vì trọng thương khi gia hình tại ${zoneName}`, `⛓️ ${curP.rank} ${curP.name} không chịu nổi gia hình tại ${zoneName} đã bỏ mạng trong ngục.`);
          if (curP.role === 'minister') replaceMinister(curP, 'thay thế đại thần chết trong Thiên Lao');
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
        const ok = await showRoyalConfirmModal({
          icon: '⚔️',
          title: 'Hạ Chỉ Xử Trảm Pháp Trường Ngọ Môn',
          message: `Đưa <strong>${escapeCloudHtml(curP.rank)} ${escapeCloudHtml(curP.name)}</strong> ra Pháp Trường Ngọ Môn <strong>CHÉM ĐẦU</strong> thị chúng?`,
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
                <span class="text-[8.5px] text-[#FDE68A]">+ Chạm để tống giam</span>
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

          mainContentHtml = `
            <div class="flex-1 min-h-0 flex flex-col gap-2 overflow-hidden">
              <div class="rounded-xl border-2 border-[#C9A24B] bg-[#FFFDF8] p-2.5 flex-1 min-h-0 flex flex-col gap-2 overflow-hidden">
                <div class="flex flex-wrap items-center justify-between gap-1.5 shrink-0">
                  <div class="font-royal font-bold text-xs text-[#8B1E1E]">🔒 Chọn Đối Tượng &amp; Tội Danh Tống Giam</div>
                  <div class="flex items-center gap-1.5">
                    <button type="button" data-pr-af="minister" class="px-2.5 py-1 rounded-lg text-[10.5px] font-bold border ${arrestFilter === 'minister' ? 'bg-[#8B1E1E] text-[#FFEBA8] border-[#C9A24B]' : 'bg-[#EFE3CE] text-[#5C4634] border-[#D5BF94]'}">🏛️ Đại Thần (${minPrisoners.length}/4)</button>
                    <button type="button" data-pr-af="harem" class="px-2.5 py-1 rounded-lg text-[10.5px] font-bold border ${arrestFilter === 'harem' ? 'bg-[#8B1E1E] text-[#FFEBA8] border-[#C9A24B]' : 'bg-[#EFE3CE] text-[#5C4634] border-[#D5BF94]'}">👑 Hậu Cung (${harPrisoners.length}/4)</button>
                  </div>
                </div>

                ${arrestPool.length === 0 ? `
                  <div class="flex-1 flex flex-col items-center justify-center text-center py-6 text-xs text-[#765840] gap-2">
                    <div>Không còn đối tượng nào ngoài ngục trong nhóm này.</div>
                    <button type="button" id="btn-pr-back-judge" class="btn-soft px-4 py-2 rounded-xl text-xs">🗺️ Về Thận Hình Ty Xét Xử</button>
                  </div>
                ` : `
                  <div class="space-y-1 shrink-0">
                    <div class="text-[10.5px] font-bold text-[#5C4634]">1️⃣ Chọn tội danh kết án:</div>
                    <div class="flex flex-wrap gap-1">
                      ${crimeList.map(cr => `<button type="button" data-pr-crime="${escapeCloudHtml(cr)}" class="prison-crime-pill ${cr === pickedCrime ? 'active' : ''}">${escapeCloudHtml(cr)}</button>`).join('')}
                    </div>
                  </div>

                  <div class="text-[10.5px] font-bold text-[#5C4634] shrink-0">2️⃣ Chọn người cần tống vào ${arrestFilter === 'minister' ? 'Thiên Lao' : 'Thận Hình Ty'} (${arrestPool.length} người):</div>
                  <div class="flex-1 min-h-0 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 gap-1.5 pr-0.5 content-start">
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
                    <button type="button" id="btn-pr-do-arrest" class="flex-1 btn-primary py-2.5 rounded-xl text-xs font-extrabold">⛓️ Tống ${pickedObj ? escapeCloudHtml(pickedObj.given || pickedObj.name) : ''} Vào ${arrestFilter === 'minister' ? 'Thiên Lao' : 'Thận Hình Ty'}</button>
                    <button type="button" id="btn-pr-back-judge" class="btn-soft px-3 py-2.5 rounded-xl text-xs">🗺️ Thận Hình Ty</button>
                  </div>
                `}
              </div>
            </div>
          `;
        } else if (curMode === 'ledger') {
          mainContentHtml = `
            <div class="flex-1 min-h-0 flex flex-col gap-2 overflow-hidden">
              <div class="rounded-xl border-2 border-[#C9A24B] bg-[#FFFDF8] p-3 flex-1 min-h-0 flex flex-col gap-2 overflow-hidden">
                <div class="flex items-center justify-between gap-2 border-b border-[#DFCFAF] pb-1.5 shrink-0">
                  <div>
                    <div class="font-royal font-extrabold text-sm text-[#8B1E1E]">📜 Sổ Sách Khẩu Cung &amp; Án Tích Thận Hình Ty</div>
                    <div class="text-[10.5px] text-[#765840]">Lưu trữ toàn bộ biên bản tống giam, khẩu cung thẩm vấn, gia hình, tha bổng và xử trảm.</div>
                  </div>
                  <button type="button" id="btn-pr-back-judge" class="btn-gold px-3 py-1.5 rounded-lg text-[11px] shrink-0">🗺️ Thận Hình Ty</button>
                </div>

                ${allPrisoners.length ? `
                  <div class="shrink-0 rounded-lg bg-[#FEF2F2] border border-[#DC2626]/40 p-2 space-y-1">
                    <div class="text-[10.5px] font-extrabold text-[#991B1B]">⛓️ Đang Giam Chờ Xét Xử (${allPrisoners.length}/8):</div>
                    <div class="flex flex-wrap gap-1.5">
                      ${allPrisoners.map(p => `<button type="button" data-pr-pick="${p.id}" class="px-2 py-1 rounded-lg bg-white border border-[#DC2626]/50 text-[10.5px] font-bold text-[#7F1D1D] hover:bg-[#FEE2E2]">${escapeCloudHtml(p.given || p.name)} (${escapeCloudHtml(p.rank)}) • Khai ${p.prisonConfession || 0}%</button>`).join('')}
                    </div>
                  </div>
                ` : ''}

                <div class="flex-1 min-h-0 overflow-y-auto space-y-1.5 pr-0.5">
                  ${ledger.length === 0
                    ? '<div class="text-center py-8 text-xs text-[#765840]">📜 Sổ khẩu cung hiện chưa có án tích nào. Hãy tống giam và thẩm vấn phạm nhân!</div>'
                    : ledger.map(e => `
                      <div class="rounded-xl border border-[#DFCFAF] bg-[#FAF4E8] p-2.5 text-[11px] space-y-0.5">
                        <div class="flex flex-wrap items-center justify-between gap-1">
                          <span class="font-extrabold text-[#8B1E1E]">${escapeCloudHtml(e.action)} • ${escapeCloudHtml(e.name)} <span class="font-semibold text-[#5C4634]">(${escapeCloudHtml(e.rank)})</span></span>
                          <span class="text-[9.5px] font-bold px-2 py-0.5 rounded-full bg-[#EFE3CE] text-[#5C4634]">Năm ${e.year} • ${escapeCloudHtml(e.zone)}</span>
                        </div>
                        <div class="text-[#3A2618]">${escapeCloudHtml(e.detail)}</div>
                      </div>
                    `).join('')}
                </div>
              </div>
            </div>
          `;
        } else {
          // Chế độ Bản Đồ & Công Đường Xét Xử (mặc định)
          const bottomPanelHtml = !curP ? `
            <div class="rounded-xl border border-[#C9A24B] bg-[#FFFDF8] p-3 text-center space-y-2">
              <div class="text-xs font-bold text-[#5C4634]">⛓️ Thiên Lao Đại Thần &amp; Ngục Hậu Cung hiện đang trống.</div>
              <div class="text-[11px] text-[#765840]">Chạm buồng giam trống trên bản đồ hoặc bấm nút bên dưới để tống Đại Thần / Phi Tần vào xét xử.</div>
              <div class="flex justify-center gap-2">
                <button type="button" id="btn-pr-open-arrest-min" class="btn-primary px-3.5 py-2 rounded-xl text-xs">🏛️ Tống Đại Thần</button>
                <button type="button" id="btn-pr-open-arrest-har" class="btn-danger px-3.5 py-2 rounded-xl text-xs">👑 Tống Hậu Cung</button>
              </div>
            </div>
          ` : (() => {
            const conf = Math.max(0, Math.min(100, curP.prisonConfession || 0));
            const hp = Math.max(0, Math.min(100, curP.prisonHealth ?? 100));
            const isMin = curP.role === 'minister';
            return `
              <div class="rounded-xl border-2 border-[#991B1B] bg-[#FFFDF8] p-2.5 space-y-2">
                <div class="flex items-start gap-2.5">
                  <div class="prison-bars-wrap w-14 h-14 shrink-0 bg-[#F1E6D2]">${generatePortraitSVG(curP)}</div>
                  <div class="min-w-0 flex-1 space-y-1">
                    <div class="flex flex-wrap items-center justify-between gap-1">
                      <div class="font-royal font-extrabold text-xs sm:text-sm text-[#8B1E1E] truncate">${escapeCloudHtml(curP.name)} <span class="text-[11px] font-semibold text-[#5C4634]">(${escapeCloudHtml(curP.rank)})</span></div>
                      <span class="px-2 py-0.5 rounded-full text-[9.5px] font-bold bg-[#FEF2F2] text-[#991B1B] border border-[#DC2626]/40">${isMin ? '🏛️ Thiên Lao' : '👑 Thận Hình Ty'}</span>
                    </div>
                    <div class="text-[11px] text-[#3A2618]">⚖️ <strong>Tội:</strong> ${escapeCloudHtml(curP.prisonCrime || 'Chờ xét xử')}</div>
                    <div class="grid grid-cols-2 gap-2 text-[10px]">
                      <div>
                        <div class="flex justify-between font-bold text-[#7A1818]"><span>📜 Khẩu cung</span><span>${conf}%</span></div>
                        <div class="w-full h-2 rounded-full bg-[#E8DAC0] overflow-hidden"><div class="h-full bg-[#B91C1C]" style="width:${conf}%"></div></div>
                      </div>
                      <div>
                        <div class="flex justify-between font-bold text-[#166534]"><span>❤️ Sức khỏe</span><span>${hp}%</span></div>
                        <div class="w-full h-2 rounded-full bg-[#E8DAC0] overflow-hidden"><div class="h-full ${hp > 40 ? 'bg-[#16A34A]' : 'bg-[#DC2626]'}" style="width:${hp}%"></div></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                  <button type="button" id="btn-pr-interrogate" class="btn-gold py-2 px-1 rounded-xl text-[10.5px]">📜 Thẩm vấn</button>
                  <button type="button" id="btn-pr-torture" class="btn-soft py-2 px-1 rounded-xl text-[10.5px]">⛓️ Gia hình</button>
                  <button type="button" id="btn-pr-pardon" class="py-2 px-1 rounded-xl text-[10.5px] font-bold bg-[#DCFCE7] text-[#166534] border border-[#86EFAC]">🕊️ Tha bổng</button>
                  <button type="button" id="btn-pr-exile" class="btn-soft py-2 px-1 rounded-xl text-[10.5px]">${isMin ? '⚖️ Cách chức' : '🏚️ Lãnh Cung'}</button>
                  <button type="button" id="btn-pr-poison" class="btn-danger py-2 px-1 rounded-xl text-[10.5px]">🍵 Rượu độc</button>
                  <button type="button" id="btn-pr-behead" class="btn-primary py-2 px-1 rounded-xl text-[10.5px] font-extrabold">⚔️ Chém đầu</button>
                </div>

                ${Array.isArray(curP.prisonNotes) && curP.prisonNotes.length ? `
                  <div class="rounded-lg bg-[#FAF4E8] border border-[#DFCFAF] p-1.5 max-h-16 overflow-y-auto text-[10px] text-[#5C4634] space-y-0.5">
                    ${curP.prisonNotes.slice(0, 4).map(n => `<div>• ${escapeCloudHtml(n)}</div>`).join('')}
                  </div>
                ` : ''}
              </div>
            `;
          })();

          mainContentHtml = `
            <div id="pr-vp" class="tree-viewport manor-viewport" style="min-height:185px;">
              <div id="pr-cv" class="prison-map-canvas">
                ${buildPrisonMapSvg()}
                ${renderCellSlots('minister', minPrisoners)}
                ${renderCellSlots('harem', harPrisoners)}
                <button type="button" class="prison-landmark-btn" style="left:630px; top:398px;" data-pr-landmark="court">⚖️ ${curP ? `Thẩm Vấn ${escapeCloudHtml(curP.given || curP.name)}` : 'Công Đường Thẩm Vấn'}</button>
                <button type="button" class="prison-landmark-btn" style="left:165px; top:632px;" data-pr-landmark="torture">⛓️ Ghế Trượng Hình &amp; Gông Cùm</button>
                <button type="button" class="prison-landmark-btn" style="left:340px; top:632px;" data-pr-landmark="ledger">📜 Sổ Khẩu Cung (${ledger.length})</button>
                <button type="button" class="prison-landmark-btn" style="left:1028px; top:632px;" data-pr-landmark="behead">⚔️ Đài Xử Trảm Ngọ Môn</button>
              </div>
            </div>
            <div class="shrink-0 max-h-[42dvh] overflow-y-auto">${bottomPanelHtml}</div>
          `;
        }

        openModal(
          '⛓️ Thận Hình Ty & Thiên Lao Đại Ngục',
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
          if (!keepPos) requestAnimationFrame(() => pz.center());
          else pz.apply();
        }

        document.getElementById('btn-pr-tab-judge')?.addEventListener('click', () => { curMode = 'judge'; renderPrison(true); });
        document.getElementById('btn-pr-tab-arrest')?.addEventListener('click', () => { curMode = 'arrest'; renderPrison(true); });
        document.getElementById('btn-pr-tab-ledger')?.addEventListener('click', () => { curMode = 'ledger'; renderPrison(true); });
        document.getElementById('btn-pr-open-arrest-min')?.addEventListener('click', () => { curMode = 'arrest'; arrestFilter = 'minister'; renderPrison(true); });
        document.getElementById('btn-pr-open-arrest-har')?.addEventListener('click', () => { curMode = 'arrest'; arrestFilter = 'harem'; renderPrison(true); });
        document.getElementById('btn-pr-back-judge')?.addEventListener('click', () => { curMode = 'judge'; renderPrison(true); });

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
      const title = vn ? 'THƯƠNG PHỐ KINH KỲ' : 'HOÀNG THÀNH THƯƠNG PHỐ';
      return `
        <svg viewBox="0 0 1120 540" width="1120" height="540" class="block pointer-events-none select-none">
          <defs>
            <linearGradient id="com-ground" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#E7D8B6"/>
              <stop offset="50%" stop-color="#D9C396"/>
              <stop offset="100%" stop-color="#CBB07E"/>
            </linearGradient>
            <linearGradient id="com-canal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#22869A"/>
              <stop offset="100%" stop-color="#145A6F"/>
            </linearGradient>
          </defs>
          <rect width="1120" height="540" fill="url(#com-ground)"/>
          <!-- Phố đá thương mại chính -->
          <path d="M 60 270 L 1060 270" stroke="#B79E73" stroke-width="56" stroke-linecap="round"/>
          <path d="M 60 270 L 1060 270" stroke="#EFE4CB" stroke-width="40" stroke-linecap="round"/>
          <path d="M 555 55 L 555 495" stroke="#B79E73" stroke-width="44" stroke-linecap="round"/>
          <path d="M 555 55 L 555 495" stroke="#EFE4CB" stroke-width="30" stroke-linecap="round"/>
          <!-- Đại Vận Hà uốn lượn & bến thuyền buôn -->
          <path d="M -20 455 C 240 435, 360 355, 580 335 C 790 315, 920 380, 1140 360 L 1140 465 C 910 485, 780 420, 575 438 C 365 456, 250 525, -20 535 Z" fill="url(#com-canal)" opacity="0.92"/>
          <g stroke="#BAE6FD" stroke-width="2" fill="none" opacity="0.45">
            <path d="M 110 482 q 18 -5 36 0 t 36 0"/>
            <path d="M 465 390 q 18 -5 36 0 t 36 0"/>
            <path d="M 840 402 q 18 -5 36 0 t 36 0"/>
          </g>
          <!-- Cầu đá vòm bắc qua Vận Hà -->
          <g transform="translate(555, 385)">
            <rect x="-26" y="-66" width="52" height="132" rx="6" fill="#DDD0B4" stroke="#5C4634" stroke-width="2.5"/>
            <rect x="-30" y="-66" width="8" height="132" fill="#991B1B"/><rect x="22" y="-66" width="8" height="132" fill="#991B1B"/>
            <circle cx="-26" cy="-54" r="4" fill="#FACC15"/><circle cx="26" cy="-54" r="4" fill="#FACC15"/>
            <circle cx="-26" cy="54" r="4" fill="#FACC15"/><circle cx="26" cy="54" r="4" fill="#FACC15"/>
          </g>
          <!-- Thuyền buôn chở gấm & ngọc trên Vận Hà -->
          <g transform="translate(360, 428)">
            <path d="M -28 2 Q 0 16 28 2 L 22 -4 L -22 -4 Z" fill="#7C2D12" stroke="#FACC15" stroke-width="1.3"/>
            <rect x="-12" y="-12" width="24" height="9" rx="3" fill="#B91C1C" stroke="#FEF08A" stroke-width="1"/>
          </g>
          <g transform="translate(945, 412)">
            <path d="M -28 2 Q 0 16 28 2 L 22 -4 L -22 -4 Z" fill="#7C2D12" stroke="#FACC15" stroke-width="1.3"/>
            <rect x="-12" y="-12" width="24" height="9" rx="3" fill="#D97706" stroke="#FEF08A" stroke-width="1"/>
          </g>
          <!-- Dãy mái ngói phố cổ & cây hoa đào / mai -->
          <g opacity="0.82">
            <rect x="95" y="70" width="90" height="44" rx="4" fill="#991B1B" stroke="#FACC15" stroke-width="1.6"/>
            <rect x="920" y="75" width="96" height="44" rx="4" fill="#991B1B" stroke="#FACC15" stroke-width="1.6"/>
            <rect x="360" y="72" width="84" height="40" rx="4" fill="#7C2D12" stroke="#D4A93F" stroke-width="1.4"/>
            <rect x="675" y="72" width="84" height="40" rx="4" fill="#7C2D12" stroke="#D4A93F" stroke-width="1.4"/>
          </g>
          <g>
            <circle cx="145" cy="340" r="24" fill="#3F7A32"/><circle cx="155" cy="332" r="14" fill="#F472B6" opacity="0.85"/>
            <circle cx="430" cy="215" r="22" fill="#4C8A38"/><circle cx="438" cy="208" r="12" fill="#FACC15" opacity="0.82"/>
            <circle cx="715" cy="215" r="22" fill="#3F7A32"/><circle cx="722" cy="208" r="12" fill="#F472B6" opacity="0.85"/>
            <circle cx="995" cy="315" r="24" fill="#4C8A38"/><circle cx="988" cy="306" r="13" fill="#FACC15" opacity="0.82"/>
            <circle cx="315" cy="128" r="18" fill="#2E6B28"/><circle cx="810" cy="126" r="18" fill="#2E6B28"/>
          </g>
          <!-- Đèn lồng đỏ dọc phố -->
          <g fill="#EF4444" stroke="#FACC15" stroke-width="1">
            <circle cx="290" cy="246" r="6"/><circle cx="420" cy="246" r="6"/><circle cx="690" cy="246" r="6"/><circle cx="820" cy="246" r="6"/>
            <circle cx="290" cy="294" r="6"/><circle cx="420" cy="294" r="6"/><circle cx="690" cy="294" r="6"/><circle cx="820" cy="294" r="6"/>
          </g>
          <!-- Cổng Chào Thương Phố Hoàng Gia -->
          <g transform="translate(555, 270)">
            <rect x="-108" y="-15" width="216" height="30" rx="15" fill="rgba(92,16,16,0.92)" stroke="#FACC15" stroke-width="1.8"/>
            <text y="4" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FEF08A">${title}</text>
          </g>
        </svg>
      `;
    }

    function openInnerAffairsHubModal(initialTab = 'stipend') {
      if (!state) return;
      let curTab = initialTab || 'stipend';
      let comMapState = { s: 0.60, x: 0, y: 0 };
      let comMapCtrl = null;
      let selectedComId = 'com_silk';

      function renderInner(keepMapPos = false) {
        const emp = getEmperor();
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
          html = `
            <div class="flex flex-wrap items-center justify-between gap-2 bg-[#FFF8EB] border border-[#C9A24B] rounded-xl p-2.5 text-xs">
              <div>
                <div class="font-bold text-[#8B1E1E]">💰 Nội Vụ Phủ — Quản Lý Bổng Lộc &amp; Than Sưởi</div>
                <div class="text-[10.5px] text-[#5C4634]">Ưu ái cấp thêm gấm bạc cho người đắc sủng, hoặc âm thầm cắt xén than sưởi đối thủ!</div>
              </div>
              <button id="ia-pay-all" type="button" class="btn-gold px-3 py-1.5 rounded-lg text-[11px] shrink-0" ${paid ? 'disabled style="opacity:0.55"' : ''}>${paid ? '✓ Đã phát năm nay' : '💰 Phát Bổng Lộc Chung (-25)'}</button>
            </div>
            <div data-keep-scroll="ia-stipend" class="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[330px] overflow-y-auto pr-0.5">
              ${consorts.map(c => `
                <div class="rounded-xl border border-[#D5BF94] bg-[#FFFDF8] p-2 flex items-center gap-2">
                  <div class="portrait-box w-11 h-11 shrink-0">${generatePortraitSVG(c)}</div>
                  <div class="min-w-0 flex-1 text-[10.5px]">
                    <div class="font-bold text-[#8B1E1E] truncate">${escapeCloudHtml(c.name)}</div>
                    <div class="text-[#765840]">${c.rank} • Sủng ${c.favor} ${c.ill ? '• 🤒 Bệnh' : ''}</div>
                  </div>
                  <div class="flex flex-col gap-1 shrink-0">
                    <button type="button" class="btn-gold px-2 py-0.5 rounded-lg text-[9.5px]" data-stip-boost="${c.id}">🎁 Cấp thêm (-15)</button>
                    <button type="button" class="btn-danger px-2 py-0.5 rounded-lg text-[9.5px]" data-stip-cut="${c.id}">✂️ Cắt xén (+15)</button>
                  </div>
                </div>
              `).join('')}
            </div>
          `;
        } else if (curTab === 'secrets') {
          const targets = [...consorts, ...getMinisters().slice(0, 6)];
          targets.forEach(ensureHiddenSecret);
          const hasParrot = ensureRoyalPets().some(p => p.type === 'parrot' && p.owned);
          html = `
            <div class="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#991B1B]/45 bg-[#FDF4F4] p-2.5 text-xs">
              <div class="min-w-0 flex-1">
                <div class="font-bold text-[#8B1E1E]">🕵️ Mật Thám Hoàng Cung — Điều Tra Bí Mật Ẩn</div>
                <div class="text-[10.5px] text-[#5C4634]">Chi phí ${hasParrot ? '10 (🦜 Vẹt Biết Nói)' : '20'} Ngân khố • Vạch trần hoặc uy hiếp thu lợi.</div>
              </div>
              ${typeof renderAutoPillHtml === 'function' ? renderAutoPillHtml('autoInvestigateSecrets', 'Tự điều tra') : ''}
            </div>
            <div data-keep-scroll="ia-secrets" class="space-y-1.5 max-h-[330px] overflow-y-auto pr-0.5">
              ${targets.map(t => {
                const sec = t.hiddenSecret;
                return `
                  <div class="rounded-xl border border-[#D5BF94] bg-[#FFFDF8] p-2 flex items-center gap-2.5">
                    <div class="portrait-box w-11 h-11 shrink-0">${generatePortraitSVG(t)}</div>
                    <div class="min-w-0 flex-1 text-[10.5px]">
                      <div class="font-bold text-[#3A2618] truncate">${escapeCloudHtml(t.name)} <span class="text-[#8B1E1E]">(${t.rank})</span></div>
                      <div class="text-[10px] ${sec.revealed ? 'text-red-800 font-semibold' : 'text-[#765840] italic'}">
                        ${sec.revealed ? `👁️ Bí mật: ${escapeCloudHtml(sec.text)}` : '🔒 Đang ẩn giấu bí mật — cần phái mật thám điều tra'}
                      </div>
                    </div>
                    <div class="flex flex-col gap-1 shrink-0">
                      ${!sec.revealed ? `
                        <button type="button" class="btn-primary px-2.5 py-1 rounded-lg text-[10px]" data-spy-inv="${t.id}">🕵️ Điều tra</button>
                      ` : (!sec.handled ? `
                        <button type="button" class="btn-danger px-2 py-0.5 rounded-lg text-[9.5px]" data-spy-expose="${t.id}">📢 Vạch trần</button>
                        <button type="button" class="btn-gold px-2 py-0.5 rounded-lg text-[9.5px]" data-spy-blackmail="${t.id}">🖤 Uy hiếp</button>
                      ` : '<span class="text-[10px] font-bold text-emerald-700">✓ Đã xử lý</span>')}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `;
        } else if (curTab === 'birthday') {
          const honoree = rand([emp, getEmpress(), ...getDowagers()].filter(Boolean)) || emp;
          const bDone = state.lastBirthdayYear === state.year;
          const giftPool = [
            { icon: '🖼️', name: 'Tranh Thêu Bách Điểu Triều Phượng' },
            { icon: '🍲', name: 'Canh Yến Sào Nhân Sâm Ngự Chế' },
            { icon: '💎', name: 'Trâm Ngọc Phỉ Thúy Điêu Khắc' },
            { icon: '💃', name: 'Khúc Múa Nghê Thường Vũ Y' },
            { icon: '📜', name: 'Bức Thư Pháp Vạn Thọ Vô Cương' }
          ];
          const givers = consorts.slice(0, 6);
          html = `
            <div class="ceremony-banner space-y-1.5">
              <div class="text-[10px] uppercase tracking-widest text-[#FFEBA8] font-bold">Đại Lễ Hoàng Gia Năm ${state.year}</div>
              <div class="font-royal text-lg font-extrabold">🎂 Vạn Thọ Tiết &amp; Thiên Thu Tiết</div>
              <div class="flex items-center justify-center gap-2.5 pt-1">
                ${honoree ? `<div class="portrait-box emperor-box w-14 h-14">${generatePortraitSVG(honoree)}</div>` : ''}
                <div class="text-left text-xs">
                  <div class="font-bold text-[#FFFDF5]">Chủ nhân đại tiệc: ${honoree ? escapeCloudHtml(honoree.name) : 'Hoàng Thượng'}</div>
                  <div class="text-[10.5px] text-[#FFEBA8]">Chọn lễ vật hợp ý nhất để trọng thưởng người dâng lễ!</div>
                </div>
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[260px] overflow-y-auto pr-0.5">
              ${givers.map((c, idx) => {
                const g = giftPool[idx % giftPool.length];
                return `
                  <div class="rounded-xl border border-[#C9A24B] bg-[#FFFDF8] p-2 flex items-center gap-2">
                    <div class="portrait-box w-11 h-11 shrink-0">${generatePortraitSVG(c)}</div>
                    <div class="min-w-0 flex-1 text-[10.5px]">
                      <div class="font-bold text-[#8B1E1E] truncate">${escapeCloudHtml(c.name)}</div>
                      <div class="text-[#5C4634] truncate">${g.icon} Dâng: <strong>${g.name}</strong></div>
                    </div>
                    <button type="button" class="btn-gold px-2.5 py-1 rounded-lg text-[10px] shrink-0" data-bday-award="${c.id}" ${bDone ? 'disabled style="opacity:0.5"' : ''}>${bDone ? '✓' : '🏆 Thưởng'}</button>
                  </div>
                `;
              }).join('')}
            </div>
          `;
        } else if (curTab === 'astrology') {
          const ast = ensureAstrologyForYear();
          const astroSvg = `<svg viewBox="0 0 600 170" class="w-full rounded-xl border-2 border-[#C9A24B]" style="display:block;">
            <rect width="600" height="170" fill="${ast.sky}"/>
            <circle cx="80" cy="36" r="2" fill="#FEF08A"/><circle cx="150" cy="24" r="1.5" fill="#FFF"/><circle cx="480" cy="34" r="2.2" fill="#FEF08A"/><circle cx="530" cy="60" r="1.5" fill="#FFF"/><circle cx="220" cy="48" r="1.8" fill="#FEF08A"/><circle cx="410" cy="26" r="1.5" fill="#FFF"/>
            <circle cx="300" cy="68" r="36" fill="${ast.good ? '#FEF08A' : '#1E293B'}" stroke="#FACC15" stroke-width="3"/>
            ${ast.id === 'comet' ? '<path d="M180,35 L310,68" stroke="#FDE047" stroke-width="5" stroke-linecap="round" opacity="0.85"/>' : ''}
            <path d="M0,170 L0,132 L140,132 L180,108 L420,108 L460,132 L600,132 L600,170 Z" fill="#3A0A0A" stroke="#C9A24B" stroke-width="2"/>
            <text x="300" y="148" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="800" fill="#FFEBA8">🔭 ĐÀI QUAN THIÊN — KHÂM THIÊN GIÁM</text>
          </svg>`;
          html = `
            ${astroSvg}
            <div class="rounded-xl border-2 ${ast.good ? 'border-emerald-400 bg-emerald-50/70' : 'border-red-400 bg-red-50/70'} p-3 space-y-2 text-xs">
              <div class="font-royal text-sm font-extrabold ${ast.good ? 'text-emerald-900' : 'text-red-900'}">${ast.icon} ${ast.title}</div>
              <p class="text-[#3A2618]">${ast.desc}</p>
              <div class="font-bold text-[#8B1E1E]">Hiệu quả: ${ast.fxText}</div>
              <button id="ia-astro-resolve" type="button" class="${ast.good ? 'btn-gold' : 'btn-primary'} w-full py-2 rounded-xl text-xs" ${ast.resolved ? 'disabled style="opacity:0.55"' : ''}>
                ${ast.resolved ? '✓ Đã hành lễ thiên tượng năm nay' : (ast.good ? '🎊 Nghênh Đón Điềm Lành' : '🕯️ Lập Đàn Tế Trời Giải Hạn (-30 Ngân khố)')}
              </button>
            </div>
          `;
        } else if (curTab === 'pets') {
          const pets = ensureRoyalPets();
          const ownedCnt = pets.filter(p => p.owned).length;
          html = `
            <div class="flex flex-wrap items-center justify-between gap-2 bg-[#FFF8EB] border border-[#C9A24B] rounded-xl p-2.5 text-xs">
              <div>
                <div class="font-bold text-[#8B1E1E]">🐾 Thú Cưng Cung Đình (${ownedCnt}/${pets.length} đã đón nuôi)</div>
                <div class="text-[10.5px] text-[#5C4634]">Vào Ngự Uyển Thú Cưng để chăm sóc, cho ăn, ban tên &amp; chọn chủ nhân!</div>
              </div>
              <button id="ia-open-pet-garden" type="button" class="btn-gold px-3 py-1.5 rounded-lg text-[11px] shrink-0">🏡 Vào Ngự Uyển Thú Cưng</button>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[320px] overflow-y-auto pr-0.5">
              ${pets.map(pt => {
                const owner = pt.ownerId ? getChar(pt.ownerId) : null;
                return `
                  <div class="pet-card-box ${pt.owned ? 'owned' : ''}">
                    <div class="flex items-center gap-2.5">
                      <div class="shrink-0 rounded-xl overflow-hidden border border-[#C9A24B]">${svgRoyalPet(pt.type)}</div>
                      <div class="min-w-0 flex-1 text-xs">
                        <div class="font-royal font-bold text-[#8B1E1E] truncate">${escapeCloudHtml(pt.name)}</div>
                        <div class="text-[10px] text-[#5C4634] leading-snug">${escapeCloudHtml(pt.perk)}</div>
                        ${pt.owned ? `<div class="text-[10px] font-bold text-emerald-800 mt-0.5 truncate">Chủ: ${owner ? escapeCloudHtml(owner.given || owner.name) : 'Ngự Uyển chung'} • ❤️ ${pt.affection || 20}</div>` : `<div class="text-[10px] font-bold text-[#B45309] mt-0.5">Giá nhận nuôi: ${pt.cost} Ngân khố</div>`}
                      </div>
                    </div>
                    ${!pt.owned ? `
                      <button type="button" class="btn-gold w-full py-1.5 rounded-lg text-[11px]" data-pet-buy="${pt.id}">🐾 Đón Về Nuôi (-${pt.cost} Ngân khố)</button>
                    ` : `
                      <div class="grid grid-cols-3 gap-1">
                        <button type="button" class="btn-soft py-1 rounded-lg text-[10px]" data-pet-owner-btn="${pt.id}">👑 Đổi Chủ</button>
                        <button type="button" class="btn-soft py-1 rounded-lg text-[10px]" data-pet-rename-btn="${pt.id}">🏷️ Đổi Tên</button>
                        <button type="button" class="btn-gold py-1 rounded-lg text-[10px]" data-pet-play="${pt.id}">💕 Vuốt Ve</button>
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
            <div class="flex flex-wrap items-center justify-between gap-1.5 bg-[#FFF8EB] border border-[#C9A24B] rounded-xl p-2 text-xs">
              <div class="flex items-center gap-1">
                <button id="com-zoom-out" type="button" class="btn-soft px-2 py-1 rounded-lg text-xs">−</button>
                <span id="com-zoom-label" class="text-[11px] font-bold text-[#8B1E1E] min-w-[36px] text-center">60%</span>
                <button id="com-zoom-in" type="button" class="btn-soft px-2 py-1 rounded-lg text-xs">+</button>
                <button id="com-zoom-reset" type="button" class="btn-soft px-2 py-1 rounded-lg text-[10.5px]">Đặt lại</button>
              </div>
              <div class="flex flex-wrap items-center gap-1.5">
                ${typeof renderAutoPillHtml === 'function' ? renderAutoPillHtml('autoCommerce', 'Tự thu lợi') : ''}
                <button id="ia-com-collect" type="button" class="btn-gold px-2.5 py-1 rounded-lg text-[10.5px] shrink-0" ${collected || totalInc <= 0 ? 'disabled style="opacity:0.55"' : ''}>${collected ? '✓ Đã thu' : `💰 Thu (+${totalInc})`}</button>
              </div>
            </div>
            <div id="com-map-viewport" class="tree-viewport manor-viewport" style="height:225px;min-height:195px;">
              <div id="com-map-canvas" class="tour-map-canvas" style="width:1120px;height:540px;">
                ${buildCommerceMapSvg(isVN())}
                ${comNodesHtml}
              </div>
            </div>
            ${curGuild ? `
              <div class="rounded-xl border-2 border-[#C9A24B] bg-[#FFF8EB] p-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div class="min-w-0 flex-1">
                  <div class="font-royal font-bold text-[#8B1E1E] truncate">${curGuild.icon} ${escapeCloudHtml(curGuild.name)} (Cấp ${curGuild.level}/5)</div>
                  <div class="text-[10.5px] font-bold text-emerald-800">+${curGuild.level * curGuild.baseIncome}💰 / năm • Tổng thương hội: +${totalInc}💰 / năm</div>
                </div>
                <button type="button" class="btn-primary px-3 py-1.5 rounded-lg text-[11px] shrink-0" data-com-up="${curGuild.id}" ${curGuild.level >= 5 ? 'disabled style="opacity:0.5"' : ''}>
                  ${curGuild.level >= 5 ? '✨ Tối Đa' : `⬆️ ${curGuild.level === 0 ? 'Khai Trương' : 'Nâng Cấp'} (-${curUpCost}💰)`}
                </button>
              </div>
            ` : ''}
            <div data-keep-scroll="ia-commerce" class="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[240px] overflow-y-auto pr-0.5">
              ${guilds.map(g => {
                const upCost = Math.round(g.upgradeCost * (1 + g.level * 0.45));
                const curInc = g.level * g.baseIncome;
                const isSel = curGuild && curGuild.id === g.id;
                return `
                  <div class="rounded-xl border ${isSel ? 'border-2 border-[#8B1E1E] bg-[#FFF5DE]' : 'border-[#C9A24B] bg-[#FFFDF8]'} p-2.5 space-y-2 text-xs">
                    <div class="flex items-center gap-2.5">
                      <svg viewBox="0 0 64 64" width="44" height="44" class="shrink-0 rounded-xl border border-[#D4A93F]" style="background:${g.level > 0 ? '#FFF7DF' : '#EFE8DC'};">
                        <rect x="10" y="28" width="44" height="26" rx="3" fill="${g.level > 0 ? '#FFFDF8' : '#E5DDD0'}" stroke="#8B1E1E" stroke-width="2"/>
                        <polygon points="5,30 32,12 59,30" fill="${g.level >= 3 ? '#D97706' : (g.level > 0 ? '#991B1B' : '#78716C')}" stroke="#FACC15" stroke-width="1.8"/>
                        <rect x="25" y="38" width="14" height="16" rx="2" fill="#7C2D12"/>
                        <text x="32" y="27" text-anchor="middle" font-size="11">${g.icon}</text>
                      </svg>
                      <div class="min-w-0 flex-1">
                        <div class="flex items-center justify-between gap-1">
                          <span class="font-royal font-bold text-[#8B1E1E] truncate">${escapeCloudHtml(g.name)}</span>
                          <span class="px-1.5 py-0.5 rounded-full bg-[#EFE3CE] text-[#8B1E1E] text-[9.5px] font-bold shrink-0">C${g.level}/5</span>
                        </div>
                        <div class="text-[10.5px] font-bold text-emerald-800">+${curInc}💰 / năm</div>
                        <div class="w-full h-1.5 rounded-full bg-[#E8DAC0] overflow-hidden mt-1"><div class="h-full bg-[#B45309]" style="width:${(g.level / 5) * 100}%"></div></div>
                      </div>
                    </div>
                    <button type="button" class="btn-primary w-full py-1.5 rounded-lg text-[11px]" data-com-up="${g.id}" ${g.level >= 5 ? 'disabled style="opacity:0.5"' : ''}>
                      ${g.level >= 5 ? '✨ Tối Đa' : `⬆️ ${g.level === 0 ? 'Khai Trương' : 'Nâng Cấp'} (-${upCost}💰)`}
                    </button>
                  </div>
                `;
              }).join('')}
            </div>
          `;
        } else if (curTab === 'letters') {
          if (!Array.isArray(state.princessLetters)) state.princessLetters = [];
          const marriedPcs = state.characters.filter(c => c.alive && c.role === 'princess' && c.married);
          html = `
            <div class="flex items-center justify-between gap-2 bg-[#FFF8EB] border border-[#C9A24B] rounded-xl p-2.5 text-xs">
              <span>Công chúa đã xuất giá: <strong>${marriedPcs.length}</strong> vị • Hộp thư: <strong>${state.princessLetters.length}</strong> thư</span>
              ${marriedPcs.length ? '<button id="ia-let-check" type="button" class="btn-soft px-2.5 py-1 rounded-lg text-[10.5px]">🕊️ Nhận thư mới</button>' : ''}
            </div>
            <div class="space-y-2 max-h-[320px] overflow-y-auto pr-0.5">
              ${state.princessLetters.length ? state.princessLetters.map(l => {
                const pc = getChar(l.princessId);
                const rLbl = l.reward === 'silver' ? `+${l.val} Ngân khố` : (l.reward === 'morale' ? `+${l.val} Dân tâm` : `+${l.val} Quân sự`);
                return `
                  <div class="rounded-xl border border-[#C9A24B] bg-[#FFFDF8] p-2.5 flex items-start gap-2.5 text-xs">
                    ${pc ? `<div class="portrait-box married-box w-12 h-12 shrink-0">${generatePortraitSVG(pc)}</div>` : '<div class="text-2xl">✉️</div>'}
                    <div class="min-w-0 flex-1 space-y-1">
                      <div class="font-royal font-bold text-[#8B1E1E]">✉️ ${escapeCloudHtml(l.title)} <span class="text-[10px] font-normal text-[#765840]">(Năm ${l.year})</span></div>
                      <p class="text-[11px] text-[#3A2618] italic leading-snug">“${escapeCloudHtml(l.text)}”</p>
                      <div class="flex items-center justify-between gap-2 pt-0.5">
                        <span class="text-[10.5px] font-bold text-emerald-800">🎁 Lễ vật: ${rLbl}</span>
                        <button type="button" class="${l.claimed ? 'btn-soft' : 'btn-gold'} px-2.5 py-1 rounded-lg text-[10.5px]" data-let-claim="${l.id}" ${l.claimed ? 'disabled' : ''}>${l.claimed ? '✓ Đã nhận' : '📬 Nhận lễ vật'}</button>
                      </div>
                    </div>
                  </div>
                `;
              }).join('') : '<div class="text-xs text-[#765840] italic text-center py-6">Chưa có thư từ Công chúa gả xa. Hãy gả Công chúa trưởng thành để nhận thư &amp; lễ vật phương xa!</div>'}
            </div>
          `;
        }

        openModal(
          '🏛️ Nội Vụ Phủ & Kỳ Vật Hoàng Gia',
          `
            <div class="royal-tabbar" role="tablist">
              ${tabs.map(t => `<button type="button" class="royal-tab ${curTab === t.k ? 'active' : ''}" data-ia-tab="${t.k}">${t.l}</button>`).join('')}
            </div>
            <div class="space-y-2.5">${html}</div>
          `,
          'inner_affairs_hub'
        );

        const card = document.getElementById('modal-card');
        if (card) { card.classList.remove('manor-wide'); card.classList.add('kvk-hub-wide'); }

        if (typeof bindAutoPillButtons === 'function') bindAutoPillButtons(() => renderInner(true));
        if (curTab === 'commerce' && typeof bindGenericPanZoom === 'function') {
          const cCtl = bindGenericPanZoom({
            vpId: 'com-map-viewport', cvId: 'com-map-canvas', lblId: 'com-zoom-label',
            zinId: 'com-zoom-in', zoutId: 'com-zoom-out', zrstId: 'com-zoom-reset',
            contentW: 1120, contentH: 540,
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
          saveGame(); renderAll(); renderInner();
          showToast('💰 Đã phát bổng lộc cho toàn lục cung!', true);
        });
        document.querySelectorAll('[data-stip-boost]').forEach(b => b.addEventListener('click', () => {
          const c = getChar(b.dataset.stipBoost); if (!c) return;
          if (state.treasury < 15) { showToast('Không đủ 15 Ngân khố!', true); return; }
          state.treasury -= 15; c.favor = clamp((c.favor || 50) + 8); c.healthBonus = Math.min(25, (c.healthBonus || 0) + 3);
          addLog(`🎁 Nội Vụ Phủ ưu ái cấp thêm than sưởi & gấm vóc cho ${c.name} (+8 Thánh sủng).`);
          saveGame(); renderAll(); renderInner();
          showToast(`🎁 Đã cấp thêm bổng lộc cho ${c.given}!`, true);
        }));
        document.querySelectorAll('[data-stip-cut]').forEach(b => b.addEventListener('click', () => {
          const c = getChar(b.dataset.stipCut); if (!c) return;
          state.treasury += 15; c.favor = clamp((c.favor || 50) - 8); state.haremTension = clamp((state.haremTension || 30) + 6);
          if (Math.random() < 0.35) c.ill = true;
          addLog(`✂️ Bổng lộc & than sưởi của ${c.name} bị âm thầm cắt xén (+15 Ngân khố${c.ill ? ', khiến nàng nhiễm lạnh đổ bệnh' : ''}).`);
          saveGame(); renderAll(); renderInner();
          showToast(`✂️ Đã cắt xén bổng lộc của ${c.given}!`, true);
        }));

        document.querySelectorAll('[data-spy-inv]').forEach(b => b.addEventListener('click', () => {
          const t = getChar(b.dataset.spyInv); if (!t) return;
          const cost = ensureRoyalPets().some(p => p.type === 'parrot' && p.owned) ? 10 : 20;
          if (state.treasury < cost) { showToast(`Không đủ ${cost} Ngân khố!`, true); return; }
          state.treasury -= cost;
          ensureHiddenSecret(t).revealed = true;
          addLog(`🕵️ Mật thám phanh phui bí mật ẩn của ${t.name}: "${t.hiddenSecret.text}"!`);
          saveGame(); renderInner();
          showToast(`👁️ Đã phanh phui bí mật của ${t.given || t.name}!`, true);
        }));
        document.querySelectorAll('[data-spy-expose]').forEach(b => b.addEventListener('click', () => {
          const t = getChar(b.dataset.spyExpose); if (!t || !t.hiddenSecret) return;
          t.hiddenSecret.handled = true;
          t.prestige = clamp((t.prestige || 50) - 18); t.favor = clamp((t.favor || 50) - 15);
          state.prestige = clamp((state.prestige || 75) + 6);
          addLog(`📢 Vạch trần bí mật của ${t.name} giữa cung, uy tín đối phương sụt giảm nghiêm trọng (+6 Uy vọng triều đình)!`);
          saveGame(); renderAll(); renderInner();
          showToast(`📢 Đã vạch trần ${t.given || t.name}!`, true);
        }));
        document.querySelectorAll('[data-spy-blackmail]').forEach(b => b.addEventListener('click', () => {
          const t = getChar(b.dataset.spyBlackmail); if (!t || !t.hiddenSecret) return;
          t.hiddenSecret.handled = true;
          state.treasury += 65;
          addLog(`🖤 Giữ bí mật của ${t.name} làm con bài uy hiếp, thu về 65 Ngân khố!`);
          saveGame(); renderAll(); renderInner();
          showToast('🖤 Đã uy hiếp thành công (+65 Ngân khố)!', true);
        }));

        document.querySelectorAll('[data-bday-award]').forEach(b => b.addEventListener('click', () => {
          const c = getChar(b.dataset.bdayAward); if (!c) return;
          state.lastBirthdayYear = state.year;
          c.favor = clamp((c.favor || 50) + 14); c.prestige = clamp((c.prestige || 45) + 10);
          state.prestige = clamp((state.prestige || 75) + 5);
          addLog(`🎂 Đại Tiệc Sinh Thần năm ${state.year}: Trọng thưởng ${c.name} vì lễ vật hợp thánh ý nhất (+14 Thánh sủng, +10 Uy vọng)!`);
          saveGame(); renderAll(); renderInner();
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
          saveGame(); renderAll(); renderInner();
        });

        document.getElementById('ia-open-pet-garden')?.addEventListener('click', openPetSanctuaryModal);
        document.querySelectorAll('[data-pet-buy]').forEach(b => b.addEventListener('click', () => {
          const pt = ensureRoyalPets().find(x => x.id === b.dataset.petBuy); if (!pt || pt.owned) return;
          if (state.treasury < pt.cost) { showToast(`Không đủ ${pt.cost} Ngân khố!`, true); return; }
          state.treasury -= pt.cost; pt.owned = true; pt.affection = 25;
          addLog(`🐾 Đón thú cưng cung đình "${pt.name}" về nuôi trong Ngự Uyển Thú Cưng!`);
          saveGame(); renderAll(); renderInner();
          showToast(`🐾 Đã đón ${pt.name} vào Ngự Uyển!`, true);
        }));
        document.querySelectorAll('[data-pet-owner-btn]').forEach(b => b.addEventListener('click', () => {
          openRoyalPetOwnerPicker(b.dataset.petOwnerBtn, renderInner);
        }));
        document.querySelectorAll('[data-pet-rename-btn]').forEach(b => b.addEventListener('click', () => {
          openRoyalPetRenameModal(b.dataset.petRenameBtn, renderInner);
        }));
        document.querySelectorAll('[data-pet-play]').forEach(b => b.addEventListener('click', () => {
          const pt = ensureRoyalPets().find(x => x.id === b.dataset.petPlay); if (!pt) return;
          pt.affection = Math.min(100, (pt.affection || 20) + 6);
          const owner = pt.ownerId ? getChar(pt.ownerId) : null;
          if (owner) owner.favor = clamp((owner.favor || 50) + 3);
          state.haremTension = clamp((state.haremTension || 30) - 3);
          saveGame(); renderAll(); renderInner();
          showToast(`💕 ${pt.name} rất vui vẻ (-3 Sóng ngầm hậu cung)!`, true);
        }));

        document.getElementById('ia-com-collect')?.addEventListener('click', () => {
          const inc = ensureCommerceGuilds().reduce((a, g) => a + (g.level > 0 ? g.level * g.baseIncome : 0), 0);
          if (inc <= 0) return;
          state.treasury += inc; state.lastCommerceCollectYear = state.year;
          addLog(`🏪 Thu lợi nhuận Thương Hội Hoàng Gia năm ${state.year}: +${inc} Ngân khố!`);
          saveGame(); renderAll(); renderInner();
          showToast(`💰 Đã thu +${inc} Ngân khố từ Thương Hội!`, true);
        });
        document.querySelectorAll('[data-com-up]').forEach(b => b.addEventListener('click', () => {
          const g = ensureCommerceGuilds().find(x => x.id === b.dataset.comUp); if (!g || g.level >= 5) return;
          const cost = Math.round(g.upgradeCost * (1 + g.level * 0.45));
          if (state.treasury < cost) { showToast(`Không đủ ${cost} Ngân khố!`, true); return; }
          state.treasury -= cost; g.level += 1;
          addLog(`🏪 Nâng cấp ${g.name} lên Cấp ${g.level} (+${g.level * g.baseIncome} bạc/năm)!`);
          saveGame(); renderAll(); renderInner();
          showToast(`⬆️ ${g.name} đã lên Cấp ${g.level}!`, true);
        }));

        document.getElementById('ia-let-check')?.addEventListener('click', () => {
          generatePrincessLettersForYear();
          saveGame(); renderInner();
        });
        document.querySelectorAll('[data-let-claim]').forEach(b => b.addEventListener('click', () => {
          const l = (state.princessLetters || []).find(x => x.id === b.dataset.letClaim);
          if (!l || l.claimed) return;
          l.claimed = true;
          if (l.reward === 'silver') state.treasury += l.val;
          else if (l.reward === 'morale') state.morale = clamp((state.morale || 70) + l.val);
          else if (l.reward === 'military') state.military = clamp((state.military || 70) + l.val);
          addLog(`✉️ Nhận lễ vật từ thư của Công chúa ${l.princessName} (${l.title})!`);
          saveGame(); renderAll(); renderInner();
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
          defenseLogs: (k.defenseLogs || []).slice(0, 20),
          gearInventory: k.gearInventory, squadGear: k.squadGear,
          deadTotals: k.deadTotals, deadRecords: k.deadRecords,
          vassalOf: k.vassalOf || null,
          vassals: Array.isArray(k.vassals) ? k.vassals.slice(0, 30) : [],
          lastIndependenceAt: k.lastIndependenceAt || 0,
          freedFromKey: k.freedFromKey || '',
          wins: k.wins || 0, losses: k.losses || 0,
          plunderedOpps: k.plunderedOpps || {},
          selectedGeneralIds: Array.isArray(k.selectedGeneralIds) ? k.selectedGeneralIds.slice(0, KVK_MAX_SLOTS) : [],
          squadUnitTypeMap: (k.squadUnitTypeMap && typeof k.squadUnitTypeMap === 'object') ? Object.assign({}, k.squadUnitTypeMap) : {}
        }));
      } catch (e) {}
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

      // Giãn nhẹ đội hình đồng minh tránh dồn cục 1 vệt khi tung 20-25 đạo quân
      if (kvkBattle && Array.isArray(kvkBattle.squads)) {
        const onRiverBridge = Math.abs(sq.x - getKvkRiverCenterX(sq.y)) <= 165;
        const sepDist = onRiverBridge ? 42 : 70;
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
            { dx: -12, ys: [-38, -13, 13, 38] },
            { dx: -36, ys: [-48, -24, 0, 24, 48] },
            { dx: -62, ys: [-44, -22, 0, 22, 44] },
            { dx: -86, ys: [-34, -11, 11, 34] }
          ]
        : [
            { dx: -10, ys: [-42, -28, -14, 0, 14, 28, 42] },
            { dx: -28, ys: [-46, -31, -15, 0, 15, 31, 46] },
            { dx: -46, ys: [-42, -28, -14, 0, 14, 28, 42] },
            { dx: -64, ys: [-36, -18, 0, 18, 36] },
            { dx: -82, ys: [-26, -9, 9, 26] }
          ];
      rows.forEach((row, rIdx) => row.ys.forEach((dy, cIdx) => slots.push({ dx: row.dx, dy, p: rIdx * 0.9 + cIdx * 0.55 })));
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
      const rowOffsets = [0, -135, 135];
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
        const baseX = isGarrison ? (740 - col * 60) : (1525 - col * 155 + (row === 0 ? 22 : -12));
        const sx = side === 'ally' ? baseX : (KVK_MAP_W - baseX);
        const sy = Math.max(380, Math.min(KVK_MAP_H - 380, laneCenters[laneIdx] + rowOffsets[row] + (col - 1) * 22));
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
        return;
      }
      if (cmd.type === 'attack_all') {
        b.guestAuto = true;
        enemies.forEach(sq => {
          sq.orderMode = 'auto'; sq.manualUntil = 0;
          if (allies.length) { const n = allies.slice().sort((a, c) => Math.hypot(a.x - sq.x, a.y - sq.y) - Math.hypot(c.x - sq.x, c.y - sq.y))[0]; sq.targetId = n.id; sq.attackCastle = false; sq.tx = n.x; sq.ty = n.y; }
          else { sq.targetId = null; sq.attackCastle = true; sq.tx = b.myCastle.x + 195; sq.ty = b.myCastle.y; }
        });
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
        return;
      }
      if (cmd.type === 'skill') {
        const sq = enemies.find(s => s.id === `enemy_sq_${cmd.idx}` || s.id === String(cmd.idx)) || enemies[0];
        if (sq) executeKvkSquadSkill(sq);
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
            const ox = (c - (cols - 1) * 0.5) * 86;
            const oy = (r - (Math.ceil(grp.length / cols) - 1) * 0.5) * 86;
            sq.tx = Math.max(150, Math.min(KVK_MAP_W - 150, cx + (resolvedTargetId ? ox * 0.35 : ox)));
            sq.ty = Math.max(95, Math.min(KVK_MAP_H - 95, cy + (resolvedTargetId ? oy * 0.35 : oy)));
            sq.targetId = resolvedTargetId;
            sq.attackCastle = Boolean(cmd.attackCastle) && !resolvedTargetId;
            sq.orderMode = (resolvedTargetId || sq.attackCastle) ? 'auto' : 'move';
            sq.manualUntil = b.elapsed + 14;
          });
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
        id: s.id, side: s.side, x: Math.round(s.x), y: Math.round(s.y),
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
          if (!sq) {
            sq = {
              id: localId, side: localSide, isAllyReinf: Boolean(rs.rf),
              ownerKey: isLocalAlly ? ((cloudAccount && cloudAccount.userKey) || 'local_player') : 'remote_opp',
              generalName: rs.gn || 'Tướng Quân', generalRank: 'Tướng', skillName: 'Long Uy Phá Trận',
              unitKey: uMeta.key, unitIcon: uMeta.icon, unitName: uMeta.name, unitColor: KVK_UNIT_FLAG_COLORS[uMeta.key] || uMeta.color, range: uMeta.range || 88,
              atk: 50, def: 45, spd: uMeta.spd,
              maxSoldiers: Math.max(1, rs.msol), soldiers: Math.max(0, rs.sol),
              maxHp: Math.max(1, rs.mhp), hp: Math.max(0, rs.hp),
              x: mirrorX, y: rs.y, _syncX: mirrorX, _syncY: rs.y, _hasSyncedOnce: true,
              facing: -(rs.f || 1), moving: Boolean(rs.mv), inCombat: Boolean(rs.cb),
              atkCd: 0, attackAnim: 0, hitFlash: 0, dustCd: 0, skillCd: Math.max(0, Number(rs.scd) || 0), skillFlash: 0, animPhase: 0,
              formationSlots: createKvkFormationSlots(uMeta.key), _cachedSoldiers: -1, _tagText: '', _tagW: 0, alive: Boolean(rs.al)
            };
            b.squads.push(sq);
            addedAny = true;
          } else {
            const prevHp = sq.hp;
            sq.side = localSide;
            sq.isAllyReinf = Boolean(rs.rf);
            if (sq.unitKey !== uMeta.key) {
              sq.unitKey = uMeta.key; sq.unitIcon = uMeta.icon; sq.unitName = uMeta.name; sq.unitColor = KVK_UNIT_FLAG_COLORS[uMeta.key] || uMeta.color;
              sq.formationSlots = createKvkFormationSlots(uMeta.key);
            }
            if (rs.gn) sq.generalName = rs.gn;
            sq._syncX = mirrorX;
            sq._syncY = rs.y;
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
            sq.facing = -(rs.f || 1);
            sq.moving = Boolean(rs.mv); sq.inCombat = Boolean(rs.cb);
            const wasAlive = sq.alive;
            sq.alive = Boolean(rs.al);
            if (sq.hp < prevHp - 18) {
              sq.hitFlash = 0.16;
              if (b.floatTexts.length < 24) b.floatTexts.push({ x: sq.x, y: sq.y - 34, text: `-${Math.round(prevHp - sq.hp)}`, color: sq.side === 'enemy' ? '#FEF08A' : '#FCA5A5', life: 0.85 });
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

    function findKvkEnemyAt(wx, wy) { return kvkBattle ? kvkBattle.squads.find(s => s.side === 'enemy' && s.alive && Math.hypot(s.x - wx, s.y - wy) <= 78) || null : null; }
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
        const hitAlly = kvkBattle.squads.find(s => s.side === 'ally' && s.alive && Math.hypot(s.x - pt.x, s.y - pt.y) <= 84);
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
      if (!kvkBattle.isHost) {
        const tIdx = enemyId ? (String(enemyId).startsWith('reinf_') ? String(enemyId) : Number(String(enemyId).split('_').pop())) : null;
        emitKvkGuestAction({
          type: 'group_move', unitKey,
          x: Math.round(cx), y: Math.round(cy),
          attackCastle: Boolean(attackCastle), targetIdx: tIdx
        });
        return;
      }
      const cols = Math.min(3, Math.max(1, Math.ceil(Math.sqrt(group.length))));
      group.forEach((sq, idx) => {
        const c = idx % cols, r = Math.floor(idx / cols);
        const ox = (c - (cols - 1) * 0.5) * 86;
        const oy = (r - (Math.ceil(group.length / cols) - 1) * 0.5) * 86;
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

      // Máy Khách (Guest) trong trận Live 1v1: chỉ nội suy mượt theo trạng thái thực từ Host -> ĐỒNG BỘ 100%!
      if (!b.isHost && b.mode === 'live') {
        b.squads.forEach(sq => {
          if (!sq.alive) return;
          if (sq.hitFlash > 0) sq.hitFlash = Math.max(0, sq.hitFlash - dt);
          if (sq.attackAnim > 0) sq.attackAnim = Math.max(0, sq.attackAnim - dt * 3.0);
          if (sq.skillCd > 0) sq.skillCd = Math.max(0, sq.skillCd - dt);
          if (sq.skillFlash > 0) sq.skillFlash = Math.max(0, sq.skillFlash - dt);
          if (typeof sq._syncX === 'number' && typeof sq._syncY === 'number') {
            const kLerp = Math.min(1, dt * 12);
            sq.x += (sq._syncX - sq.x) * kLerp;
            sq.y += (sq._syncY - sq.y) * kLerp;
          }
          if (sq.moving || sq.inCombat) sq.animPhase += dt * (sq.inCombat ? 15 : 9);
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
          const moved = moveKvkSquadSmart(sq, destX, destY, dt);
          if (moved) {
            sq.moving = true; sq.animPhase += dt * (sq.unitKey === 'cavalry' ? 10 : 8);
            if (sq.dustCd <= 0) { sq.dustCd = 0.34; spawnKvkDust(sq.x, sq.y, sq.facing); }
          } else {
            sq.moving = false;
            if (!lockFoe && !sq.attackCastle) {
              sq.tx = null; sq.ty = null;
              const isAutoSide = sq.side === 'ally' ? Boolean(b.autoBattle) : Boolean(!b.guestJoined || b.guestAuto);
              if (sq.orderMode === 'move' && isAutoSide && (sq.manualUntil || 0) <= b.elapsed) sq.orderMode = 'auto';
            }
          }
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
      if (b.isHost && !b.opp.isNpc && b.syncTimer >= 0.32) { b.syncTimer = 0; pushKvkHostStateToCloud(false, false); }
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

    function drawKvkCommander(ctx, gx, gy, f, sq, isFlash) {
      const isAlly = sq.side === 'ally';
      const isReinf = Boolean(sq.isAllyReinf);
      const now = performance.now() || 0;
      const isMove = Boolean(sq.moving);
      const isFight = Boolean(sq.inCombat || (sq.attackAnim || 0) > 0.05);
      const phase = sq.animPhase || (now * 0.006);
      const pulse = Math.sin(now * 0.008) * 1.8;
      const gallop = isMove ? Math.abs(Math.sin(phase * 1.15)) * -3.4 : Math.sin(now * 0.005) * 0.8;
      const legSwing = isMove ? Math.sin(phase * 1.15) * 5.2 : 0;
      const wave = Math.sin(now * 0.009 + gx * 0.1) * 3.2;
      const atkRot = isFight ? (Math.sin(phase * 1.85) * 0.58 + (sq.attackAnim || 0) * 0.65) : Math.sin(now * 0.004) * 0.06;

      ctx.save();
      ctx.translate(gx, gy + gallop);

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
      const slots = sq.formationSlots || createKvkFormationSlots(sq.unitKey), visCount = Math.max(2, Math.min(slots.length, Math.ceil(slots.length * hpPct)));
      const uCol = KVK_UNIT_FLAG_COLORS[sq.unitKey] || sq.unitColor || '#FACC15';
      const now = performance.now();
      ctx.save(); ctx.translate(sq.x, sq.y);

      // Vòng nền phân biệt binh chủng nhẹ dưới chân đội hình (Bộ vàng, Kỵ đỏ, Thương xanh dương, Cung xanh lá, Cấm Vệ tím)
      ctx.save();
      ctx.globalAlpha = isSelected ? 0.36 : 0.22;
      ctx.strokeStyle = uCol; ctx.lineWidth = isSelected ? 3.0 : 2.2;
      ctx.beginPath(); ctx.ellipse(-f * 6, 6, 48, 26, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      if (isSelected) {
        const pulse = 0.72 + Math.sin(now * 0.008) * 0.28;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.42 * pulse;
        ctx.drawImage(getKvkGlowSprite('#FACC15'), -74, -38, 148, 84);
        ctx.restore();
        ctx.fillStyle = `rgba(254, 240, 138, ${0.18 * pulse})`;
        ctx.beginPath(); ctx.ellipse(-f * 6, 4, 66, 38, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 3.8; ctx.setLineDash([12, 6]); ctx.lineDashOffset = -(now * 0.064);
        ctx.beginPath(); ctx.ellipse(-f * 6, 4, 66, 38, 0, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      }
      let drewCmd = false;
      for (let i = 0; i < visCount; i++) {
        const sl = slots[i];
        if (!drewCmd && sl.dy >= 1) { drawKvkCommander(ctx, f * 28, 0, f, sq, isFlash); drewCmd = true; }
        drawKvkMiniSoldier(ctx, sl.dx * f, sl.dy, f, sq, sq.animPhase + sl.p, isFlash);
      }
      if (!drewCmd) drawKvkCommander(ctx, f * 28, 0, f, sq, isFlash);

      // Thanh máu & Bảng tên gắn dải màu binh chủng rõ rệt
      const bw = 92, bh = 8.5;
      ctx.fillStyle = 'rgba(18,8,8,0.92)'; ctx.fillRect(-bw / 2, -57, bw, bh);
      ctx.fillStyle = sq.isAllyReinf ? '#38BDF8' : (isAlly ? '#22C55E' : '#EF4444');
      ctx.fillRect(-bw / 2 + 1, -56, (bw - 2) * hpPct, bh - 2);
      ctx.strokeStyle = isSelected ? '#FEF08A' : uCol; ctx.lineWidth = isSelected ? 1.5 : 1.2; ctx.strokeRect(-bw / 2, -57, bw, bh);

      ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif'; ctx.textAlign = 'center';
      if (sq._cachedSoldiers !== sq.soldiers) {
        sq._cachedSoldiers = sq.soldiers;
        sq._tagText = `${sq.unitIcon} ${sq.generalName} • ${sq.soldiers.toLocaleString('vi-VN')}`;
        sq._tagW = ctx.measureText(sq._tagText).width + 22;
      }
      const tagX = -sq._tagW / 2;
      ctx.fillStyle = isAlly ? 'rgba(46,10,10,0.90)' : 'rgba(30,12,48,0.92)';
      ctx.beginPath(); ctx.roundRect(tagX, -78, sq._tagW, 19, 4.5); ctx.fill();
      // Vạch màu binh chủng bên trái biển tên
      ctx.fillStyle = uCol;
      ctx.beginPath(); ctx.roundRect(tagX + 1, -77, 5, 17, [3.5, 0, 0, 3.5]); ctx.fill();
      ctx.strokeStyle = isSelected ? '#FEF08A' : uCol; ctx.lineWidth = isSelected ? 2.0 : 1.25;
      ctx.beginPath(); ctx.roundRect(tagX, -78, sq._tagW, 19, 4.5); ctx.stroke();
      ctx.fillStyle = sq.isAllyReinf ? '#BAE6FD' : (isAlly ? '#FEF08A' : '#FECACA');
      ctx.fillText(sq._tagText, 2, -64.5);
      if (isAlly && sq.skillCd <= 0) {
        ctx.fillStyle = '#FACC15'; ctx.beginPath(); ctx.arc(sq._tagW / 2 - 5, -75, 3.6, 0, Math.PI * 2); ctx.fill();
      }

      // Mũi tên vàng nhấp nhô định vị đạo quân đang chọn giữa đám đông!
      if (isSelected) {
        const bob = Math.sin(now * 0.01) * 6;
        const ay = -88 + bob;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.72;
        ctx.drawImage(getKvkGlowSprite('#FACC15'), -22, ay - 26, 44, 44);
        ctx.restore();
        ctx.fillStyle = '#FEF08A'; ctx.strokeStyle = '#7A1212'; ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(0, ay);
        ctx.lineTo(-12, ay - 16);
        ctx.lineTo(-4.5, ay - 16);
        ctx.lineTo(-4.5, ay - 26);
        ctx.lineTo(4.5, ay - 26);
        ctx.lineTo(4.5, ay - 16);
        ctx.lineTo(12, ay - 16);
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
      ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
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

      // Đạo quân sắp xếp theo chiều sâu Y (làm nổi bật đạo đang chọn & cả nhóm binh chủng đang chọn)
      b.squads.filter(s => s.alive).sort((a, c) => a.y - c.y).forEach(sq => {
        const isSel = sq.id === b.selectedSquadId || (sq.side === 'ally' && Boolean(b.selectedUnitGroup) && sq.unitKey === b.selectedUnitGroup);
        drawKvkSquad(ctx, sq, isSel);
      });

      // Ký hiệu khắc chế ▲ Khắc (+35%) / ▼ Bị khắc (-22%) vẽ nổi trên đầu mục tiêu địch khi kéo thả!
      if (dragCounterInfo) {
        ctx.save();
        ctx.strokeStyle = dragCounterInfo.ring; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.ellipse(dragCounterInfo.x, dragCounterInfo.y + 4, 62, 34, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.font = 'bold 16px "Be Vietnam Pro", sans-serif'; ctx.textAlign = 'center';
        const tw = ctx.measureText(dragCounterInfo.text).width + 26;
        const px = dragCounterInfo.x - tw / 2, py = dragCounterInfo.y - 114;
        ctx.fillStyle = dragCounterInfo.bg;
        ctx.strokeStyle = dragCounterInfo.border; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.roundRect(px, py, tw, 30, 9); ctx.fill(); ctx.stroke();
        ctx.fillStyle = dragCounterInfo.fg;
        ctx.fillText(dragCounterInfo.text, dragCounterInfo.x, py + 20);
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
// HỆ THỐNG MỞ RỘNG: ĐIỂN CHẾ & QUY TẮC HẬU CUNG NHÀ THANH (HTGP_EXT v2.0)
// Đồng bộ hoàn toàn giao diện cung đình, hỗ trợ Auto từng mục trong Cài đặt.
// ============================================================================
(function () {
  'use strict';

  const B = () => window.HTGP_BRIDGE || {};

  const BANNERS_UPPER = ['Tương Hoàng Kỳ', 'Chính Hoàng Kỳ', 'Chính Bạch Kỳ'];
  const BANNERS_LOWER = ['Chính Hồng Kỳ', 'Tương Bạch Kỳ', 'Tương Hồng Kỳ', 'Chính Lam Kỳ', 'Tương Lam Kỳ'];
  const BANNERS_BAOYI = ['Bao Y Chính Hoàng Kỳ', 'Bao Y Tương Hoàng Kỳ', 'Bao Y Chính Bạch Kỳ'];

  const RANK_COLOR_RULES = [
    { rank: 'Hoàng hậu',      color: 'Minh Hoàng', hex: '#FACC15' },
    { rank: 'Hoàng quý phi',  color: 'Kim Hoàng',  hex: '#F59E0B' },
    { rank: 'Quý phi',        color: 'Hương Sắc',  hex: '#D97706' },
    { rank: 'Phi',            color: 'Hương Sắc',  hex: '#EA580C' },
    { rank: 'Tần',            color: 'Hồng Lựu',   hex: '#E11D48' },
    { rank: 'Quý nhân',       color: 'Thanh Lam',  hex: '#2563EB' },
    { rank: 'Thường tại',     color: 'Lục Trúc',   hex: '#16A34A' },
    { rank: 'Đáp ứng',        color: 'Tố Nhã',     hex: '#64748B' }
  ];

  const SUMMER_SPOTS = [
    { id: 'chengde_main', x: 310, y: 270, icon: '🏯', name: 'Chính Cung Thừa Đức', sub: 'Đạm Bạc Kính Thành Điện', bonus: 'Uy vọng & Sủng ái' },
    { id: 'yanyu_lou',    x: 610, y: 235, icon: '🌸', name: 'Yên Vũ Lâu Hồ Sen',    sub: 'Du thuyền thưởng hoa',    bonus: 'Sủng ái & Hòa khí' },
    { id: 'jinshan',      x: 895, y: 280, icon: '⛰️', name: 'Kim Sơn Thượng Đỉnh',  sub: 'Ngắm mây non Thừa Đức',   bonus: 'Thánh tâm & Phúc khí' },
    { id: 'mulan_camp',   x: 455, y: 505, icon: '🏹', name: 'Bãi Săn Mộc Lan',      sub: 'Thu điền duyệt võ',       bonus: 'Quân sự & Kỵ xạ' },
    { id: 'hot_spring',   x: 825, y: 515, icon: '♨️', name: 'Suối Khoáng Hành Cung', sub: 'Dưỡng nhan tĩnh tâm',    bonus: 'Sức khỏe & Nhan sắc' }
  ];

  let extMapState = { s: 0.56, x: 0, y: 0 };
  let extMapCtrl = null;
  let extSelectedSpotId = 'chengde_main';
  let extSelectedTripIds = [];

  function ensureExtState() {
    const b = B();
    const st = b.getState ? b.getState() : null;
    if (!st) return null;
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

    const consorts = b.getConsorts ? b.getConsorts(true) : [];
    consorts.forEach((c) => {
      if (!c.bannerName) {
        const pw = c.power || 60;
        if (pw >= 82) { c.bannerTier = 'upper'; c.bannerName = b.rand(BANNERS_UPPER); }
        else if (pw >= 62) { c.bannerTier = 'lower'; c.bannerName = b.rand(BANNERS_LOWER); }
        else { c.bannerTier = 'baoyi'; c.bannerName = b.rand(BANNERS_BAOYI); }
      }
      if (!c.bannerTier) {
        c.bannerTier = BANNERS_UPPER.includes(c.bannerName) ? 'upper' : (BANNERS_BAOYI.includes(c.bannerName) ? 'baoyi' : 'lower');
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
    const names = (b.getFemaleNames && b.getFemaleNames()) || ['Xuân Đào', 'Thu Thủy', 'Thanh Mai', 'Bích Ngọc', 'Hương Lan'];
    const given = b.rand ? b.rand(names) : 'Thanh Mai';
    const clan = b.isVN && b.isVN() ? b.rand(['Nguyễn Thị', 'Trần Thị', 'Lê Thị', 'Phạm Thị', 'Vũ Thị']) : b.rand(['Ngụy Thị', 'Lý Thị', 'Trần Thị', 'Lưu Thị', 'Vương Thị', 'Tô Thị']);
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
      bannerName: b.rand ? b.rand(BANNERS_BAOYI) : 'Bao Y Chính Hoàng Kỳ',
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

  function elevateClanName(clan) {
    const raw = String(clan || '').trim();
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

    const autoOn = (key) => Boolean(b.isAutoFeatureOn && b.isAutoFeatureOn(key));
    const consorts = b.getConsorts ? b.getConsorts(true) : [];
    const dowagers = b.getDowagers ? b.getDowagers() : [];
    const empress = b.getEmpress ? b.getEmpress() : null;

    consorts.forEach(c => {
      if (c.cardSuspendedUntilYear && st.year >= c.cardSuspendedUntilYear) {
        c.cardSuspendedUntilYear = 0;
        addExtLog(`🎴 Đã hết hạn triệt bài, khôi phục thẻ xanh Kính Sự Phòng cho ${c.rank} ${c.name}.`);
      }
    });
    if (isAuto && autoOn('autoKinhSuRules')) {
      const suspOld = consorts.find(c => isCardSuspended(c) && (c.favor || 0) >= 65);
      if (suspOld) {
        suspOld.cardSuspendedUntilYear = 0;
        addExtLog(`🎴 Tự quản Kính Sự Phòng: Khai ân khôi phục thẻ xanh cho ${suspOld.rank} ${suspOld.given}.`);
      }
    }

    consorts.forEach(c => {
      const _rLen = ((b.getConsortRanks && b.getConsortRanks()) || []).length; if (c.rank === 'Hoàng hậu' || getRankIdx(c) >= Math.max(5, _rLen - 2)) { c.nvpCut = false; return; }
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
          const newClan = elevateClanName(cand.clan);
          const newBanner = b.rand(BANNERS_UPPER);
          cand.clan = newClan;
          cand.name = b.fmtFemale ? b.fmtFemale(newClan, cand.given) : `${newClan} (${cand.given})`;
          cand.bannerTier = 'upper';
          cand.bannerName = newBanner;
          cand.power = b.clamp((cand.power || 60) + 18);
          cand.prestige = b.clamp((cand.prestige || 60) + 10);
          addExtLog(`🚩 Tự hạ chỉ Đài Kỳ! Nâng ${cand.name} lên ${newBanner} (+18 Thế lực).`);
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
          const spot = b.rand(SUMMER_SPOTS);
          elig.forEach(c => { c.favor = b.clamp((c.favor || 60) + 10); });
          st.prestige = b.clamp((st.prestige || 70) + 5);
          addExtLog(`🏕️ Tự khởi giá ${spot.name} cùng ${elig.map(x => x.given).join(', ')} (+10 Sủng ái, +5 Uy vọng).`);
        }
      }
    }
  }

  function buildSummerResortSvg() {
    const pine = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
      <rect x="-2" y="0" width="4" height="10" fill="#5C3A21"/>
      <polygon points="0,-24 -13,-6 13,-6" fill="#1E5631"/>
      <polygon points="0,-16 -15,2 15,2" fill="#2E7D32"/>
    </g>`;
    const pavilion = (x, y, title) => `<g transform="translate(${x},${y})">
      <ellipse cx="0" cy="24" rx="44" ry="12" fill="#000" opacity="0.16"/>
      <rect x="-32" y="-4" width="64" height="24" rx="4" fill="#991B1B" stroke="#FACC15" stroke-width="2"/>
      <path d="M-44,-2 Q0,-34 44,-2 Z" fill="#C98A1A" stroke="#FEF08A" stroke-width="2"/>
      <path d="M-30,-16 Q0,-40 30,-16 Z" fill="#A16207" stroke="#FEF08A" stroke-width="1.6"/>
      <text x="0" y="38" text-anchor="middle" font-family="Georgia,serif" font-size="11" font-weight="800" fill="#5C1010">${title}</text>
    </g>`;

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1180 680" width="1180" height="680" style="position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;">
      <defs>
        <linearGradient id="srSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#D7EED6"/>
          <stop offset="50%" stop-color="#B9DEB6"/>
          <stop offset="100%" stop-color="#9AC998"/>
        </linearGradient>
        <linearGradient id="srLake" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#38BDF8"/>
          <stop offset="55%" stop-color="#0EA5E9"/>
          <stop offset="100%" stop-color="#0369A1"/>
        </linearGradient>
      </defs>
      <rect width="1180" height="680" fill="url(#srSky)"/>
      <path d="M0,180 Q140,40 300,150 T620,120 T940,145 T1180,95 L1180,0 L0,0 Z" fill="#5C8D64" opacity="0.55"/>
      <path d="M0,210 Q210,105 420,175 T840,150 T1180,165 L1180,220 L0,220 Z" fill="#6DA372" opacity="0.45"/>
      <path d="M470,190 C540,140 740,145 815,215 C875,270 845,355 755,380 C650,410 500,385 455,315 C425,268 430,220 470,190 Z" fill="url(#srLake)" stroke="#E0F2FE" stroke-width="5"/>
      <g fill="#F472B6" stroke="#FDF2F8" stroke-width="1">
        <circle cx="560" cy="285" r="7"/><circle cx="660" cy="315" r="8"/><circle cx="745" cy="275" r="7"/><circle cx="620" cy="220" r="6"/>
      </g>
      <ellipse cx="450" cy="510" rx="235" ry="110" fill="#B5D688" stroke="#84A955" stroke-width="3" stroke-dasharray="10 6"/>
      <ellipse cx="835" cy="515" rx="115" ry="62" fill="#7DD3FC" stroke="#BAE6FD" stroke-width="4"/>
      <ellipse cx="835" cy="515" rx="78" ry="38" fill="#E0F2FE" opacity="0.55"/>
      <path d="M310,285 Q460,260 610,250 T895,285 M310,285 Q380,400 455,505 M610,250 Q730,390 825,515" fill="none" stroke="#E7D5B4" stroke-width="14" stroke-linecap="round" opacity="0.88"/>
      <path d="M310,285 Q460,260 610,250 T895,285 M310,285 Q380,400 455,505 M610,250 Q730,390 825,515" fill="none" stroke="#B58724" stroke-width="2" stroke-dasharray="8 8" opacity="0.7"/>
      ${pavilion(310, 250, 'TỴ THỬ SƠN TRANG')}
      ${pavilion(610, 220, 'YÊN VŨ LÂU')}
      ${pavilion(895, 260, 'KIM SƠN ĐÌNH')}
      ${pine(115, 220, 1.2)}${pine(165, 265, 1.0)}${pine(125, 420, 1.15)}${pine(195, 550, 1.25)}
      ${pine(1045, 210, 1.2)}${pine(1085, 340, 1.1)}${pine(1030, 490, 1.2)}${pine(975, 580, 1.0)}
      ${pine(360, 145, 0.95)}${pine(775, 130, 1.0)}${pine(550, 430, 0.9)}
      <g transform="translate(655,275)"><g class="tour-boat-bob">
        <path d="M-28,4 Q0,15 28,4 L20,13 L-20,13 Z" fill="#991B1B" stroke="#FACC15" stroke-width="1.5"/>
        <rect x="-12" y="-6" width="24" height="10" rx="2" fill="#D97706" stroke="#FEF08A" stroke-width="1.1"/>
      </g></g>
      <g class="emp-cloud" opacity="0.6"><ellipse cx="210" cy="82" rx="44" ry="12" fill="#FFFDF8"/><ellipse cx="965" cy="76" rx="50" ry="13" fill="#FFFDF8"/></g>
      <rect x="355" y="18" width="470" height="36" rx="18" fill="#7F1D1D" stroke="#FACC15" stroke-width="2.2"/>
      <text x="590" y="41" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="800" fill="#FEF08A">🏕️ BẢN ĐỒ TỴ THỬ SƠN TRANG &amp; BÃI SĂN MỘC LAN</text>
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
      const empress = b.getEmpress ? b.getEmpress() : null;
      const dowagers = b.getDowagers ? b.getDowagers() : [];
      const consorts = b.getConsorts ? b.getConsorts(true) : [];
      const children = (b.getChildren ? b.getChildren() : []).filter(ch => ch.alive);

      const tabs = [
        { k: 'kinhsu',  l: '🎴 Kính Sự Phòng' },
        { k: 'foster',  l: '👶 Ký Dưỡng' },
        { k: 'banner',  l: '🚩 Đài Kỳ' },
        { k: 'nvp',     l: '🏮 Nội Vụ' },
        { k: 'summer',  l: '🏕️ Thừa Đức' }
      ];

      let bodyHtml = '';

      if (curTab === 'kinhsu') {
        if (!consorts.some(c => c.id === selectedCardConsortId)) {
          selectedCardConsortId = (consorts[0] && consorts[0].id) || '';
        }
        const curC = consorts.find(c => c.id === selectedCardConsortId) || null;
        const suspended = curC ? isCardSuspended(curC) : false;

        const _ksBannerSvg = `<svg viewBox="0 0 600 96" class="w-full rounded-xl border-2 border-[#C9A24B]" style="display:block;background:linear-gradient(180deg,#5C1010 0%,#330707 100%);">
          <rect x="36" y="48" width="528" height="36" rx="10" fill="#7C2D12" stroke="#FACC15" stroke-width="2"/>
          <g transform="translate(110,44)"><rect x="-16" y="-20" width="32" height="44" rx="4" fill="#FFF7DF" stroke="#15803D" stroke-width="2"/><rect x="-16" y="-20" width="32" height="11" rx="3" fill="#15803D"/><text x="0" y="10" text-anchor="middle" font-size="10" font-weight="800" fill="#7F1D1D">LỤC</text></g>
          <g transform="translate(160,44)"><rect x="-16" y="-20" width="32" height="44" rx="4" fill="#FFF7DF" stroke="#15803D" stroke-width="2"/><rect x="-16" y="-20" width="32" height="11" rx="3" fill="#15803D"/><text x="0" y="10" text-anchor="middle" font-size="10" font-weight="800" fill="#7F1D1D">ĐẦU</text></g>
          <g transform="translate(210,44)"><rect x="-16" y="-20" width="32" height="44" rx="4" fill="#FFF7DF" stroke="#15803D" stroke-width="2"/><rect x="-16" y="-20" width="32" height="11" rx="3" fill="#15803D"/><text x="0" y="10" text-anchor="middle" font-size="10" font-weight="800" fill="#7F1D1D">BÀI</text></g>
          <text x="410" y="42" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="800" fill="#FEF08A">🎴 KÍNH SỰ PHÒNG</text>
          <text x="410" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FDE68A">Khay Lục Đầu Bài • Treo Bài • Sổ Thị Tẩm</text>
        </svg>`;
        bodyHtml = `
          <div class="space-y-3">
            ${_ksBannerSvg}
            ${consorts.length === 0 ? '<div class="royal-section-card text-center py-6 text-xs text-[#765840]">Hậu cung chưa có phi tần nào.</div>' : `
              <div class="royal-section-card">
                <div class="royal-sec-head">
                  <span class="font-royal font-extrabold text-xs sm:text-sm text-[#8B1E1E]">🎴 Khay Thẻ Xanh Kính Sự Phòng</span>
                  <span class="text-[10px] font-bold text-[#765840]">${consorts.length} vị</span>
                </div>
                <div data-keep-scroll="qr-grid-consorts" class="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[200px] overflow-y-auto pr-0.5">
                  ${consorts.map(c => {
                    const susp = isCardSuspended(c);
                    const isSel = c.id === selectedCardConsortId;
                    return `
                      <button type="button" data-qr-ks-pick="${c.id}" class="flex items-center gap-2 p-2 rounded-xl border text-left transition ${isSel ? 'border-2 border-[#8B1E1E] bg-[#FFF3DA]' : 'border-[#DFCFAF] bg-[#FAF5EB] hover:border-[#8B1E1E]'}">
                        <div class="portrait-box w-10 h-10 shrink-0">${b.generatePortraitSVG(c)}</div>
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
              </div>

              ${curC ? `
                <div class="royal-section-card border-[#C9A24B] space-y-3">
                  <div class="flex items-center gap-3">
                    <div class="portrait-box w-14 h-14 shrink-0">${b.generatePortraitSVG(curC)}</div>
                    <div class="min-w-0 flex-1 space-y-0.5">
                      <div class="font-royal font-extrabold text-sm text-[#8B1E1E] truncate">${b.escapeCloudHtml(curC.rank)} ${b.escapeCloudHtml(curC.name)}</div>
                      <div class="text-[11px] text-[#5C4634]">Gia tộc ${b.escapeCloudHtml(curC.clan)} • Sủng ái <strong>${curC.favor ?? 60}</strong>${curC.pregnant ? ' • 🤰 Mang thai' : ''}</div>
                      <div class="text-[10px] text-[#765840]">${curC.rank === 'Hoàng hậu' ? '👑 Đặc quyền Trung Cung: Lưu lại Dưỡng Tâm Điện tới sáng.' : '🌙 Luật Cuộn Chăn: Rời Dưỡng Tâm Điện trước canh năm.'}</div>
                    </div>
                  </div>
                  <div class="grid grid-cols-2 gap-2">
                    <button type="button" id="qr-btn-bed-keep" class="btn-primary py-2 px-2 rounded-xl text-[11px]" ${suspended || curC.confined ? 'disabled style="opacity:0.45"' : ''}>🟢 Thị Tẩm • Lệnh Lưu</button>
                    <button type="button" id="qr-btn-bed-nokeep" class="btn-gold py-2 px-2 rounded-xl text-[11px]" ${suspended || curC.confined ? 'disabled style="opacity:0.45"' : ''}>🔴 Thị Tẩm • Bất Lưu</button>
                  </div>
                  <div class="pt-2 border-t border-[#E8DAC0] flex flex-wrap items-center justify-between gap-2">
                    <span class="text-[11px] font-bold text-[#7A1818]">🚫 Triệt Lục Đầu Bài:</span>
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
          <div class="space-y-3">
            <div class="royal-section-card border-[#C9A24B] space-y-2.5">
              <div class="royal-sec-head">
                <span class="font-royal font-extrabold text-xs sm:text-sm text-[#8B1E1E]">👑 Lưỡng Cung Thái Hậu (${dowagers.length} vị)</span>
                ${dowagers.length >= 2 ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EFE3CE] text-[#7A1818] border border-[#C9A24B]">Hòa khí: ${ext.dualDowagerHarmony}%</span>` : ''}
              </div>
              ${dowagers.length === 0 ? '<div class="text-[11px] text-[#765840]">Chưa có Hoàng Thái Hậu. Khi Hoàng tử ký dưỡng lên ngôi, cả Dưỡng mẫu và Sinh mẫu sẽ đồng tôn Lưỡng Cung Thái Hậu.</div>' : `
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
                ${dowagers.length >= 2 ? `<button type="button" id="qr-btn-dual-harmony" class="btn-gold w-full py-2 rounded-xl text-[11px]">🍵 Dâng Trà Hòa Giải Lưỡng Cung (-35💰 • +12 Hòa khí)</button>` : ''}
              `}
            </div>

            <div class="royal-section-card space-y-2.5">
              <div class="royal-sec-head">
                <span class="font-royal font-extrabold text-xs sm:text-sm text-[#8B1E1E]">👶 Ký Dưỡng Hoàng Tử &amp; Công Chúa</span>
                <span class="text-[10px] font-bold text-[#765840]">Dưới bậc Tần không tự nuôi con</span>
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
                    <div class="rounded-xl bg-[#FAF5EB] border border-[#DFCFAF] p-2.5 space-y-2">
                      <div class="text-xs font-bold text-[#8B1E1E]">
                        ${b.escapeCloudHtml(curKid.rank)} ${b.escapeCloudHtml(curKid.name)} • Dưỡng mẫu: <strong>${fm ? `${b.escapeCloudHtml(fm.rank)} ${b.escapeCloudHtml(fm.given)}` : 'Chưa ký dưỡng'}</strong>
                      </div>
                      <div class="flex flex-wrap gap-1.5">
                        ${fosterPool.length ? fosterPool.map(m => `
                          <button type="button" data-qr-set-foster="${m.id}" class="px-2.5 py-1 rounded-lg text-[10.5px] font-bold border ${curKid.fosterMotherId === m.id ? 'bg-[#8B1E1E] text-[#FFEBA8] border-[#C9A24B]' : 'bg-white text-[#3A2618] border-[#D5BF94] hover:border-[#8B1E1E]'}">
                            ${b.escapeCloudHtml(m.rank)} ${b.escapeCloudHtml(m.given)}
                          </button>
                        `).join('') : '<span class="text-[10.5px] text-[#765840]">Chưa có phi tần bậc Phi trở lên hoặc Thái Hậu.</span>'}
                      </div>
                      ${fm ? `
                        <div class="grid grid-cols-2 gap-2 pt-1">
                          <button type="button" id="qr-btn-visit-mom" class="btn-gold py-1.5 px-2 rounded-lg text-[10.5px]">💐 Ban Sinh mẫu thăm con</button>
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
          <text x="300" y="24" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="800" fill="#FEF08A">🚩 BÁT KỲ CỜ HIỆU • ĐÀI KỲ THƯỢNG TAM KỲ</text>
          ${_banColors.map((col, idx) => `<g transform="translate(${78 + idx * 64},42)"><line x1="0" y1="0" x2="0" y2="38" stroke="#FEF08A" stroke-width="2"/><polygon class="tour-lantern-sway" points="0,2 34,12 0,24" fill="${col}" stroke="${idx===0||idx===4||idx===5||idx===7?'#991B1B':'#FACC15'}" stroke-width="1.6"/></g>`).join('')}
        </svg>`;
        bodyHtml = `
          <div class="space-y-3">
            ${_banSvg}
            ${consorts.length === 0 ? '<div class="royal-section-card text-center py-6 text-xs text-[#765840]">Hậu cung chưa có phi tần nào.</div>' : `
              <div class="royal-section-card">
                <div class="royal-sec-head">
                  <span class="font-royal font-extrabold text-xs sm:text-sm text-[#8B1E1E]">🚩 Kỳ Tịch Bát Kỳ &amp; Ngoại Thích</span>
                  <span class="text-[10px] font-bold text-[#765840]">Thượng Tam Kỳ • Hạ Ngũ Kỳ • Bao Y</span>
                </div>
                <div data-keep-scroll="qr-grid-consorts" class="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[200px] overflow-y-auto pr-0.5">
                  ${consorts.map(c => {
                    const tierTag = c.bannerTier === 'upper'
                      ? '<span class="px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-400 text-[8.5px] font-extrabold">👑 Thượng Tam Kỳ</span>'
                      : (c.bannerTier === 'baoyi'
                        ? '<span class="px-1.5 py-0.5 rounded-full bg-slate-200 text-slate-700 text-[8.5px] font-bold">Bao Y</span>'
                        : '<span class="px-1.5 py-0.5 rounded-full bg-blue-50 text-blue-800 border border-blue-200 text-[8.5px] font-bold">Hạ Ngũ Kỳ</span>');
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
              </div>

              ${curB ? (() => {
                const canElevate = curB.bannerTier !== 'upper';
                const canVisitHome = getRankIdx(curB) >= 4 || (curB.childrenCount > 0);
                const visitedThisYear = curB.lastHomeVisitYear === st.year;
                return `
                  <div class="royal-section-card border-[#C9A24B] space-y-3">
                    <div class="flex items-center gap-3">
                      <div class="portrait-box w-14 h-14 shrink-0">${b.generatePortraitSVG(curB)}</div>
                      <div class="min-w-0 flex-1 space-y-0.5">
                        <div class="font-royal font-extrabold text-sm text-[#8B1E1E] truncate">${b.escapeCloudHtml(curB.rank)} ${b.escapeCloudHtml(curB.name)}</div>
                        <div class="text-[11px] text-[#5C4634]">Kỳ tịch: <strong>${b.escapeCloudHtml(curB.bannerName || 'Chính Lam Kỳ')}</strong> • Thế lực: <strong>${curB.power ?? 60}</strong></div>
                        ${canElevate ? `<div class="text-[10px] text-[#7A1818]">Đài Kỳ sẽ nâng thành: <strong>${b.escapeCloudHtml(elevateClanName(curB.clan))}</strong> (Thượng Tam Kỳ)</div>` : '<div class="text-[10px] text-emerald-700 font-bold">✨ Đã thuộc Thượng Tam Kỳ tôn quý</div>'}
                      </div>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <button type="button" id="qr-btn-elevate-banner" class="btn-primary py-2 px-2.5 rounded-xl text-[11px]" ${!canElevate ? 'disabled style="opacity:0.45"' : ''}>🚩 Hạ Chỉ Đài Kỳ (-60💰 • +18 Thế lực)</button>
                      <button type="button" id="qr-btn-home-visit" class="btn-gold py-2 px-2.5 rounded-xl text-[11px]" ${(!canVisitHome || visitedThisYear) ? 'disabled style="opacity:0.45"' : ''}>🏡 Tỉnh Thân Đón Mẹ (-45💰)${visitedThisYear ? ' • Đã thăm' : (!canVisitHome ? ' • Cần bậc Phi' : '')}</button>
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

        const _nvpSvg = `<svg viewBox="0 0 600 94" class="w-full rounded-xl border-2 border-[#C9A24B]" style="display:block;background:linear-gradient(180deg,#3F120C 0%,#1F0805 100%);">
          <g transform="translate(88,58)">
            <ellipse cx="0" cy="10" rx="28" ry="10" fill="#78350F" stroke="#FACC15" stroke-width="1.8"/>
            <path class="bh-flame" d="M-14,6 Q-6,-14 0,2 Q8,-18 14,6 Z" fill="#F97316"/>
            <path class="bh-flame" d="M-7,6 Q0,-8 7,6 Z" fill="#FDE047"/>
          </g>
          <text x="330" y="38" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="800" fill="#FEF08A">🏮 NỘI VỤ PHỦ • THAN SƯỞI &amp; PHẠM CHẾ</text>
          <text x="330" y="62" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FDE68A">Cắt xén: ${cutList.length} • Phạm chế màu: ${vioList.length} • Phóng cung 25 tuổi</text>
        </svg>`;
        bodyHtml = `
          <div class="space-y-3">
            ${_nvpSvg}
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="royal-section-card space-y-2">
                <div class="royal-sec-head"><span class="font-royal font-extrabold text-xs text-[#8B1E1E]">🥶 Nội Vụ Phủ Cắt Xén (${cutList.length})</span></div>
                ${cutList.length === 0 ? '<div class="text-[11px] text-emerald-700">✨ Không có phi tần bị cắt xén than sưởi.</div>' : cutList.map(c => `
                  <div class="flex items-center justify-between gap-2 p-2 rounded-lg bg-[#FEF2F2] border border-red-200 text-[10.5px]">
                    <span class="font-bold text-[#7F1D1D] truncate">${b.escapeCloudHtml(c.rank)} ${b.escapeCloudHtml(c.given)}</span>
                    <div class="flex gap-1 shrink-0">
                      <button type="button" data-qr-nvp-fix="${c.id}" class="btn-gold px-2 py-1 rounded text-[9.5px]">⚖️ Chấn chỉnh</button>
                      <button type="button" data-qr-nvp-bribe="${c.id}" class="btn-soft px-2 py-1 rounded text-[9.5px]">💰 20</button>
                    </div>
                  </div>
                `).join('')}
              </div>

              <div class="royal-section-card space-y-2">
                <div class="royal-sec-head"><span class="font-royal font-extrabold text-xs text-[#8B1E1E]">👘 Phạm Chế Màu Sắc (${vioList.length})</span></div>
                ${vioList.length === 0 ? '<div class="text-[11px] text-emerald-700">✨ Toàn lục cung tuân thủ quy chế màu sắc.</div>' : vioList.map(c => `
                  <div class="flex items-center justify-between gap-2 p-2 rounded-lg bg-[#FFF8EB] border border-amber-300 text-[10.5px]">
                    <span class="truncate"><strong>${b.escapeCloudHtml(c.given)}</strong> mặc <em>${b.escapeCloudHtml(c.colorViolation)}</em></span>
                    <div class="flex gap-1 shrink-0">
                      <button type="button" data-qr-vio-punish="${c.id}" class="btn-danger px-2 py-1 rounded text-[9.5px]">⚖️ Phạt</button>
                      <button type="button" data-qr-vio-forgive="${c.id}" class="btn-soft px-2 py-1 rounded text-[9.5px]">🕊️ Tha</button>
                    </div>
                  </div>
                `).join('')}
                <div class="flex flex-wrap gap-1 pt-1.5 border-t border-[#EFE3CE]">
                  ${(() => { const rk = (b.getConsortRanks && b.getConsortRanks()) || []; const top4 = rk.slice(-4).reverse(); const cols = [{ c: 'Minh Hoàng', h: '#FACC15' }, { c: 'Kim Hoàng', h: '#F59E0B' }, { c: 'Hương Sắc', h: '#D97706' }, { c: 'Chu Sa', h: '#E11D48' }]; return top4.map((rn, idx) => `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FAF4E8] border border-[#D9C9A8] text-[9px] font-semibold"><span style="width:7px;height:7px;border-radius:999px;background:${cols[idx].h};display:inline-block;"></span>${b.escapeCloudHtml(rn)}: ${cols[idx].c}</span>`).join(''); })()}
                </div>
              </div>
            </div>

            <div class="royal-section-card border-[#C9A24B] space-y-2.5">
              <div class="royal-sec-head">
                <span class="font-royal font-extrabold text-xs sm:text-sm text-[#8B1E1E]">🌸 Cung Nữ Nội Đình • Quan Nữ Tử &amp; Phóng Cung 25t</span>
                <button type="button" id="qr-btn-refresh-maids" class="btn-soft px-2.5 py-1 rounded-lg text-[10px]">🔄 Tuyển thêm</button>
              </div>
              <div data-keep-scroll="qr-grid-maids" class="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[220px] overflow-y-auto pr-0.5">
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
                      <button type="button" data-qr-promote-maid="${m.id}" class="btn-primary px-2 py-1 rounded-lg text-[9.5px]">🌸 Quan Nữ Tử</button>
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
        const curSpot = SUMMER_SPOTS.find(s => s.id === extSelectedSpotId) || SUMMER_SPOTS[0];
        const tripEligible = consorts.filter(c => !c.confined && !c.inPrison);
        extSelectedTripIds = extSelectedTripIds.filter(id => tripEligible.some(c => c.id === id));
        if (!extSelectedTripIds.length && tripEligible.length) {
          extSelectedTripIds = tripEligible.slice(0, Math.min(3, tripEligible.length)).map(c => c.id);
        }
        const canSummerThisYear = ext.lastSummerYear !== st.year;
        const canSilkThisYear = ext.lastSilkRiteYear !== st.year;
        const kunningDone = Boolean(ext.kunningWeddingDoneByReign[st.reign]);

        bodyHtml = `
          <div class="space-y-3 pb-3">
            <div class="royal-section-card space-y-2">
              <div class="flex flex-wrap items-center justify-between gap-1.5">
                <div class="text-xs font-extrabold text-[#8B1E1E] truncate">📍 ${b.escapeCloudHtml(curSpot.name)} • <span class="font-semibold text-[#5C4634]">${b.escapeCloudHtml(curSpot.sub)}</span></div>
                <div class="flex items-center gap-1 shrink-0">
                  <button id="qr-sr-zout" type="button" class="btn-soft px-2 py-0.5 rounded-lg text-xs">−</button>
                  <span id="qr-sr-zlbl" class="text-[10.5px] font-bold text-[#8B1E1E] min-w-[34px] text-center">56%</span>
                  <button id="qr-sr-zin" type="button" class="btn-soft px-2 py-0.5 rounded-lg text-xs">+</button>
                  <button id="qr-sr-zrst" type="button" class="btn-gold px-2 py-0.5 rounded-lg text-[10px]">Đặt lại</button>
                </div>
              </div>
              <div id="qr-sr-vp" class="tree-viewport" style="height:245px;min-height:245px;max-height:300px;">
                <div id="qr-sr-cv" class="tour-map-canvas" style="width:1180px;height:680px;">
                  ${buildSummerResortSvg()}
                  ${SUMMER_SPOTS.map(s => `
                    <button type="button" class="tour-spot-btn ${s.id === extSelectedSpotId ? 'selected' : ''}" style="left:${s.x}px; top:${s.y}px;" data-qr-spot="${s.id}">
                      <div class="text-base leading-none">${s.icon}</div>
                      <div class="text-[10px] font-extrabold text-[#8B1E1E] whitespace-nowrap">${b.escapeCloudHtml(s.name)}</div>
                      <div class="text-[8.5px] text-[#5C4634] whitespace-nowrap">${b.escapeCloudHtml(s.bonus)}</div>
                    </button>
                  `).join('')}
                </div>
              </div>
            </div>

            <div class="royal-section-card border-[#C9A24B] space-y-2.5">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="font-royal font-extrabold text-xs sm:text-sm text-[#8B1E1E]">🏕️ Chọn 1–5 Phi Tần Theo Giá (${extSelectedTripIds.length}/5)</div>
                <button type="button" id="qr-btn-go-summer" class="btn-primary px-3 py-1.5 rounded-xl text-[11px]" ${(!canSummerThisYear || !extSelectedTripIds.length) ? 'disabled style="opacity:0.45"' : ''}>
                  ${canSummerThisYear ? '🐎 Khởi Giá (-55💰)' : '✓ Đã du hành năm nay'}
                </button>
              </div>
              <div class="flex flex-wrap gap-1.5">
                ${tripEligible.map(c => {
                  const picked = extSelectedTripIds.includes(c.id);
                  return `<button type="button" data-qr-trip-pick="${c.id}" class="px-2.5 py-1 rounded-lg text-[10.5px] font-bold border ${picked ? 'bg-[#8B1E1E] text-[#FFEBA8] border-[#C9A24B]' : 'bg-[#FAF5EB] text-[#3A2618] border-[#DFCFAF]'}">${picked ? '✓ ' : ''}${b.escapeCloudHtml(c.rank)} ${b.escapeCloudHtml(c.given)}</button>`;
                }).join('')}
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="royal-section-card bg-[#FFFBF0] flex items-center justify-between gap-2.5">
                <div class="min-w-0 space-y-0.5">
                  <div class="text-xs font-extrabold text-[#166534]">🌿 Lễ Thân Tàm (Mùa Xuân)</div>
                  <div class="text-[10.5px] text-[#5C4634]">Hoàng hậu dẫn lục cung hái dâu tế Tàm Thần (+90💰, +8 Uy vọng).</div>
                </div>
                <button type="button" id="qr-btn-silk-rite" class="btn-gold px-3 py-2 rounded-xl text-[11px] shrink-0" ${(!empress || !canSilkThisYear) ? 'disabled style="opacity:0.45"' : ''}>${!empress ? 'Cần Hậu' : (canSilkThisYear ? '🌿 Hành lễ' : '✓ Đã lễ')}</button>
              </div>

              <div class="royal-section-card bg-[#FEF5F5] border-[#C9A24B] flex items-center justify-between gap-2.5">
                <div class="min-w-0 space-y-0.5">
                  <div class="text-xs font-extrabold text-[#8B1E1E]">🏮 Đại Hôn Khôn Ninh Cung</div>
                  <div class="text-[10.5px] text-[#5C4634]">Đặc quyền Nguyên Hậu đi qua Đại Thanh Môn &amp; hợp cẩn 3 đêm (-80💰).</div>
                </div>
                <button type="button" id="qr-btn-kunning" class="btn-primary px-3 py-2 rounded-xl text-[11px] shrink-0" ${(!empress || kunningDone) ? 'disabled style="opacity:0.45"' : ''}>${!empress ? 'Cần Hậu' : (kunningDone ? '✓ Đã cử lễ' : '🏮 Cử đại hôn')}</button>
              </div>
            </div>
          </div>
        `;
      }

      b.openModal(
        '📜 Điển Chế & Quy Tắc Hậu Cung',
        `
          <div class="royal-tabbar" role="tablist">
            ${tabs.map(t => `<button type="button" data-qr-tab="${t.k}" class="royal-tab ${curTab === t.k ? 'active' : ''}">${t.l}</button>`).join('')}
          </div>
          <div>${bodyHtml}</div>
        `,
        'qing_rules_hub'
      );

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
        if (!keepMapPos) requestAnimationFrame(() => ctl.center());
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
          b.executeBedchamberForConsort(c, { mode: 'Kính Sự Phòng • Lệnh Lưu', blockPregnancy: false });
          b.saveGame(); b.renderAll(); renderHub(true);
        }
      });
      document.getElementById('qr-btn-bed-nokeep')?.addEventListener('click', () => {
        const c = b.getChar(selectedCardConsortId);
        if (!c || isCardSuspended(c) || c.confined) return;
        if (b.executeBedchamberForConsort) {
          b.executeBedchamberForConsort(c, { mode: 'Kính Sự Phòng • Lệnh Bất Lưu', blockPregnancy: true });
          addExtLog(`🔴 Lệnh Bất Lưu: Tổng quản Kính Sự Phòng ấn huyệt tránh thai cho ${c.rank} ${c.given} sau đêm thị tẩm.`);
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
            title: 'Triệt Lục Đầu Bài',
            message: `Gỡ thẻ bài xanh của <strong>${b.escapeCloudHtml(c.rank)} ${b.escapeCloudHtml(c.name)}</strong> khỏi khay Kính Sự Phòng trong <strong>${yrs} năm</strong>?`,
            subtext: 'Trong thời gian bị triệt bài, phi tần vẫn đi thỉnh an nhưng không thể được lật thẻ thị tẩm.',
            confirmText: `🚫 Gỡ thẻ ${yrs} năm`,
            cancelText: 'Hủy bỏ',
            danger: true
          });
          if (!ok) return;
          c.cardSuspendedUntilYear = (st.year || 1) + yrs;
          c.favor = b.clamp((c.favor || 50) - 8);
          b.ensureHistory(c);
          c.history.push(`Năm ${st.year}: Bị Hoàng thượng triệt lục đầu bài ${yrs} năm.`);
          addExtLog(`🚫 Triệt Lục Đầu Bài: Gỡ thẻ bài thị tẩm của ${c.rank} ${c.name} trong ${yrs} năm!`);
          b.showToast(`🚫 Đã gỡ thẻ bài của ${c.given} trong ${yrs} năm!`, true);
          b.saveGame(); b.renderAll(); renderHub(true);
        });
      });
      document.getElementById('qr-btn-card-restore')?.addEventListener('click', () => {
        const c = b.getChar(selectedCardConsortId);
        if (!c) return;
        c.cardSuspendedUntilYear = 0;
        addExtLog(`✅ Hoàng thượng khai ân khôi phục thẻ xanh Kính Sự Phòng cho ${c.rank} ${c.name}.`);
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
        const newClan = elevateClanName(c.clan);
        const newBanner = b.rand(BANNERS_UPPER);
        const ok = await b.showRoyalConfirmModal({
          icon: '🚩',
          title: 'Hạ Chỉ Đài Kỳ Thượng Tam Kỳ',
          message: `Nâng gia tộc của <strong>${b.escapeCloudHtml(c.rank)} ${b.escapeCloudHtml(c.name)}</strong> lên <strong>${newBanner}</strong> và đổi họ thành <strong>${b.escapeCloudHtml(newClan)}</strong>?`,
          subtext: 'Tiêu hao 60💰 • Gia tăng +18 Thế lực, +10 Uy vọng, +8 Sủng ái.',
          confirmText: '🚩 Hạ chỉ Đài Kỳ',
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
        c.history.push(`Năm ${st.year}: Được Hoàng thượng hạ chỉ Đài Kỳ lên ${newBanner}, đổi họ thành ${newClan}.`);
        addExtLog(`🚩 Thánh chỉ Đài Kỳ! Nâng tộc ${c.name} lên ${newBanner} (+18 Thế lực, +10 Uy vọng)!`);
        b.showToast(`🚩 Đã Đài Kỳ cho ${c.given} lên ${newBanner}!`, true);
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
            title: 'Nâng Cung Nữ Thành Quan Nữ Tử',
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
            history: [`Năm ${st.year}: Xuất thân cung nữ Nội Đình, được Hoàng thượng đặc cách nâng làm ${firstRank} (Quan Nữ Tử).`]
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
        const spot = SUMMER_SPOTS.find(s => s.id === extSelectedSpotId) || SUMMER_SPOTS[0];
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
          title: 'Đại Hôn Khôn Ninh Cung (Đặc Quyền Nguyên Hậu)',
          message: `Cử hành Đại Hôn rước kiệu phượng cho Nguyên Hậu <strong>${b.escapeCloudHtml(empress.name)}</strong> đi qua <strong>Đại Thanh Môn</strong> &amp; hợp cẩn 3 đêm tại <strong>Khôn Ninh Cung</strong>?`,
          subtext: 'Chỉ Nguyên Hậu đầu tiên của mỗi triều mới có đặc quyền này (-80💰 • +20 Uy vọng Hoàng hậu • +15 Uy vọng Triều đình • +10 Dân tâm).',
          confirmText: '🏮 Cử Đại Hôn Khôn Ninh Cung',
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
        empress.history.push(`Năm ${st.year}: Đặc quyền Nguyên Hậu — rước kiệu qua Đại Thanh Môn, cử Đại Hôn 3 đêm tại Khôn Ninh Cung.`);
        addExtLog(`🏮 Đại Hôn Khôn Ninh Cung! Nguyên Hậu ${empress.name} rước phượng liễn qua Đại Thanh Môn, thiên hạ chung vui (+15 Uy vọng, +10 Dân tâm)!`);
        b.showToast(`🏮 Đại Hôn Khôn Ninh Cung của Nguyên Hậu ${empress.given} viên mãn!`, true);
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
    version: '3.0',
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
// HỆ THỐNG ĐẾ VƯƠNG TRỊ QUỐC: DƯỠNG TÂM ĐIỆN (HTGP_EMP v2.0 — MINH HỌA SVG & BẢN ĐỒ)
// 1. Long Án Ngự Phê (Minh họa Long Án + Chân dung quan dâng sớ + Ấn son Animation)
// 2. Ty Mật Vụ Cẩm Y Vệ (Bản Đồ Kinh Thành Thu Phóng + Chân dung phủ đệ + Radar)
// 3. Long Thể & 4 Phong Cách (Cảnh Tu Dưỡng SVG động + Chân dung Hoàng Đế hào quang)
// 4. Đại Công Trình Thịnh Thế (Bản Đồ 4 Kỳ Quan Thu Phóng nâng cấp theo tiến độ)
// 5. Chính Đại Quang Minh (Minh họa Điện Càn Thanh + Hộp Mật Chiếu + Chân dung Hoàng Tử)
// ============================================================================
(function () {
  'use strict';

  const B = () => window.HTGP_BRIDGE || {};

  const MEMORIAL_TEMPLATES = [
    {
      title: 'Tu Sửa Đê Điều Mùa Lũ',
      region: 'Hà Đạo',
      isFake: false,
      summary: 'Đê Đông rạn nứt — xin 55💰 gia cố giữ mùa màng.',
      approveFx: { treasury: -55, morale: 10, prestige: 4 },
      rejectFx:  { morale: -8 },
      msgApprove: 'Đê vững mùa bội thu (+10🙏, +4👑)',
      msgReject:  'Ruộng ngập nhẹ (-8🙏)'
    },
    {
      title: 'Báo Được Mùa Xin Giảm Thuế',
      region: 'Giang Nam',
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
      region: 'Tây Bắc',
      isFake: false,
      summary: 'Đông rét — xin 50💰 bổ sung áo bông & lương thảo.',
      approveFx: { treasury: -50, military: 9, prestige: 4 },
      rejectFx:  { military: -6 },
      msgApprove: 'Sĩ khí biên ải tăng cao (+9⚔️, +4👑)',
      msgReject:  'Thiếu quân nhu (-6⚔️)'
    },
    {
      title: 'Đàn Hặc Đồng Liêu Kho Muối',
      region: 'Kinh Kỳ',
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
      region: 'Lưỡng Hoài',
      isFake: false,
      summary: 'Mở kho dự trữ hạ giá muối & thu thuế phụ +75💰.',
      approveFx: { treasury: 75, morale: 8, prestige: 4 },
      rejectFx:  { morale: -6 },
      msgApprove: 'Giá ổn định, thu +75💰 (+8🙏)',
      msgReject:  'Giá muối tăng cao (-6🙏)'
    },
    {
      title: 'Xây Hành Cung Nghỉ Mát',
      region: 'Sơn Đông',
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

  const GRAND_PROJECTS = [
    { id: 'canal',   icon: '🌊', name: 'Kênh Vận Hà',    x: 295, y: 485, steps: 5, costPerStep: 110, buffText: '+65💰/năm vĩnh viễn' },
    { id: 'wall',    icon: '🧱', name: 'Trường Thành',   x: 335, y: 185, steps: 5, costPerStep: 120, buffText: '+4⚔️/năm & vững biên ải' },
    { id: 'library', icon: '📚', name: 'Tứ Khố Toàn Thư',x: 865, y: 215, steps: 4, costPerStep: 95,  buffText: '+6👑/năm & thêm hiền tài' },
    { id: 'garden',  icon: '🏯', name: 'Viên Minh Viên', x: 885, y: 490, steps: 5, costPerStep: 115, buffText: '+3 Sủng lục cung & -6 Sóng ngầm' }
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

  let monMapState = { s: 0.56, x: 0, y: 0 };
  let monMapCtrl = null;
  let spyMapState = { s: 0.54, x: 0, y: 0 };
  let spyMapCtrl = null;
  let lastCultMode = 'archery';
  let lastFundedId = '';

  function ensureEmpState() {
    const b = B();
    const st = b.getState ? b.getState() : null;
    if (!st) return null;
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
    GRAND_PROJECTS.forEach(gp => {
      if (!e.projects[gp.id]) e.projects[gp.id] = { progress: 0, done: false, doneYear: 0, doneReign: '' };
    });

    if (e.memorialsYear !== st.year || e.memorials.length === 0) {
      e.memorialsYear = st.year;
      const mins = (b.getMinisters && b.getMinisters()) || [];
      const shuffled = MEMORIAL_TEMPLATES.slice().sort(() => Math.random() - 0.5).slice(0, 4);
      e.memorials = shuffled.map((tpl, idx) => {
        const sender = mins.length ? mins[idx % mins.length] : null;
        return {
          id: `mem_${st.year}_${idx}`,
          title: tpl.title, region: tpl.region, summary: tpl.summary, clue: tpl.clue || '',
          isFake: Boolean(tpl.isFake),
          senderId: sender ? sender.id : '',
          senderName: sender ? `${sender.rank} ${sender.given || sender.name}` : `Tổng Đốc ${tpl.region}`,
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

  // ---- SVG 1: Bàn Long Án Hoàng Đế ----
  function buildDeskBannerSvg(sealText, palaceName) {
    return `<svg viewBox="0 0 600 120" class="w-full rounded-xl border-2 border-[#C9A24B]" style="display:block;background:linear-gradient(180deg,#5C1010 0%,#3A0909 100%);">
      <rect x="8" y="8" width="584" height="104" rx="8" fill="none" stroke="#D4A93F" stroke-width="1.5" opacity="0.6"/>
      <!-- Bàn Long Án gỗ trắc -->
      <rect x="30" y="76" width="540" height="30" rx="4" fill="#7C2D12" stroke="#F5D67F" stroke-width="1.8"/>
      <!-- Đôi nến son cháy bập bùng -->
      <g transform="translate(68,68)">
        <rect x="-5" y="-22" width="10" height="28" rx="2" fill="#DC2626" stroke="#FEF08A" stroke-width="1"/>
        <path class="bh-flame" d="M0,-36 Q6,-26 0,-22 Q-6,-26 0,-36 Z" fill="#FDE047"/>
      </g>
      <g transform="translate(532,68)">
        <rect x="-5" y="-22" width="10" height="28" rx="2" fill="#DC2626" stroke="#FEF08A" stroke-width="1"/>
        <path class="bh-flame" d="M0,-36 Q6,-26 0,-22 Q-6,-26 0,-36 Z" fill="#FDE047"/>
      </g>
      <!-- Ngọc Tỷ Rồng Vàng bên trái -->
      <g transform="translate(132,68)">
        <rect x="-18" y="-8" width="36" height="16" rx="3" fill="#EAB308" stroke="#FEF9C3" stroke-width="1.5"/>
        <path d="M-10,-8 Q0,-22 10,-8 Z" fill="#FACC15" stroke="#92400E" stroke-width="1.2"/>
        <text x="0" y="4" text-anchor="middle" font-size="8" font-weight="800" fill="#7F1D1D">NGỌC TỶ</text>
      </g>
      <!-- Nghiên mực & Bút son bên phải -->
      <g transform="translate(465,70)">
        <ellipse cx="0" cy="0" rx="22" ry="9" fill="#1C1917" stroke="#A8A29E" stroke-width="1.4"/>
        <ellipse cx="0" cy="-1" rx="14" ry="5" fill="#991B1B"/>
        <line x1="-18" y1="-16" x2="26" y2="-6" stroke="#B45309" stroke-width="3.2" stroke-linecap="round"/>
      </g>
      <!-- Hoành phi & Cuộn Sớ Trung Tâm -->
      <rect x="195" y="16" width="210" height="32" rx="16" fill="#7F1D1D" stroke="#FACC15" stroke-width="2"/>
      <text x="300" y="36" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="800" fill="#FEF08A">📜 LONG ÁN NGỰ PHÊ</text>
      <rect x="215" y="56" width="170" height="36" rx="4" fill="#FFF7DF" stroke="#B45309" stroke-width="1.8"/>
      <line x1="230" y1="68" x2="370" y2="68" stroke="#92400E" stroke-width="1.5" opacity="0.5"/>
      <line x1="230" y1="78" x2="345" y2="78" stroke="#92400E" stroke-width="1.5" opacity="0.5"/>
      ${sealText ? `<rect x="318" y="60" width="60" height="22" rx="3" fill="#FFF1F2" stroke="#DC2626" stroke-width="2"/><text x="348" y="75" text-anchor="middle" font-size="8.5" font-weight="900" fill="#B91C1C">${sealText}</text>` : ''}
    </svg>`;
  }

  // ---- SVG 2: Bản Đồ Mật Vụ Kinh Thành ----
  function buildSpyMapSvg(targets, e, selSpyId) {
    const lines = targets.slice(0, 6).map((t, idx) => {
      const sl = SPY_MAP_SLOTS[idx];
      const ev = (e.spyData[t.id] && e.spyData[t.id].evidence) || 0;
      const isSel = t.id === selSpyId;
      return `<line x1="590" y1="340" x2="${sl.x}" y2="${sl.y}" stroke="${ev >= 70 ? '#EF4444' : (isSel ? '#FACC15' : '#9CA3AF')}" stroke-width="${isSel || ev >= 70 ? 3.5 : 2}" stroke-dasharray="10 8" opacity="${isSel || ev > 0 ? 0.92 : 0.45}"/>`;
    }).join('');

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1180 680" width="1180" height="680" style="position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;">
      <defs>
        <radialGradient id="spyBg" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stop-color="#3F1D1D"/>
          <stop offset="100%" stop-color="#1A1210"/>
        </radialGradient>
      </defs>
      <rect width="1180" height="680" fill="url(#spyBg)"/>
      <!-- Lưới đường phố kinh thành đêm -->
      <g stroke="#574338" stroke-width="1.5" opacity="0.45">
        <path d="M0,185 H1180 M0,340 H1180 M0,545 H1180 M250,0 V680 M590,0 V680 M930,0 V680"/>
      </g>
      <!-- Vòng radar mật vụ trung tâm -->
      <circle cx="590" cy="340" r="145" fill="none" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="8 8" opacity="0.4"/>
      <circle cx="590" cy="340" r="275" fill="none" stroke="#C9A24B" stroke-width="1.4" stroke-dasharray="6 10" opacity="0.3"/>
      ${lines}
      <!-- Tổng Đàn Cẩm Y Vệ trung tâm -->
      <g transform="translate(590,340)">
        <rect x="-78" y="-44" width="156" height="88" rx="12" fill="#450A0A" stroke="#FACC15" stroke-width="3"/>
        <polygon points="-92,-38 0,-74 92,-38" fill="#991B1B" stroke="#FEF08A" stroke-width="2"/>
        <text x="0" y="-6" text-anchor="middle" font-size="22">🕵️</text>
        <text x="0" y="18" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="800" fill="#FEF08A">TY MẬT VỤ</text>
        <text x="0" y="34" text-anchor="middle" font-size="9.5" font-weight="700" fill="#FCA5A5">Cẩm Y Vệ • Kinh Thành</text>
      </g>
      <rect x="375" y="16" width="430" height="34" rx="17" fill="#450A0A" stroke="#FACC15" stroke-width="2"/>
      <text x="590" y="38" text-anchor="middle" font-family="Georgia,serif" font-size="13.5" font-weight="800" fill="#FEF08A">🕵️ BẢN ĐỒ MẬT VỤ &amp; PHỦ ĐỆ TRIỀU THẦN</text>
    </svg>`;
  }

  // ---- SVG 3: Cảnh Minh Họa Tu Dưỡng Long Thể ----
  function buildCultivateSceneSvg(mode, hp, alcCnt) {
    if (mode === 'alchemy') {
      return `<svg viewBox="0 0 600 135" class="w-full rounded-xl border-2 border-[#C9A24B]" style="display:block;background:linear-gradient(180deg,#3B120C 0%,#1C0705 100%);">
        <circle cx="300" cy="70" r="56" fill="#EA580C" opacity="0.22"/>
        <g transform="translate(300,76)">
          <path class="bh-smoke" d="M-8,-46 Q-20,-68 0,-86 M8,-46 Q20,-68 0,-86" fill="none" stroke="#FEF08A" stroke-width="3" opacity="0.65"/>
          <ellipse cx="0" cy="18" rx="46" ry="12" fill="#F97316" opacity="0.65"/>
          <path class="bh-flame" d="M-24,18 Q-12,-4 0,14 Q12,-8 24,18 Z" fill="#FACC15"/>
          <ellipse cx="0" cy="-6" rx="34" ry="26" fill="#92400E" stroke="#FACC15" stroke-width="2.5"/>
          <ellipse cx="0" cy="-26" rx="24" ry="7" fill="#B45309" stroke="#FEF08A" stroke-width="1.8"/>
          <text x="0" y="-2" text-anchor="middle" font-size="11" font-weight="800" fill="#FEF08A">ĐAN LÔ</text>
        </g>
        <text x="115" y="55" text-anchor="middle" font-size="11" font-weight="800" fill="#FDE68A">🔥 Luyện Đan Dưỡng Sinh</text>
        <text x="115" y="75" text-anchor="middle" font-size="10" fill="#FCA5A5">Đã dùng: ${alcCnt} viên ${alcCnt >= 3 ? '(⚠️ Nguy cơ độc)' : '(An toàn)'}</text>
        <text x="485" y="55" text-anchor="middle" font-size="11" font-weight="800" fill="#86EFAC">❤️ Long Thể: ${hp}/100</text>
      </svg>`;
    }
    if (mode === 'study') {
      return `<svg viewBox="0 0 600 135" class="w-full rounded-xl border-2 border-[#C9A24B]" style="display:block;background:linear-gradient(180deg,#5C1414 0%,#360B0B 100%);">
        <rect x="190" y="18" width="220" height="98" rx="6" fill="#FFF8E7" stroke="#D4A93F" stroke-width="3"/>
        <text x="300" y="58" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="800" fill="#8B1E1E">THIÊN HẠ THÁI BÌNH</text>
        <text x="300" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#765840">🖌️ Ngự Bút Thư Pháp • Nhìn Thấu Mật Chiết</text>
        <g transform="translate(86,78)"><rect x="-24" y="-34" width="48" height="62" rx="4" fill="#7C2D12" stroke="#FACC15" stroke-width="1.6"/><text x="0" y="4" text-anchor="middle" font-size="22">📚</text></g>
        <g transform="translate(514,78)"><rect x="-24" y="-34" width="48" height="62" rx="4" fill="#7C2D12" stroke="#FACC15" stroke-width="1.6"/><text x="0" y="4" text-anchor="middle" font-size="22">🏮</text></g>
      </svg>`;
    }
    return `<svg viewBox="0 0 600 135" class="w-full rounded-xl border-2 border-[#C9A24B]" style="display:block;background:linear-gradient(180deg,#86EFAC 0%,#4ADE80 48%,#16A34A 100%);">
      <rect width="600" height="58" fill="#BAE6FD"/>
      <path d="M0,58 Q140,22 280,54 T600,48 L600,64 L0,64 Z" fill="#4D7C0F" opacity="0.65"/>
      <g transform="translate(470,74)">
        <circle cx="0" cy="0" r="30" fill="#FFFDF8" stroke="#991B1B" stroke-width="3"/>
        <circle cx="0" cy="0" r="20" fill="#DC2626"/>
        <circle cx="0" cy="0" r="9" fill="#FACC15"/>
        <line x1="-22" y1="-10" x2="0" y2="0" stroke="#78350F" stroke-width="3"/>
      </g>
      <rect x="40" y="72" width="230" height="44" rx="12" fill="rgba(69,10,10,0.88)" stroke="#FACC15" stroke-width="2"/>
      <text x="155" y="92" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="800" fill="#FEF08A">🏹 THAO TRƯỜNG KỴ XẠ</text>
      <text x="155" y="108" text-anchor="middle" font-size="10" fill="#FFFDF5">Rèn Võ Nghệ • Củng Cố Long Thể</text>
    </svg>`;
  }

  // ---- SVG 4: Bản Đồ Đại Công Trình Thịnh Thế ----
  function buildGrandProjectsMapSvg(e) {
    const drawSite = (gp) => {
      const p = e.projects[gp.id] || { progress: 0, done: false };
      const pct = Math.min(100, Math.round((p.progress / gp.steps) * 100));
      const glow = p.done ? '<circle cx="0" cy="-6" r="56" fill="#FACC15" opacity="0.22"/><circle cx="0" cy="-6" r="56" fill="none" stroke="#FACC15" stroke-width="2.5" stroke-dasharray="7 5"/>' : '';
      if (gp.id === 'canal') {
        return `<g transform="translate(${gp.x},${gp.y})">${glow}
          <path d="M-120,22 Q-40,-28 40,12 T128,-10" fill="none" stroke="#E7D4A6" stroke-width="38" stroke-linecap="round"/>
          <path d="M-120,22 Q-40,-28 40,12 T128,-10" fill="none" stroke="${p.done ? '#0EA5E9' : (pct > 0 ? '#38BDF8' : '#94A3B8')}" stroke-width="${p.done ? 26 : 18}" stroke-linecap="round"/>
          ${pct > 0 ? '<path d="M-110,20 Q-38,-25 38,10 T118,-8" fill="none" stroke="#E0F2FE" stroke-width="3" stroke-dasharray="14 12" opacity="0.85"/>' : ''}
          ${p.done ? '<g transform="translate(20,-8)"><path d="M-18,6 L18,6 L12,14 L-12,14 Z" fill="#7C2D12"/><path d="M0,-22 Q16,-10 12,6 L0,6 Z" fill="#FFFDF5" stroke="#C9A24B" stroke-width="1.2"/></g>' : ''}
        </g>`;
      }
      if (gp.id === 'wall') {
        return `<g transform="translate(${gp.x},${gp.y})">${glow}
          <path d="M-124,20 L-46,-16 L46,-12 L124,18" fill="none" stroke="${p.done ? '#57534E' : '#A8A29E'}" stroke-width="${p.done ? 20 : 12}" stroke-linecap="round"/>
          <rect x="-58" y="-36" width="24" height="28" rx="2" fill="${pct >= 34 ? '#991B1B' : '#78716C'}" stroke="#FACC15" stroke-width="1.8"/>
          <rect x="34" y="-32" width="24" height="28" rx="2" fill="${p.done ? '#991B1B' : '#78716C'}" stroke="#FACC15" stroke-width="1.8"/>
          ${p.done ? '<line x1="-46" y1="-36" x2="-46" y2="-56" stroke="#FEF08A" stroke-width="2"/><polygon points="-46,-56 -28,-50 -46,-44" fill="#DC2626"/>' : ''}
        </g>`;
      }
      if (gp.id === 'library') {
        return `<g transform="translate(${gp.x},${gp.y})">${glow}
          <rect x="-46" y="-12" width="92" height="38" rx="4" fill="${pct >= 34 ? '#991B1B' : '#9CA3AF'}" stroke="#FACC15" stroke-width="2"/>
          <polygon points="-58,-10 0,-44 58,-10" fill="${p.done ? '#EAB308' : '#B45309'}" stroke="#FEF08A" stroke-width="2"/>
          ${p.done ? '<polygon points="-38,-26 0,-56 38,-26" fill="#FACC15" stroke="#FEF9C3" stroke-width="1.6"/>' : ''}
        </g>`;
      }
      return `<g transform="translate(${gp.x},${gp.y})">${glow}
        <ellipse cx="0" cy="16" rx="74" ry="32" fill="#38BDF8" stroke="#BAE6FD" stroke-width="3" opacity="${pct > 0 ? 0.92 : 0.45}"/>
        <rect x="-30" y="-14" width="60" height="28" rx="4" fill="${pct >= 34 ? '#B91C1C' : '#9CA3AF'}" stroke="#FEF08A" stroke-width="1.8"/>
        <polygon points="-44,-12 0,-40 44,-12" fill="${p.done ? '#F59E0B' : '#D97706'}" stroke="#FEF9C3" stroke-width="1.8"/>
        ${p.done ? '<circle cx="-52" cy="-6" r="11" fill="#F472B6"/><circle cx="52" cy="-4" r="11" fill="#FB7185"/>' : ''}
      </g>`;
    };

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1180 680" width="1180" height="680" style="position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;">
      <defs>
        <linearGradient id="gpBg2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#D7EBC0"/><stop offset="50%" stop-color="#B8D994"/><stop offset="100%" stop-color="#90BE6E"/>
        </linearGradient>
      </defs>
      <rect width="1180" height="680" fill="url(#gpBg2)"/>
      <path d="M0,128 Q180,38 360,112 T760,92 T1180,116 L1180,0 L0,0 Z" fill="#52796F" opacity="0.45"/>
      <g class="emp-cloud" opacity="0.6"><ellipse cx="195" cy="76" rx="44" ry="13" fill="#FFFDF8"/><ellipse cx="975" cy="84" rx="50" ry="14" fill="#FFFDF8"/></g>
      <path d="M590,340 L295,485 M590,340 L335,185 M590,340 L865,215 M590,340 L885,490" stroke="#EAD8B4" stroke-width="12" stroke-linecap="round"/>
      <path d="M590,340 L295,485 M590,340 L335,185 M590,340 L865,215 M590,340 L885,490" stroke="#B45309" stroke-width="2" stroke-dasharray="10 8" opacity="0.7"/>
      <g transform="translate(590,340)">
        <rect x="-58" y="-38" width="116" height="76" rx="10" fill="#7F1D1D" stroke="#FACC15" stroke-width="3"/>
        <polygon points="-70,-32 0,-68 70,-32" fill="#D97706" stroke="#FEF08A" stroke-width="2.2"/>
        <text x="0" y="6" text-anchor="middle" font-family="Georgia,serif" font-size="13.5" font-weight="800" fill="#FEF08A">🏯 KINH ĐÔ</text>
      </g>
      ${GRAND_PROJECTS.map(drawSite).join('')}
      <rect x="355" y="16" width="470" height="36" rx="18" fill="#7F1D1D" stroke="#FACC15" stroke-width="2.2"/>
      <text x="590" y="39" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="800" fill="#FEF08A">🏛️ BẢN ĐỒ ĐẠI CÔNG TRÌNH &amp; DI SẢN THỊNH THẾ</text>
    </svg>`;
  }

  // ---- SVG 5: Điện Càn Thanh & Biển Chính Đại Quang Minh ----
  function buildPlaqueStageHtml(secretHeir, b) {
    return `
      <div class="relative rounded-xl overflow-hidden border-2 border-[#C9A24B]" style="background:linear-gradient(180deg,#4A0B0B 0%,#240505 100%);">
        <svg viewBox="0 0 580 150" class="w-full" style="display:block;">
          <defs>
            <linearGradient id="plGold2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#FEF9C3"/><stop offset="50%" stop-color="#FACC15"/><stop offset="100%" stop-color="#B45309"/>
            </linearGradient>
          </defs>
          <!-- Đôi cột rồng son hai bên -->
          <rect x="18" y="0" width="24" height="150" fill="#7F1D1D" stroke="#D4A93F" stroke-width="1.8"/>
          <rect x="538" y="0" width="24" height="150" fill="#7F1D1D" stroke="#D4A93F" stroke-width="1.8"/>
          <g class="${secretHeir ? 'emp-plaque-glow' : ''}">
            <rect x="96" y="20" width="388" height="72" rx="8" fill="#7F1D1D" stroke="url(#plGold2)" stroke-width="4"/>
            <rect x="106" y="28" width="368" height="56" rx="4" fill="none" stroke="#FEF08A" stroke-width="1.2" opacity="0.72"/>
            <text x="290" y="65" text-anchor="middle" font-family="Georgia,serif" font-size="25" font-weight="800" fill="#FEF08A" letter-spacing="4">CHÍNH ĐẠI QUANG MINH</text>
          </g>
          <!-- Hộp Mật Chiếu Hoàng Kim -->
          <rect x="206" y="102" width="168" height="32" rx="8" fill="${secretHeir ? '#CA8A04' : '#3F3F46'}" stroke="#FEF08A" stroke-width="1.8"/>
          <text x="290" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFDF5">${secretHeir ? '🔒 HỘP MẬT CHIẾU ĐÃ KHÓA' : '⬜ CHƯA ĐẶT MẬT CHIẾU'}</text>
        </svg>
        ${secretHeir ? `
          <div class="flex items-center justify-center gap-2.5 px-3 py-2 bg-[#2B0606]/95 border-t border-[#C9A24B]/60">
            <div class="portrait-box crown-prince-box w-11 h-11 shrink-0">${b.generatePortraitSVG(secretHeir)}</div>
            <div class="text-left">
              <div class="text-[10px] font-bold text-[#FDE68A] uppercase tracking-wider">Mật định kế vị (chỉ Hoàng Đế biết)</div>
              <div class="font-royal text-sm font-extrabold text-[#FEF08A]">👑 ${b.escapeCloudHtml(secretHeir.name)} (${secretHeir.age} tuổi)</div>
            </div>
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
    let selProjId = GRAND_PROJECTS[0].id;

    function renderEmpHub(keepMapPos = false) {
      const emp = b.getEmperor ? b.getEmperor() : null;
      const mins = b.getMinisters ? b.getMinisters() : [];
      const bros = b.getRoyalBrothers ? b.getRoyalBrothers() : [];
      const princes = (b.getChildren ? b.getChildren() : []).filter(c => c.alive && c.role === 'prince');
      const dynName = (b.getCurrentDynastyName && b.getCurrentDynastyName()) || 'Hoàng Triều';
      const palaceName = (b.getCurrentPalaceName && b.getCurrentPalaceName()) || 'Dưỡng Tâm Điện';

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
                  <div class="portrait-box w-14 h-14 shrink-0">${senderObj ? b.generatePortraitSVG(senderObj) : '📜'}</div>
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

      // ==================== TAB 2: TY MẬT VỤ (BẢN ĐỒ KINH THÀNH + CHÂN DUNG) ====================
      else if (curTab === 'spy') {
        const targets = [...mins, ...bros].filter(c => c && c.alive && !c.inPrison);
        const mapTargets = targets.slice(0, 6);
        if (!targets.some(t => t.id === selSpyId)) selSpyId = (targets[0] && targets[0].id) || '';
        const curT = targets.find(t => t.id === selSpyId) || null;
        const sd = curT ? (e.spyData[curT.id] || { evidence: 0, intel: '' }) : null;

        bodyHtml = `
          <div class="space-y-2.5 pb-1">
            <div class="royal-section-card space-y-2">
              <div class="flex flex-wrap items-center justify-between gap-1.5">
                <span class="text-xs font-extrabold text-[#8B1E1E]">🕵️ Bản Đồ Phủ Đệ (${mapTargets.length} mục tiêu)</span>
                <div class="flex items-center gap-1 shrink-0">
                  <button id="emp-spy-zout" type="button" class="btn-soft px-2 py-0.5 rounded-lg text-xs">−</button>
                  <span id="emp-spy-zlbl" class="text-[10.5px] font-bold text-[#8B1E1E] min-w-[34px] text-center">54%</span>
                  <button id="emp-spy-zin" type="button" class="btn-soft px-2 py-0.5 rounded-lg text-xs">+</button>
                  <button id="emp-spy-zrst" type="button" class="btn-gold px-2 py-0.5 rounded-lg text-[10px]">Đặt lại</button>
                </div>
              </div>
              <div id="emp-spy-vp" class="tree-viewport" style="height:240px;min-height:240px;max-height:285px;">
                <div id="emp-spy-cv" class="emp-spy-map-canvas">
                  ${buildSpyMapSvg(mapTargets, e, selSpyId)}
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
            </div>

            ${curT ? `
              <div class="royal-section-card border-[#C9A24B] space-y-2">
                <div class="flex items-center gap-2.5">
                  <div class="portrait-box w-14 h-14 shrink-0 ${sd.evidence >= 70 ? 'emp-spy-pulse' : ''}">${b.generatePortraitSVG(curT)}</div>
                  <div class="min-w-0 flex-1 space-y-1">
                    <div class="flex items-center justify-between gap-1">
                      <span class="font-royal font-extrabold text-sm text-[#8B1E1E] truncate">${b.escapeCloudHtml(curT.rank)} ${b.escapeCloudHtml(curT.name)}</span>
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${sd.evidence >= 70 ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-900'}">${sd.evidence || 0}%</span>
                    </div>
                    <div class="w-full h-2 rounded-full bg-[#E8DAC0] overflow-hidden"><div class="h-full ${sd.evidence >= 70 ? 'bg-red-600' : 'bg-amber-600'}" style="width:${sd.evidence || 0}%"></div></div>
                    <div class="text-[10.5px] font-semibold text-[#5C4634] truncate">${sd.intel ? `👁️ ${b.escapeCloudHtml(sd.intel)}` : '🕵️ Bấm Phái Mật Thám để thu thập chứng cứ.'}</div>
                  </div>
                </div>
                <div class="grid grid-cols-2 gap-2">
                  <button type="button" id="emp-btn-spy-track" class="btn-gold py-2 rounded-xl text-[11px]">🕵️ Phái Mật Thám (-25💰)</button>
                  <button type="button" id="emp-btn-spy-raid" class="btn-primary py-2 rounded-xl text-[11px]" ${(sd.evidence || 0) < 70 ? 'disabled style="opacity:0.45"' : ''}>⚔️ Tịch Biên &amp; Thiên Lao</button>
                </div>
              </div>
            ` : ''}
          </div>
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
                <div class="flex items-center justify-between gap-1">
                  <span class="font-royal font-extrabold text-sm text-[#8B1E1E] truncate">${emp ? b.escapeCloudHtml(emp.name) : 'Hoàng Thượng'}</span>
                  <span class="px-2 py-0.5 rounded-full bg-[#8B1E1E] text-[#FFEBA8] border border-[#C9A24B] text-[10px] font-extrabold shrink-0">${dom.icon} ${dom.name}</span>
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

      // ==================== TAB 4: BẢN ĐỒ ĐẠI CÔNG TRÌNH ====================
      else if (curTab === 'projects') {
        const curGp = GRAND_PROJECTS.find(g => g.id === selProjId) || GRAND_PROJECTS[0];
        const curP = e.projects[curGp.id] || { progress: 0, done: false };
        const doneCount = GRAND_PROJECTS.filter(g => e.projects[g.id] && e.projects[g.id].done).length;

        bodyHtml = `
          <div class="space-y-2.5 pb-1">
            <div class="royal-section-card space-y-2">
              <div class="flex flex-wrap items-center justify-between gap-1.5">
                <div class="text-xs font-extrabold text-[#8B1E1E]">🏛️ Kỳ Quan: ${doneCount}/${GRAND_PROJECTS.length}${e.goldenAgeUnlocked ? ' • ✨ ĐẠI THỊNH THẾ' : ''}</div>
                <div class="flex items-center gap-1 shrink-0">
                  <button id="emp-mp-zout" type="button" class="btn-soft px-2 py-0.5 rounded-lg text-xs">−</button>
                  <span id="emp-mp-zlbl" class="text-[10.5px] font-bold text-[#8B1E1E] min-w-[34px] text-center">56%</span>
                  <button id="emp-mp-zin" type="button" class="btn-soft px-2 py-0.5 rounded-lg text-xs">+</button>
                  <button id="emp-mp-zrst" type="button" class="btn-gold px-2 py-0.5 rounded-lg text-[10px]">Đặt lại</button>
                </div>
              </div>
              <div id="emp-mp-vp" class="tree-viewport" style="height:245px;min-height:245px;max-height:295px;">
                <div id="emp-mp-cv" class="emp-monument-canvas">
                  ${buildGrandProjectsMapSvg(e)}
                  ${GRAND_PROJECTS.map(gp => {
                    const pr = e.projects[gp.id] || { progress: 0, done: false };
                    const pct = Math.min(100, Math.round((pr.progress / gp.steps) * 100));
                    return `
                      <button type="button" data-emp-proj="${gp.id}" class="tour-spot-btn ${gp.id === selProjId ? 'selected' : ''} ${lastFundedId === gp.id ? 'emp-build-flash' : ''}" style="left:${gp.x}px; top:${gp.y}px;">
                        <div class="text-base leading-none">${gp.icon}</div>
                        <div class="text-[10px] font-extrabold text-[#8B1E1E] whitespace-nowrap">${gp.name}</div>
                        <div class="w-full h-1.5 rounded-full bg-[#E8DAC0] overflow-hidden"><div class="h-full ${pr.done ? 'bg-emerald-600' : 'bg-amber-600'}" style="width:${pct}%"></div></div>
                        <div class="text-[8.5px] font-bold ${pr.done ? 'text-emerald-700' : 'text-[#5C4634]'}">${pr.done ? '✨ Hoàn mỹ' : `${pr.progress}/${gp.steps}`}</div>
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>

            <div class="royal-section-card border-[#C9A24B] flex flex-wrap items-center justify-between gap-2.5">
              <div class="min-w-0 flex-1 space-y-1">
                <div class="font-royal font-extrabold text-sm text-[#8B1E1E]">${curGp.icon} ${curGp.name} (${curP.progress}/${curGp.steps})</div>
                <div class="text-[11px] font-bold text-emerald-800">${curGp.buffText}</div>
                <div class="w-full h-2 rounded-full bg-[#E8DAC0] overflow-hidden"><div class="h-full ${curP.done ? 'bg-emerald-600' : 'bg-[#B45309]'}" style="width:${Math.min(100, Math.round((curP.progress / curGp.steps) * 100))}%"></div></div>
              </div>
              <button type="button" id="emp-btn-fund-proj" class="${curP.done ? 'btn-soft' : 'btn-primary'} px-4 py-2 rounded-xl text-xs shrink-0" ${curP.done ? 'disabled style="opacity:0.55"' : ''}>
                ${curP.done ? '✨ Đã Xong' : `🏗️ Rót Vốn (-${curGp.costPerStep}💰)`}
              </button>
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
            ${buildPlaqueStageHtml(secretHeir, b)}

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

      b.openModal(
        '👑 Dưỡng Tâm Điện • Đế Vương Trị Quốc',
        `
          <div class="royal-tabbar" role="tablist">
            ${tabs.map(t => `<button type="button" data-emp-tab="${t.k}" class="royal-tab ${curTab === t.k ? 'active' : ''}">${t.l}</button>`).join('')}
          </div>
          <div>${bodyHtml}</div>
        `,
        'emperor_hall_hub'
      );

      if (curTab === 'projects' && typeof bindGenericPanZoom === 'function') {
        const ctl = bindGenericPanZoom({
          vpId: 'emp-mp-vp', cvId: 'emp-mp-cv', lblId: 'emp-mp-zlbl',
          zinId: 'emp-mp-zin', zoutId: 'emp-mp-zout', zrstId: 'emp-mp-zrst',
          contentW: 1180, contentH: 680,
          getState: () => monMapState,
          setState: (s, x, y) => { monMapState = { s, x, y }; },
          getCtrl: () => monMapCtrl, setCtrl: c => { monMapCtrl = c; }
        });
        if (!keepMapPos) requestAnimationFrame(() => ctl.center());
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
        if (!keepMapPos) requestAnimationFrame(() => ctl.center());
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
        b.addLog(`🕵️ Cẩm Y Vệ mật tra ${t.rank} ${t.name}: Chứng cứ ${sd.evidence}%.`);
        b.showToast(`🕵️ Chứng cứ ${t.given}: ${sd.evidence}%!`, true);
        b.saveGame(); b.renderAll(); renderEmpHub(true);
      });
      document.getElementById('emp-btn-spy-raid')?.addEventListener('click', async () => {
        const t = b.getChar(selSpyId);
        const sd = t && e.spyData[t.id];
        if (!t || !sd || (sd.evidence || 0) < 70) return;
        const ok = await b.showRoyalConfirmModal({
          icon: '⚔️', title: 'Tịch Biên & Tống Thiên Lao',
          message: `Đủ <strong>${sd.evidence}% chứng cứ</strong>! Tịch biên gia sản &amp; tống <strong>${b.escapeCloudHtml(t.rank)} ${b.escapeCloudHtml(t.name)}</strong> vào Thiên Lao?`,
          subtext: '+160~300💰 Quốc khố • +8👑 Uy vọng • Không trừ Dân tâm.',
          confirmText: '⚔️ Tịch Biên Ngay', cancelText: 'Hủy bỏ', danger: true
        });
        if (!ok) return;
        const loot = b.randInt(160, 300);
        st.treasury = (st.treasury || 0) + loot;
        st.prestige = b.clamp((st.prestige || 70) + 8);
        sd.evidence = 0;
        if (b.imprisonCharacter) b.imprisonCharacter(t.id, 'Cẩm Y Vệ mật tra: Tham ô & kết bè');
        b.addLog(`⚔️ Cẩm Y Vệ tịch biên ${t.name} (+${loot}💰) & tống Thiên Lao!`);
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
        const gp = GRAND_PROJECTS.find(g => g.id === selProjId); if (!gp) return;
        const pr = e.projects[gp.id]; if (!pr || pr.done) return;
        if ((st.treasury || 0) < gp.costPerStep) return b.showToast(`Chưa đủ ${gp.costPerStep}💰!`, true);
        st.treasury -= gp.costPerStep; pr.progress += 1; lastFundedId = gp.id;
        e.styleXp.benevolent = (e.styleXp.benevolent || 0) + 6;
        if (pr.progress >= gp.steps) {
          pr.done = true; pr.doneYear = st.year; pr.doneReign = st.reign;
          st.prestige = b.clamp((st.prestige || 70) + 14); st.morale = b.clamp((st.morale || 70) + 10);
          b.addLog(`🏛️ KHÁNH THÀNH ${gp.name} dưới triều ${st.reign} (${gp.buffText})!`);
          b.showToast(`🏛️ Khánh thành ${gp.name}!`, true);
          const doneCnt = GRAND_PROJECTS.filter(g => e.projects[g.id] && e.projects[g.id].done).length;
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
          b.addLog(`🏮 Niêm phong Mật Chiếu Lập Trữ sau biển "Chính Đại Quang Minh".`);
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

    GRAND_PROJECTS.forEach(gp => {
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
          if (b.imprisonCharacter) b.imprisonCharacter(tgt.id, 'Cẩm Y Vệ mật tra: Tham ô');
          b.addLog(`🕵️ Tự mật tra Cẩm Y Vệ: Tịch biên ${tgt.name} (+${loot}💰) & tống Thiên Lao!`);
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
      const nextGp = GRAND_PROJECTS.find(g => e.projects[g.id] && !e.projects[g.id].done);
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
