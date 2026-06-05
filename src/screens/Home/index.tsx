/* ================================================================
 * Go神 商城首页
 * 兼容旧版 Hermes — 零 ES 私有字段，全部用 var + function
 * ================================================================ */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Dimensions,
} from 'react-native';

/* ────────── 工具常量 ────────── */
var _screenW = Dimensions.get('window').width;
var _gap     = 8;
var _cardW   = (_screenW - 32 - _gap * 2) / 3;
var _entryW  = (_screenW - 32 - 10) / 2;

/* ────────── 主题色板 ────────── */
var _C = {
  bg:         '#0d0d1a',
  card:       '#181830',
  cardImg:    '#1e1e3a',
  accent:     '#ff6b00',
  gold:       '#f0c060',
  white:      '#ffffff',
  gray:       '#8e8e9e',
  gray2:      '#5a5a72',
  border:     '#252540',
  input:      '#1a1a32',
  tag:        '#252540',
  tagActive:  '#ff6b00',
};

/* ────────── 磨损色阶 ────────── */
var _wearColor: Record<string, string> = {
  '崭新出厂': '#4caf50',
  '略有磨损': '#8bc34a',
  '久经沙场': '#ffc107',
  '破损不堪': '#ff9800',
  '战痕累累': '#f44336',
};

/* ────────── 静态数据 ────────── */
var _tabs    = ['买饰品', '租饰品', '免费租', '好物竞拍'] as const;

var _entries = [
  { id: 'e1', label: '匕首市场',  icon: '🔪' },
  { id: 'e2', label: '手套市场',  icon: '🧤' },
  { id: 'e3', label: '科隆Major', icon: '🏆' },
  { id: 'e4', label: '红皮专区',  icon: '🔴' },
];

var _products = [
  { id: 'p1', name: 'AWP | 龙王',              price: 1280.5, wear: '崭新出厂', stock: 234 },
  { id: 'p2', name: 'AK-47 | 火蛇',             price: 3560.0, wear: '略有磨损', stock: 89  },
  { id: 'p3', name: 'M4A4 | 咆哮',              price: 8999.9, wear: '久经沙场', stock: 12  },
  { id: 'p4', name: 'USP-S | 击杀确认',          price: 560.0,  wear: '崭新出厂', stock: 567 },
  { id: 'p5', name: '格洛克18型 | 水灵',         price: 320.8,  wear: '略有磨损', stock: 341 },
  { id: 'p6', name: '沙漠之鹰 | 炽热之焰',        price: 890.0,  wear: '破损不堪', stock: 156 },
];

