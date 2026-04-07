import { useEffect, useRef } from 'react';
import { Animated, Dimensions, Easing, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');

// Menu physical dimensions
const MENU_W = 248;
const MENU_H = 348;

// Scale at which the menu sits on the table
const TABLE_SCALE = 0.74;

// From the table position, how much extra zoom to fill the screen
const ZOOM_FILL = Math.max(
  width  / (MENU_W * TABLE_SCALE),
  height / (MENU_H * TABLE_SCALE),
) * 1.08;

// Closeup scale: menu appears large (fills ~90% of narrow dimension)
const CLOSEUP_SCALE = (Math.min(width, height * (MENU_W / MENU_H)) / MENU_W) * 0.90;

const TABLE_BG  = '#110C06';
const COVER_BG  = '#1C1812';
const COVER_BG2 = '#231F14';
const GOLD      = '#C9A84C';
const GOLD_L    = '#E4C96A';
const CREAM     = '#F5EDD6';
const PRIMARY   = '#FF6B35';

// ─────────────────────────────────────────────────────────────
export function SplashAnimation({ onComplete }: { onComplete: () => void }) {
  const menuSc  = useRef(new Animated.Value(CLOSEUP_SCALE)).current;
  const tableOp = useRef(new Animated.Value(0)).current;
  const coverRot = useRef(new Animated.Value(0)).current;
  const zoomSc  = useRef(new Animated.Value(1)).current;
  const wrapOp  = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const ease = Easing.bezier(0.4, 0.0, 0.15, 1.0);   // smooth deceleration
    const easeIn = Easing.bezier(0.4, 0.0, 1.0, 1.0);

    Animated.sequence([
      // ① Closeup of menu cover
      Animated.delay(350),

      // ② Pull back → menu sitting on table
      Animated.parallel([
        Animated.timing(menuSc, {
          toValue: TABLE_SCALE,
          duration: 900,
          easing: ease,
          useNativeDriver: true,
        }),
        Animated.timing(tableOp, {
          toValue: 1,
          duration: 700,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]),

      // Brief pause: user "sees" the menu on the table
      Animated.delay(280),

      // ③ Cover opens + zoom in (overlapping for cinematic feel)
      Animated.parallel([
        // Cover rotates open (pivots around LEFT edge = spine)
        Animated.timing(coverRot, {
          toValue: 1,
          duration: 950,
          easing: ease,
          useNativeDriver: true,
        }),

        // Zoom starts ~450 ms into cover opening
        Animated.sequence([
          Animated.delay(440),
          Animated.timing(zoomSc, {
            toValue: ZOOM_FILL,
            duration: 820,
            easing: ease,
            useNativeDriver: true,
          }),
        ]),

        // Fade out begins near the end of zoom
        Animated.sequence([
          Animated.delay(1100),
          Animated.timing(wrapOp, {
            toValue: 0,
            duration: 320,
            easing: easeIn,
            useNativeDriver: true,
          }),
        ]),
      ]),
    ]).start(() => onComplete());
  }, []);

  // Pivot at the cover's LEFT edge (spine):
  //   translateX(-MENU_W/2)  →  perspective  →  rotateY  →  translateX(+MENU_W/2)
  const coverDeg = coverRot.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '-178deg'],
  });

  return (
    <Animated.View style={[styles.wrap, { opacity: wrapOp }]}>

      {/* ── TABLE BACKGROUND ── */}
      <Animated.View style={[styles.table, { opacity: tableOp }]}>
        {/* Warm candlelight glow under the menu */}
        <View style={styles.glow} />
        {/* Subtle wood-grain lines */}
        {GRAIN.map((g, i) => (
          <View key={i} style={[styles.grain, g]} />
        ))}
      </Animated.View>

      {/* ── MENU BOOK ── */}
      <Animated.View
        style={[
          styles.menu,
          { transform: [{ scale: menuSc }, { scale: zoomSc }] },
        ]}
      >
        {/* ── INNER PAGE (login mockup, revealed when cover opens) ── */}
        <View style={styles.page}>
          <LoginMock />
        </View>

        {/* ── FRONT COVER (rotates open) ── */}
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            styles.cover,
            {
              backfaceVisibility: 'hidden',
              transform: [
                { translateX: -(MENU_W / 2) },
                { perspective: 750 },
                { rotateY: coverDeg },
                { translateX: MENU_W / 2 },
              ],
            },
          ]}
        >
          {/* Outer gold frame */}
          <View style={styles.coverFrame} />
          {/* Cover branding */}
          <View style={styles.coverBody}>
            <View style={styles.emblem}>
              <Text style={styles.emblemIcon}>🍽️</Text>
            </View>
            <Text style={styles.coverTitle}>HERMES</Text>
            <View style={styles.coverDivider} />
            <Text style={styles.coverSub}>MENU</Text>
          </View>
          {/* Spine gold strip */}
          <View style={styles.coverSpine} />
        </Animated.View>
      </Animated.View>
    </Animated.View>
  );
}