/* ────────── 辅助函数 ────────── */
function _fmt(n: number): string {
  return n.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/* ================================================================
 * 子组件 — 商品卡片
 * ================================================================ */
function ProductCard(props: { id: string; name: string; price: number; wear: string; stock: number }) {
  var p    = props;
  var wc   = _wearColor[p.wear] || _C.tag;

  return React.createElement(
    TouchableOpacity,
    { style: _s.card, activeOpacity: 0.8 },

    /* 图片占位 */
    React.createElement(View, { style: _s.cardImg },
      React.createElement(Text, { style: _s.cardImgTxt }, '🖼️'),
    ),

    /* 信息区 */
    React.createElement(View, { style: _s.cardBody },
      /* 磨损 + 在售 */
      React.createElement(View, { style: _s.cardRow },
        React.createElement(View, { style: [_s.wear, { backgroundColor: wc }] },
          React.createElement(Text, { style: _s.wearTxt }, p.wear),
        ),
        React.createElement(Text, { style: _s.stock }, '在售 ' + p.stock),
      ),
      /* 名称 */
      React.createElement(Text, { style: _s.name, numberOfLines: 1 }, p.name),
      /* 价格 */
      React.createElement(Text, { style: _s.price },
        React.createElement(Text, { style: _s.priceUnit }, '¥'),
        _fmt(p.price),
      ),
    ),
  );
}

/* ================================================================
 * 主组件 — 首页
 * ================================================================ */
export default function HomeScreen() {
  var _state1       = useState('买饰品');
  var activeTab     = _state1[0];
  var setActiveTab  = _state1[1];

  var _state2       = useState('');
  var keyword       = _state2[0];
  var setKeyword    = _state2[1];

  return React.createElement(View, { style: _s.root },

    /* ──── 分类标签 ──── */
    React.createElement(View, { style: _s.tabs },
      _tabs.map(function (tab) {
        var isActive = tab === activeTab;
        return React.createElement(
          TouchableOpacity,
          {
            key: tab,
            style: [_s.tab, isActive ? _s.tabOn : null],
            onPress: function () { setActiveTab(tab); },
            activeOpacity: 0.7,
          },
          React.createElement(Text, { style: [_s.tabTxt, isActive ? _s.tabTxtOn : null] }, tab),
        );
      }),
    ),

    /* ──── 搜索框 ──── */
    React.createElement(View, { style: _s.search },
      React.createElement(Text, { style: _s.searchIcon }, '🔍'),
      React.createElement(TextInput, {
        style: _s.searchInput,
        placeholder: '搜索 CS:GO 饰品...',
        placeholderTextColor: _C.gray2,
        value: keyword,
        onChangeText: setKeyword,
        returnKeyType: 'search',
      }),
    ),

    /* ──── 滚动区 ──── */
    React.createElement(ScrollView, {
      style: _s.scroll,
      contentContainerStyle: _s.scrollInner,
      showsVerticalScrollIndicator: false,
    },
      /* 快捷入口 */
      React.createElement(View, { style: _s.entryGrid },
        _entries.map(function (e) {
          return React.createElement(
            TouchableOpacity,
            { key: e.id, style: _s.entryCard, activeOpacity: 0.7 },
            React.createElement(View, { style: _s.entryIconBox },
              React.createElement(Text, { style: _s.entryIcon }, e.icon),
            ),
            React.createElement(Text, { style: _s.entryLabel }, e.label),
          );
        }),
      ),

      /* 最新上架标题 */
      React.createElement(View, { style: _s.section },
        React.createElement(Text, { style: _s.sectionTitle }, '最新上架'),
        React.createElement(
          TouchableOpacity,
          { activeOpacity: 0.6 },
          React.createElement(Text, { style: _s.sectionLink }, '查看全部 >'),
        ),
      ),

      /* 商品网格 */
      React.createElement(View, { style: _s.grid },
        _products.map(function (p) {
          return React.createElement(ProductCard, {
            key: p.id, id: p.id, name: p.name,
            price: p.price, wear: p.wear, stock: p.stock,
          });
        }),
      ),
    ),
  );
}

/* ================================================================
 * 样式表
 * ================================================================ */
var _s = StyleSheet.create({
  root:  { flex: 1, backgroundColor: _C.bg, paddingTop: 8 },
  scroll: { flex: 1 },
  scrollInner: { paddingBottom: 24 },

  /* -- 标签 -- */
  tabs: {
    flexDirection: 'row', paddingHorizontal: 16, gap: 10, marginBottom: 10,
  },
  tab: {
    paddingVertical: 6, paddingHorizontal: 14, borderRadius: 20, backgroundColor: _C.tag,
  },
  tabOn: { backgroundColor: _C.tagActive },
  tabTxt: { fontSize: 13, color: _C.gray },
  tabTxtOn: { color: _C.white, fontWeight: '600' },

  /* -- 搜索 -- */
  search: {
    flexDirection: 'row', alignItems: 'center', marginHorizontal: 16,
    marginBottom: 12, paddingHorizontal: 12,
    height: 40, borderRadius: 10, backgroundColor: _C.input,
  },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 14, color: _C.white, padding: 0 },

  /* -- 快捷入口 -- */
  entryGrid: {
    flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 16,
    gap: 10, marginBottom: 20,
  },
  entryCard: {
    width: _entryW, height: 72, borderRadius: 10, backgroundColor: _C.card,
    flexDirection: 'row', alignItems: 'center', paddingLeft: 16,
  },
  entryIconBox: {
    width: 44, height: 44, borderRadius: 12, backgroundColor: _C.cardImg,
    justifyContent: 'center', alignItems: 'center', marginRight: 12,
  },
  entryIcon: { fontSize: 24 },
  entryLabel: { fontSize: 15, fontWeight: '600', color: _C.white },

  /* -- 区块标题 -- */
  section: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, marginBottom: 12,
  },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: _C.white },
  sectionLink:  { fontSize: 13, color: _C.gray },

  /* -- 商品网格 -- */
  grid: {
    flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 16, gap: _gap,
  },

  /* -- 商品卡片 -- */
  card: {
    width: _cardW, backgroundColor: _C.card, borderRadius: 8,
    overflow: 'hidden', marginBottom: 4,
  },
  cardImg: {
    width: '100%', aspectRatio: 1, backgroundColor: _C.cardImg,
    justifyContent: 'center', alignItems: 'center',
  },
  cardImgTxt: { fontSize: 32, opacity: 0.5 },
  cardBody: { padding: 8 },
  cardRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 4,
  },
  wear: { paddingHorizontal: 5, paddingVertical: 2, borderRadius: 3 },
  wearTxt: { fontSize: 10, color: '#fff', fontWeight: '600' },
  stock: { fontSize: 10, color: _C.gray2 },
  name: {
    fontSize: 12, color: _C.white, fontWeight: '500', marginBottom: 4,
  },
  price: { fontSize: 14, fontWeight: '700', color: _C.gold },
  priceUnit: { fontSize: 11, fontWeight: '400' },
});