// ─────────────────────────────────────────────────────────────
// Mini login screen inside the menu page
// ─────────────────────────────────────────────────────────────
function LoginMock() {
  return (
    <View style={ls.root}>
      <View style={ls.logoRow}>
        <View style={ls.circle}>
          <Text style={ls.circleIcon}>🍽️</Text>
        </View>
        <Text style={ls.appName}>Hermes</Text>
        <Text style={ls.tagline}>Peça antes. Chegue e já está pronto.</Text>
      </View>

      <View style={ls.card}>
        <Text style={ls.cardTitle}>Entrar</Text>

        <Text style={ls.label}>E-mail</Text>
        <View style={ls.field}>
          <Text style={ls.placeholder}>seu@email.com</Text>
        </View>

        <Text style={ls.label}>Senha</Text>
        <View style={ls.field}>
          <Text style={ls.placeholder}>••••••••</Text>
        </View>

        <View style={ls.btn}>
          <Text style={ls.btnText}>Entrar</Text>
        </View>
      </View>

      <Text style={ls.guest}>Entrar como visitante</Text>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────
// Wood grain preset positions (static, avoid dynamic calculation)
// ─────────────────────────────────────────────────────────────
const GRAIN = [
  { top: '8%',  opacity: 0.05 },
  { top: '19%', opacity: 0.07 },
  { top: '31%', opacity: 0.04 },
  { top: '44%', opacity: 0.06 },
  { top: '57%', opacity: 0.05 },
  { top: '68%', opacity: 0.08 },
  { top: '79%', opacity: 0.04 },
  { top: '91%', opacity: 0.06 },
] as const;

// ─────────────────────────────────────────────────────────────
// Styles
// ─────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  wrap: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: TABLE_BG,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },

  // Table
  table: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: TABLE_BG,
  },
  glow: {
    position: 'absolute',
    alignSelf: 'center',
    top: '30%',
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: '#8B6208',
    opacity: 0.12,
  },
  grain: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: '#7A5C10',
  },

  // Menu book container — NO overflow:hidden (breaks 3D perspective on web)
  menu: {
    width: MENU_W,
    height: MENU_H,
    borderRadius: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.55,
    shadowRadius: 24,
    elevation: 24,
  },

  // Inner page
  page: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#F8F9FA',
    borderRadius: 6,
    overflow: 'hidden',
  },

  // Cover
  cover: {
    backgroundColor: COVER_BG,
    borderRadius: 6,
  },
  coverFrame: {
    position: 'absolute',
    top: 10, bottom: 10, left: 10, right: 10,
    borderWidth: 1,
    borderColor: GOLD,
    borderRadius: 3,
    opacity: 0.45,
  },
  coverBody: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 20,
  },
  emblem: {
    width: 60, height: 60,
    borderRadius: 30,
    borderWidth: 1.5,
    borderColor: GOLD,
    backgroundColor: '#28231A',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: GOLD,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 14,
    elevation: 6,
  },
  emblemIcon: { fontSize: 28 },
  coverTitle: {
    fontSize: 22,
    fontWeight: '300',
    color: CREAM,
    letterSpacing: 8,
  },
  coverDivider: {
    width: 56,
    height: 1,
    backgroundColor: GOLD,
    opacity: 0.55,
  },
  coverSub: {
    fontSize: 9,
    letterSpacing: 5,
    color: GOLD_L,
    opacity: 0.65,
    textTransform: 'uppercase',
  },
  coverSpine: {
    position: 'absolute',
    left: 0, top: 0, bottom: 0,
    width: 3,
    backgroundColor: GOLD,
    opacity: 0.75,
  },
});

// Login mock styles (scaled for MENU_W × MENU_H canvas)
const ls = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    gap: 14,
  },
  logoRow: {
    alignItems: 'center',
    gap: 5,
  },
  circle: {
    width: 48, height: 48,
    borderRadius: 24,
    backgroundColor: PRIMARY,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  circleIcon: { fontSize: 24 },
  appName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2D3436',
    letterSpacing: -0.3,
  },
  tagline: {
    fontSize: 9,
    color: '#868E96',
    textAlign: 'center',
  },
  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    gap: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2D3436',
    marginBottom: 6,
  },
  label: {
    fontSize: 10,
    fontWeight: '500',
    color: '#2D3436',
    marginTop: 4,
  },
  field: {
    height: 34,
    backgroundColor: '#F1F3F5',
    borderRadius: 10,
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  placeholder: {
    fontSize: 10,
    color: '#ADB5BD',
  },
  btn: {
    height: 38,
    backgroundColor: PRIMARY,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 3,
  },
  btnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  guest: {
    fontSize: 10,
    color: '#ADB5BD',
  },
});
