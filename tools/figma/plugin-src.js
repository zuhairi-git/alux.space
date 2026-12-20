/* alux.space design system generator for Figma: components and page.
 * Each builder mirrors one file in src/components/ui/ (see the comment above
 * it). Colours bind to the "Alux / Color" variables in their Light values;
 * the theme previews switch them to Dark (Obsidian Emerald) and Colorful
 * (Cosmic Aurora). */

const ONE = { r: 0, g: 0, b: 0, a: 1 };
function black(a) { return withAlpha(ONE, a); }

// ── Button (Button.tsx) ───────────────────────────────────────────────────

const BUTTON_SIZES = {
  sm: { h: "btn-height/sm", px: "btn-padding-inline/sm", gap: "btn-gap/sm", radius: "btn-radius/sm", style: "UI Body/Medium", icon: 16 },
  md: { h: "btn-height/md", px: "btn-padding-inline/md", gap: "btn-gap/md", radius: "btn-radius/md", style: "UI Body/Medium", icon: 16 },
  lg: { h: "btn-height/lg", px: "btn-padding-inline/lg", gap: "btn-gap/lg", radius: "btn-radius/lg", style: "Body/Medium", icon: 20 },
};

async function styleButton(c, variant, hover) {
  const primaryBg = lightValue("btn/primary-bg");
  if (variant === "Primary") {
    fill(c, hover ? "btn/primary-hover" : "btn/primary-bg");
    dropShadows(c, hover
      ? [[0, 2, 4, 0, black(0.15)], [0, 6, 20, 0, withAlpha(primaryBg, 0.3)]]
      : [[0, 1, 2, 0, black(0.1)], [0, 4, 16, 0, withAlpha(primaryBg, 0.2)]]);
    return { fg: "text/on-primary" };
  }
  if (variant === "Secondary") {
    setVarGradient(c, ["base/primary", "gradient/mid"], 90, hover ? 0.2 : 0.1);
    if (hover) stroke(c, "base/primary", 0.5); else stroke(c, "card/border");
    return { fg: "base/primary" };
  }
  if (variant === "Tertiary") {
    if (hover) fill(c, "btn/primary-bg", 0.06);
    return hover ? { fg: "btn/primary-bg" } : { fg: "base/foreground", opacity: 0.7 };
  }
  if (variant === "Cosmic") {
    const g = TOKENS.gradients["--gradient-cosmic"].light;
    if (g) setGradient(c, g); else fill(c, "base/primary");
    c.cornerRadius = 9999;
    await shadow(c, hover ? "shadow-xl" : "shadow-lg");
    return { fg: "text/on-cosmic" };
  }
  if (variant === "Glass") {
    fill(c, "base/primary", hover ? 0.45 : 0.3);
    stroke(c, "base/primary", hover ? 0.55 : 0.4);
    return { fg: "text/on-dark" };
  }
  // Overlay
  fill(c, hover ? "btn/overlay-bg-hover" : "btn/overlay-bg");
  stroke(c, "btn/overlay-border");
  return { fg: "btn/overlay-text" };
}

async function buildButton() {
  const comps = [];
  for (const variant of ["Primary", "Secondary", "Tertiary", "Cosmic", "Glass", "Overlay"]) {
    for (const size of Object.keys(BUTTON_SIZES)) {
      for (const state of ["Default", "Hover", "Disabled"]) {
        const s = BUTTON_SIZES[size];
        const c = component(variantName({ Variant: variant, Size: size, State: state }), {
          dir: "HORIZONTAL", gap: dim(s.gap), px: dim(s.px), h: dim(s.h), align: "CENTER", justify: "CENTER",
        });
        c.setBoundVariable("itemSpacing", V.dim[s.gap].variable);
        c.setBoundVariable("paddingLeft", V.dim[s.px].variable);
        c.setBoundVariable("paddingRight", V.dim[s.px].variable);
        radius(c, s.radius);
        const look = await styleButton(c, variant, state === "Hover");
        if (state === "Disabled") c.opacity = 0.5;
        const left = add(c, icon("sparkle", look.fg, s.icon, look.opacity));
        left.name = "Left icon";
        left.visible = false;
        add(c, await text("Button", s.style, look.fg, "Label", look.opacity));
        const right = add(c, icon("arrow-right", look.fg, s.icon, look.opacity));
        right.name = "Right icon";
        right.visible = false;
        comps.push(c);
      }
    }
  }
  const set = variantSet("Button", comps, 1400);
  bindText(set, "Label", "Button", "Label");
  bindBool(set, "Left icon", false, "Left icon");
  bindBool(set, "Right icon", false, "Right icon");
  set.description = "src/components/ui/Button.tsx. Glass and Overlay are for placement on images. Outline and ghost are aliases of Secondary and Tertiary.";
  return set;
}

async function buildIconButton() {
  const comps = [];
  const sizes = { sm: 16, md: 20, lg: 24 };
  for (const size of Object.keys(sizes)) {
    for (const state of ["Default", "Hover", "Disabled"]) {
      const box = dim("btn-icon-box-size/" + size);
      const c = component(variantName({ Size: size, State: state }), { dir: "HORIZONTAL", w: box, h: box, align: "CENTER", justify: "CENTER" });
      radius(c, "btn-radius/" + size);
      const hover = state === "Hover";
      if (hover) { fill(c, "btn/primary-bg", 0.06); stroke(c, "btn/primary-bg", 0.2); }
      add(c, icon("x", hover ? "btn/primary-bg" : "base/foreground", sizes[size], hover ? null : 0.6));
      if (state === "Disabled") c.opacity = 0.5;
      comps.push(c);
    }
  }
  const set = variantSet("IconButton", comps, 760);
  bindSwap(set, "Icon", ICONS.x, "Icon");
  set.description = "Button variant=\"icon\". Always give it an aria-label in code.";
  return set;
}

// ── Badge (Badge.tsx) ─────────────────────────────────────────────────────

const BADGES = {
  Default: { bg: ["btn/primary-bg", 0.15], fg: ["btn/primary-bg"], border: ["btn/primary-bg", 0.2], dot: ["btn/primary-bg"] },
  Success: { bg: ["status/success-bg"], fg: ["status/success"], border: ["status/success-border"], dot: ["status/success"] },
  Warning: { bg: ["status/warning-bg"], fg: ["status/warning"], border: ["status/warning-border"], dot: ["status/warning"] },
  Error: { bg: ["status/error-bg"], fg: ["status/error"], border: ["status/error-border"], dot: ["status/error"] },
  Info: { bg: ["status/info-bg"], fg: ["status/info"], border: ["status/info-border"], dot: ["status/info"] },
  Outline: { bg: null, fg: ["base/foreground"], border: ["card/border"], dot: ["base/foreground"] },
  Gradient: { gradient: true, fg: ["text/on-dark"], dot: ["text/on-dark"] },
  Glass: { bg: ["badge/glass-bg"], fg: ["badge/glass-text"], border: ["badge/glass-border"], dot: ["text/on-dark"] },
  Overlay: { bg: ["badge/overlay-bg"], fg: ["text/on-dark"], border: ["badge/overlay-border"], dot: ["text/on-dark"] },
  Accent: { bg: ["badge/accent-bg"], fg: ["badge/accent-text"], border: ["badge/accent-border"], dot: ["badge/accent-text"] },
};

async function buildBadge() {
  const comps = [];
  for (const variant of Object.keys(BADGES)) {
    for (const size of ["sm", "md"]) {
      const b = BADGES[variant];
      const c = component(variantName({ Variant: variant, Size: size }), {
        dir: "HORIZONTAL", gap: 6, px: size === "sm" ? 8 : 10, py: size === "sm" ? 2 : 4, align: "CENTER",
      });
      c.cornerRadius = 9999;
      if (b.gradient) {
        setVarGradient(c, ["gradient/start", "gradient/mid", "gradient/end"], 90);
        await shadow(c, "shadow-md");
      } else {
        fill(c, b.bg && b.bg[0], b.bg && b.bg[1]);
        stroke(c, b.border[0], b.border[1]);
      }
      const dot = figma.createEllipse();
      dot.name = "Dot";
      dot.resize(6, 6);
      fill(dot, b.dot[0], b.dot[1]);
      dot.visible = false;
      add(c, dot);
      add(c, await text(variant, "UI Meta/Medium", b.fg[0], "Label", b.fg[1]));
      comps.push(c);
    }
  }
  const set = variantSet("Badge", comps, 1180);
  bindText(set, "Label", "Badge", "Label");
  bindBool(set, "Dot", false, "Dot");
  set.description = "src/components/ui/Badge.tsx. Glass, Overlay and Accent sit on images.";
  return set;
}

// ── Input and Select (Input.tsx, Select.tsx) ──────────────────────────────

function focusRing(node, colorName, alpha) {
  const bg = lightValue("base/background");
  dropShadows(node, [[0, 0, 0, 1, withAlpha(bg, 1)], [0, 0, 0, 3, withAlpha(lightValue(colorName), alpha)]]);
}

async function fieldVariant(kind, state) {
  const c = component(variantName({ State: state }), { dir: "VERTICAL", gap: 6, w: 320 });
  add(c, await text("Label", "UI Body/Medium", "base/foreground", "Label", 0.8), { fillW: true });

  const box = frame("Field", { dir: "HORIZONTAL", gap: 8, px: 14, h: 40, align: "CENTER" });
  radius(box, "md");
  fill(box, "base/background");
  const select = kind === "Select";
  const border = state === "Error" ? ["status/error"]
    : state === "Focus" ? ["btn/primary-bg"]
    : state === "Open" ? ["base/primary"]
    : state === "Hover" ? (select ? ["base/primary", 0.5] : ["btn/primary-bg", 0.4])
    : ["card/border"];
  stroke(box, border[0], border[1]);
  if (state === "Focus") focusRing(box, "btn/primary-bg", 0.25);
  else if (state === "Error") focusRing(box, "status/error", 0.3);
  else if (!select) await shadow(box, "shadow-sm");
  add(c, box, { fillW: true });

  if (!select) {
    const lead = add(box, icon("search", "base/foreground", 16, 0.4));
    lead.name = "Leading icon";
    lead.visible = false;
  }
  add(box, await text(select ? "Select an option" : "Placeholder", "UI Body", "base/foreground", "Value", select ? 0.5 : 0.3), { grow: true });
  if (select) add(box, icon("chevron-down", "base/foreground", 20, 0.5)).name = "Chevron";

  const helper = state === "Error"
    ? await text("Error message", "UI Meta", "status/error", "Helper")
    : await text("Helper text", "UI Meta", "base/foreground", "Helper", select ? 0.6 : 0.5);
  add(c, helper, { fillW: true });
  if (state === "Disabled") c.opacity = 0.5;
  return c;
}

async function buildField(kind) {
  const states = kind === "Select" ? ["Default", "Hover", "Open", "Error", "Disabled"] : ["Default", "Hover", "Focus", "Error", "Disabled"];
  const comps = [];
  for (const state of states) comps.push(await fieldVariant(kind, state));
  const set = variantSet(kind, comps, 1180);
  bindText(set, "Label", "Label", "Label");
  bindText(set, kind === "Select" ? "Value" : "Placeholder", kind === "Select" ? "Select an option" : "Placeholder", "Value");
  bindText(set, "Helper", "Helper text", "Helper");
  bindBool(set, "Show label", true, "Label");
  bindBool(set, "Show helper", false, "Helper");
  if (kind === "Input") bindBool(set, "Leading icon", false, "Leading icon");
  return set;
}

async function buildSelectMenu() {
  const c = component("Select menu", { dir: "VERTICAL", py: 4, w: 320 });
  radius(c, "lg");
  fill(c, "base/background");
  stroke(c, "card/border");
  await shadow(c, "shadow-lg");
  const options = [["Strategy", "Selected"], ["Research", "Active"], ["Design systems", "Default"], ["Prototyping", "Default"]];
  for (const o of options) {
    const row = frame("Option/" + o[1], { dir: "HORIZONTAL", px: 12, py: 8, align: "CENTER" });
    if (o[1] === "Active") fill(row, "btn/primary-bg", 0.1);
    add(row, await text(o[0], o[1] === "Selected" ? "UI Body/Medium" : "UI Body", o[1] === "Selected" ? "btn/primary-bg" : "base/foreground", "Label"), { grow: true });
    add(c, row, { fillW: true });
  }
  c.description = "The open list of Select.tsx: Selected, Active (hover or keyboard) and plain options.";
  return c;
}

// ── Toggle (Toggle.tsx) ───────────────────────────────────────────────────

const TOGGLE = {
  sm: { w: 36, h: 20, thumb: 14, x: 3, y: 3, travel: 16 },
  md: { w: 44, h: 24, thumb: 18, x: 2, y: 3, travel: 22 },
};

async function buildToggle() {
  const comps = [];
  for (const size of Object.keys(TOGGLE)) {
    for (const checked of ["Off", "On"]) {
      for (const disabled of ["No", "Yes"]) {
        const d = TOGGLE[size];
        const on = checked === "On";
        const c = component(variantName({ Size: size, Checked: checked, Disabled: disabled }), { dir: "HORIZONTAL", gap: 12, align: "CENTER" });
        const track = frame("Track");
        track.resize(d.w, d.h);
        track.cornerRadius = 9999;
        fill(track, on ? "base/primary" : "base/foreground", on ? null : 0.25);
        const thumb = figma.createEllipse();
        thumb.name = "Thumb";
        thumb.resize(d.thumb, d.thumb);
        fill(thumb, "text/on-primary");
        await shadow(thumb, "shadow-sm");
        track.appendChild(thumb);
        thumb.x = d.x + (on ? d.travel : 0);
        thumb.y = d.y;
        add(c, track);
        add(c, await text("Toggle label", "UI Body", "base/foreground", "Label", disabled === "Yes" ? 0.5 : 0.8));
        if (disabled === "Yes") track.opacity = 0.5;
        comps.push(c);
      }
    }
  }
  const set = variantSet("Toggle", comps, 1180);
  bindText(set, "Label", "Toggle label", "Label");
  bindBool(set, "Show label", true, "Label");
  return set;
}

// ── Tabs (Tabs.tsx) ───────────────────────────────────────────────────────

async function buildTab() {
  const comps = [];
  for (const state of ["Active", "Inactive"]) {
    for (const withIcon of ["No", "Yes"]) {
      const active = state === "Active";
      const c = component(variantName({ State: state, Icon: withIcon }), { dir: "HORIZONTAL", gap: 8, px: 16, py: 10, align: "CENTER" });
      c.topLeftRadius = c.topRightRadius = dim("radius/lg");
      if (withIcon === "Yes") add(c, icon("sparkle", active ? "btn/primary-bg" : "base/foreground", 16, active ? null : 0.6));
      add(c, await text("Tab", "UI Body/Medium", active ? "btn/primary-bg" : "base/foreground", "Label", active ? null : 0.6));
      if (active) {
        const bar = figma.createRectangle();
        bar.name = "Indicator";
        bar.cornerRadius = 1;
        fill(bar, "btn/primary-bg");
        c.appendChild(bar);
        bar.layoutPositioning = "ABSOLUTE";
        bar.resize(c.width, 2);
        bar.x = 0;
        bar.y = c.height - 2;
        bar.constraints = { horizontal: "STRETCH", vertical: "MAX" };
      }
      comps.push(c);
    }
  }
  const set = variantSet("Tab", comps, 760);
  bindText(set, "Label", "Tab", "Label");
  return set;
}

function tabList(tabSet) {
  const list = frame("Tab list example", { dir: "HORIZONTAL", gap: 4 });
  stroke(list, "card/border");
  list.strokeTopWeight = list.strokeLeftWeight = list.strokeRightWeight = 0;
  list.strokeBottomWeight = 1;
  ["Overview", "Process", "Outcome"].forEach(function (label, i) {
    const inst = defaultVariant(tabSet, { State: i === 0 ? "Active" : "Inactive", Icon: "No" }).createInstance();
    const t = inst.findOne(function (n) { return n.type === "TEXT"; });
    if (t) t.characters = label;
    list.appendChild(inst);
  });
  return list;
}

// ── Alert (Alert.tsx) ─────────────────────────────────────────────────────

const ALERTS = { Info: "info", Success: "check-circle", Warning: "warning", Error: "x-circle" };

async function buildAlert(iconButtonSet) {
  const comps = [];
  for (const variant of Object.keys(ALERTS)) {
    const key = variant.toLowerCase();
    const c = component(variantName({ Variant: variant }), { dir: "HORIZONTAL", gap: 12, px: 16, py: 16, w: 520 });
    radius(c, "lg");
    fill(c, "status/" + key + "-bg");
    stroke(c, "status/" + key + "-border");
    add(c, icon(ALERTS[variant], "status/" + key, 20));
    const col = frame("Content", { dir: "VERTICAL", gap: 4 });
    add(c, col, { grow: true });
    add(col, await text(variant + " title", "UI Body/SemiBold", "status/" + key, "Title"), { fillW: true });
    const body = add(col, await text("A short message that explains what happened and what to do next.", "UI Body", "base/foreground", "Message", 0.8), { fillW: true });
    body.textAutoResize = "HEIGHT";
    const close = defaultVariant(iconButtonSet, { Size: "sm", State: "Default" }).createInstance();
    close.name = "Dismiss";
    close.visible = false;
    add(c, close);
    comps.push(c);
  }
  const set = variantSet("Alert", comps, 1180);
  bindText(set, "Title", "Alert title", "Title");
  bindText(set, "Message", "A short message that explains what happened and what to do next.", "Message");
  bindBool(set, "Show title", true, "Title");
  bindBool(set, "Dismissible", false, "Dismiss");
  return set;
}

// ── Avatar (Avatar.tsx) ───────────────────────────────────────────────────

const AVATARS = { sm: [32, 12, 8, 1], md: [40, 14, 10, 2], lg: [56, 18, 12, 2], xl: [80, 24, 16, 2] };

async function buildAvatar() {
  const comps = [];
  for (const content of ["Initials", "Icon"]) {
    for (const size of Object.keys(AVATARS)) {
      const a = AVATARS[size];
      const c = component(variantName({ Content: content, Size: size }), { dir: "HORIZONTAL", w: a[0], h: a[0], align: "CENTER", justify: "CENTER" });
      c.cornerRadius = 9999;
      fill(c, "base/primary", 0.15);
      stroke(c, "card/border", null, 2);
      if (content === "Initials") add(c, rawText("AZ", a[1], 600, "base/primary", "Initials"));
      else add(c, icon("user", "base/primary", Math.round(a[0] / 2), 0.6));
      const dot = figma.createEllipse();
      dot.name = "Status";
      dot.resize(a[2], a[2]);
      fill(dot, "status/success");
      stroke(dot, "base/background", null, a[3]);
      dot.strokeAlign = "OUTSIDE";
      c.appendChild(dot);
      dot.layoutPositioning = "ABSOLUTE";
      dot.x = a[0] - a[2];
      dot.y = a[0] - a[2];
      dot.visible = false;
      comps.push(c);
    }
  }
  const set = variantSet("Avatar", comps, 760);
  bindText(set, "Initials", "AZ", "Initials");
  bindBool(set, "Status", false, "Status");
  set.description = "Status colours: online status/success, away status/warning, offline palette/gray/400.";
  return set;
}

// ── Modal (Modal.tsx) ─────────────────────────────────────────────────────

async function buildModal(iconButtonSet, buttonSet) {
  const comps = [];
  for (const size of [["sm", 384], ["md", 512], ["lg", 672]]) {
    const c = component(variantName({ Size: size[0] }), { dir: "VERTICAL", w: size[1] });
    radius(c, "2xl");
    fill(c, "base/background");
    stroke(c, "card/border");
    await shadow(c, "shadow-xl");
    c.clipsContent = true;

    const header = frame("Header", { dir: "HORIZONTAL", gap: 12, px: 24, py: 16, align: "CENTER" });
    stroke(header, "card/border");
    header.strokeTopWeight = header.strokeLeftWeight = header.strokeRightWeight = 0;
    header.strokeBottomWeight = 1;
    add(c, header, { fillW: true });
    add(header, rawText("Modal title", 18, 600, "base/foreground", "Title"), { grow: true });
    const close = defaultVariant(iconButtonSet, { Size: "sm", State: "Default" }).createInstance();
    close.name = "Close";
    add(header, close);

    const body = frame("Body", { dir: "VERTICAL", gap: 16, px: 24, py: 16 });
    add(c, body, { fillW: true });
    const p = add(body, await text("Dialog content. Keep the primary action reachable; long content scrolls inside this region.", "UI Body", "base/foreground", "Content", 0.8), { fillW: true });
    p.textAutoResize = "HEIGHT";
    const actions = frame("Actions", { dir: "HORIZONTAL", gap: 8, justify: "MAX" });
    add(body, actions, { fillW: true });
    add(actions, defaultVariant(buttonSet, { Variant: "Tertiary", Size: "md", State: "Default" }).createInstance()).name = "Cancel";
    add(actions, defaultVariant(buttonSet, { Variant: "Primary", Size: "md", State: "Default" }).createInstance()).name = "Confirm";
    comps.push(c);
  }
  const set = variantSet("Modal", comps, 1720);
  bindText(set, "Title", "Modal title", "Title");
  bindBool(set, "Show title", true, "Header");
  bindBool(set, "Show actions", true, "Actions");
  set.description = "src/components/ui/Modal.tsx over a bg-black/50 blurred backdrop.";
  return set;
}

// ── Progress (Progress.tsx) ───────────────────────────────────────────────

async function buildProgress() {
  const comps = [];
  const linear = { sm: 4, md: 8, lg: 12 };
  for (const size of Object.keys(linear)) {
    const c = component(variantName({ Type: "Linear", Size: size }), { dir: "VERTICAL", gap: 6, w: 320 });
    const head = frame("Header", { dir: "HORIZONTAL", align: "CENTER" });
    add(c, head, { fillW: true });
    add(head, await text("Progress", "UI Body/Medium", "base/foreground", "Label", 0.8), { grow: true });
    add(head, await text("60%", "UI Meta/Medium", "base/foreground", "Value", 0.6));
    const track = frame("Track");
    track.resize(320, linear[size]);
    track.cornerRadius = 9999;
    track.clipsContent = true;
    fill(track, "card/border");
    const bar = figma.createRectangle();
    bar.name = "Fill";
    bar.resize(192, linear[size]);
    bar.cornerRadius = 9999;
    fill(bar, "base/primary");
    track.appendChild(bar);
    add(c, track, { fillW: true });
    comps.push(c);
  }
  const circular = { sm: [32, 3], md: [48, 4], lg: [64, 5] };
  for (const size of Object.keys(circular)) {
    const d = circular[size];
    const c = component(variantName({ Type: "Circular", Size: size }));
    c.resize(d[0], d[0]);
    const inner = 1 - (2 * d[1]) / d[0];
    const ring = figma.createEllipse();
    ring.name = "Track";
    ring.resize(d[0], d[0]);
    ring.arcData = { startingAngle: 0, endingAngle: 2 * Math.PI, innerRadius: inner };
    fill(ring, "card/border");
    c.appendChild(ring);
    const arc = figma.createEllipse();
    arc.name = "Fill";
    arc.resize(d[0], d[0]);
    arc.arcData = { startingAngle: -Math.PI / 2, endingAngle: -Math.PI / 2 + 0.6 * 2 * Math.PI, innerRadius: inner };
    fill(arc, "base/primary");
    c.appendChild(arc);
    const v = rawText("60%", size === "sm" ? 9 : 12, 600, "base/foreground", "Value");
    c.appendChild(v);
    v.x = (d[0] - v.width) / 2;
    v.y = (d[0] - v.height) / 2;
    comps.push(c);
  }
  const set = variantSet("Progress", comps, 1180);
  bindBool(set, "Show header", true, "Header");
  return set;
}

// ── Tooltip, Divider (Tooltip.tsx, Divider.tsx) ───────────────────────────

async function buildTooltip() {
  const comps = [];
  for (const placement of ["Top", "Bottom"]) {
    const c = component(variantName({ Placement: placement }), { dir: "VERTICAL", align: "CENTER" });
    const bubble = frame("Bubble", { dir: "HORIZONTAL", px: 12, py: 8 });
    radius(bubble, "md");
    fill(bubble, "palette/gray/900");
    add(bubble, await text("Tooltip text", "UI Body", "text/on-dark", "Text"));
    const arrow = figma.createRectangle();
    arrow.name = "Arrow";
    arrow.resize(8, 8);
    arrow.rotation = 45;
    fill(arrow, "palette/gray/900");
    const holder = frame("Arrow holder", { dir: "HORIZONTAL", w: 12, h: 6, justify: "CENTER" });
    holder.layoutMode = "NONE";
    holder.clipsContent = true;
    holder.appendChild(arrow);
    arrow.x = 6;
    arrow.y = placement === "Top" ? -6 : 1;
    if (placement === "Top") { add(c, bubble); add(c, holder); } else { add(c, holder); add(c, bubble); }
    comps.push(c);
  }
  const set = variantSet("Tooltip", comps, 620);
  bindText(set, "Text", "Tooltip text", "Text");
  set.description = "Hidden on touch devices in code.";
  return set;
}

async function buildDivider() {
  const comps = [];
  for (const type of ["Plain", "Labelled"]) {
    const c = component(variantName({ Type: type }), { dir: "HORIZONTAL", gap: 16, w: 480, align: "CENTER" });
    const line = function () { const r = figma.createRectangle(); r.name = "Line"; r.resize(100, 1); fill(r, "card/border"); return r; };
    add(c, line(), { grow: true });
    if (type === "Labelled") {
      const label = rawText("Section", 12, 500, "base/foreground", "Label", 0.4);
      label.textCase = "UPPER";
      label.letterSpacing = { unit: "PERCENT", value: 5 };
      add(c, label);
      add(c, line(), { grow: true });
    }
    comps.push(c);
  }
  const set = variantSet("Divider", comps, 620);
  bindText(set, "Label", "Section", "Label");
  return set;
}

// ── Card (cards/Card.tsx, globals.css .theme-card*) ───────────────────────

async function buildCard() {
  const comps = [];
  const glow = lightValue("card/shadow-color");
  for (const elevation of ["Flat", "Raised", "Floating"]) {
    for (const state of ["Default", "Hover"]) {
      const hover = state === "Hover";
      const c = component(variantName({ Elevation: elevation, State: state }), { dir: "VERTICAL", gap: 12, px: 40, py: 40, w: 360 });
      radius(c, "3xl");
      setVarGradient(c, ["card/from-bg", "card/to-bg"], 135);
      if (hover) stroke(c, "card/border-hover");
      else stroke(c, "card/border", elevation === "Flat" ? 0.7 : null);
      const layers = elevation === "Flat" ? [] : hover
        ? [[0, 8, 20, -4, black(0.08)], [0, 4, 8, -4, black(0.04)]]
        : [[0, 2, 8, -2, black(0.04)], [0, 1, 3, -1, black(0.02)]];
      if (elevation === "Floating") layers.push([0, 0, 40, 0, withAlpha(glow, hover ? 0.5 : 0.3)]);
      dropShadows(c, layers);
      add(c, await text("Case study", "Kicker", "base/primary", "Kicker"), { fillW: true });
      add(c, await text("Card title", "H4", "base/foreground", "Title"), { fillW: true });
      const body = add(c, await text("A short summary of the work, the decision behind it and the outcome.", "Body Sm", "base/muted-foreground", "Body"), { fillW: true });
      body.textAutoResize = "HEIGHT";
      comps.push(c);
    }
  }
  const set = variantSet("Card", comps, 1240);
  bindText(set, "Kicker", "Case study", "Kicker");
  bindText(set, "Title", "Card title", "Title");
  bindText(set, "Body", "A short summary of the work, the decision behind it and the outcome.", "Body");
  bindBool(set, "Show kicker", true, "Kicker");
  set.description = "Card.tsx / SurfaceCard.tsx: radius 32, gradient card/from-bg to card/to-bg, 1px card/border (hover card/border-hover). The Colorful theme hides the glow.";
  return set;
}

// ── Foundations, previews and page ────────────────────────────────────────

async function section(parent, title, description, content) {
  const s = frame("Section/" + title, { dir: "VERTICAL", gap: 16 });
  add(s, await text(title, "H2", "base/foreground", "Heading"));
  if (description) {
    const d = add(s, await text(description, "Body", "base/muted-foreground", "Description"));
    d.resize(760, d.height);
    d.textAutoResize = "HEIGHT";
  }
  for (const node of [].concat(content)) add(s, node);
  add(parent, s);
  return s;
}

async function colorFoundations() {
  const wrap = frame("Colours", { dir: "VERTICAL", gap: 24 });
  const groups = {};
  for (const t of TOKENS.colors) {
    const parts = t.name.split("/");
    const g = parts.length > 2 ? parts[0] + "/" + parts[1] : parts[0];
    (groups[g] = groups[g] || []).push(t);
  }
  for (const g of Object.keys(groups)) {
    const col = frame("Group/" + g, { dir: "VERTICAL", gap: 8 });
    add(col, await text(g, "Kicker", "base/muted-foreground", "Group"));
    const row = frame("Swatches", { dir: "HORIZONTAL", gap: 12, w: 1400 });
    row.layoutWrap = "WRAP";
    row.counterAxisSpacing = 12;
    row.counterAxisSizingMode = "AUTO";
    for (const t of groups[g]) {
      const sw = frame(t.name, { dir: "VERTICAL", gap: 4, w: 112 });
      const chip = figma.createRectangle();
      chip.name = "Swatch";
      chip.resize(112, 48);
      radius(chip, "md");
      fill(chip, t.name);
      stroke(chip, "border/subtle");
      add(sw, chip);
      add(sw, await text(t.name.split("/").pop(), "UI Meta/Medium", "base/foreground", "Name"), { fillW: true });
      add(sw, await text(t.css, "UI Meta", "base/muted-foreground", "Token"), { fillW: true });
      add(row, sw);
    }
    add(col, row);
    add(wrap, col);
  }
  return wrap;
}

async function typeFoundations() {
  const wrap = frame("Type", { dir: "VERTICAL", gap: 16 });
  for (const name of Object.keys(S.text)) {
    const row = frame(name, { dir: "HORIZONTAL", gap: 24, align: "CENTER" });
    const label = add(row, await text(name, "UI Meta", "base/muted-foreground", "Name"));
    label.resize(140, label.height);
    label.textAutoResize = "HEIGHT";
    add(row, await text("Editorial precision meets living systems", name, "base/foreground", "Sample"));
    add(wrap, row);
  }
  return wrap;
}

async function shapeFoundations() {
  const wrap = frame("Radius and elevation", { dir: "HORIZONTAL", gap: 24, w: 1400 });
  wrap.layoutWrap = "WRAP";
  wrap.counterAxisSpacing = 24;
  wrap.counterAxisSizingMode = "AUTO";
  for (const d of TOKENS.dimensions.filter(function (x) { return x.name.indexOf("radius/") === 0; })) {
    const cell = frame(d.name, { dir: "VERTICAL", gap: 8, align: "CENTER" });
    const box = figma.createRectangle();
    box.resize(96, 96);
    radius(box, d.name);
    fill(box, "primary/100");
    stroke(box, "primary/300");
    add(cell, box);
    add(cell, await text(d.name + " · " + (d.value >= 9999 ? "full" : d.value + "px"), "UI Meta", "base/muted-foreground", "Name"));
    add(wrap, cell);
  }
  for (const key of Object.keys(S.fx)) {
    const cell = frame(key, { dir: "VERTICAL", gap: 8, align: "CENTER" });
    const box = figma.createRectangle();
    box.resize(96, 96);
    radius(box, "lg");
    fill(box, "surface/1");
    await shadow(box, key);
    add(cell, box);
    add(cell, await text(key, "UI Meta", "base/muted-foreground", "Name"));
    add(wrap, cell);
  }
  return wrap;
}

async function themePreview(theme, sets) {
  const f = frame(THEME_TITLE[theme] + " preview", { dir: "VERTICAL", gap: 24, px: 40, py: 40, w: 1400 });
  radius(f, "3xl");
  fill(f, "base/background");
  const row = function (name) {
    const r = frame(name, { dir: "HORIZONTAL", gap: 16, align: "CENTER" });
    r.layoutWrap = "WRAP";
    r.counterAxisSpacing = 16;
    return r;
  };
  add(f, await text(THEME_TITLE[theme], "H3", "base/foreground", "Theme"));
  const buttons = add(f, row("Buttons"), { fillW: true });
  for (const v of ["Primary", "Secondary", "Tertiary", "Cosmic"]) add(buttons, defaultVariant(sets.button, { Variant: v, Size: "md", State: "Default" }).createInstance());
  const badges = add(f, row("Badges"), { fillW: true });
  for (const v of ["Default", "Success", "Warning", "Error", "Info", "Outline", "Gradient"]) add(badges, defaultVariant(sets.badge, { Variant: v, Size: "md" }).createInstance());
  const controls = add(f, row("Controls"), { fillW: true });
  add(controls, defaultVariant(sets.input, { State: "Default" }).createInstance());
  add(controls, defaultVariant(sets.select, { State: "Default" }).createInstance());
  add(controls, defaultVariant(sets.toggle, { Size: "md", Checked: "On", Disabled: "No" }).createInstance());
  add(controls, defaultVariant(sets.progress, { Type: "Circular", Size: "md" }).createInstance());
  const cards = add(f, row("Cards"), { fillW: true });
  add(cards, defaultVariant(sets.card, { Elevation: "Raised", State: "Default" }).createInstance());
  add(cards, defaultVariant(sets.card, { Elevation: "Floating", State: "Hover" }).createInstance());
  add(cards, defaultVariant(sets.alert, { Variant: "Info" }).createInstance());
  applyTheme(f, theme);
  return f;
}

async function preparePage() {
  let page = figma.root.children.find(function (p) { return p.name === PAGE_NAME; });
  if (!page) {
    page = figma.createPage();
    page.name = PAGE_NAME;
  }
  await figma.setCurrentPageAsync(page);
  for (const n of page.children.slice()) if (n.getPluginData(GENERATED_KEY) === "1") n.remove();
  return page;
}

async function main() {
  figma.notify("alux.space: building variables and styles…", { timeout: 2000 });
  await pickFonts();
  await buildColorVariables();
  await buildDimensionVariables();
  await buildTextStyles();
  await buildEffectStyles();

  const page = await preparePage();
  const root = frame(ROOT_NAME, { dir: "VERTICAL", gap: 96, px: 80, py: 80 });
  root.setPluginData(GENERATED_KEY, "1");
  fill(root, "base/background");
  page.appendChild(root);

  const head = frame("Header", { dir: "VERTICAL", gap: 8 });
  add(head, await text("alux.space Design System", "Display", "base/foreground", "Title"));
  add(head, await text("Generated from src/design-system/tokens.css and src/components/ui by tools/figma. Edit the code, then rerun the plugin.", "Lead", "base/muted-foreground", "Subtitle"));
  add(root, head);

  const fontNote = ["display", "text", "mono"].map(function (r) { return r + ": " + FONTS[r].family; }).join(", ");
  const themeNote = V.modes
    ? "Variables in “" + COLOR_COLLECTION + "” with Light, Dark and Colorful modes."
    : "Your Figma plan allows one mode per collection: Light is in “" + COLOR_COLLECTION + "”, the other themes in “" + COLOR_COLLECTION + " Dark” and “" + COLOR_COLLECTION + " Colorful” under the same names.";
  await section(root, "Colour", themeNote, await colorFoundations());
  await section(root, "Type", "Text styles “Alux/…” from the --type-* roles (" + fontNote + "). Fluid sizes use their desktop maximum.", await typeFoundations());
  await section(root, "Radius and elevation", "Radius variables in “" + DIM_COLLECTION + "” and effect styles “Alux/Shadow/…”.", await shapeFoundations());

  const iconRow = buildIcons();
  await section(root, "Icons", "Placeholder strokes for icon slots; the site uses Font Awesome 7 Duotone.", iconRow);

  const sets = {};
  sets.button = await buildButton();
  await section(root, "Button", "Variant × size × state. Heights 36 / 40 / 48 on desktop (44 on touch).", sets.button);
  sets.iconButton = await buildIconButton();
  await section(root, "IconButton", null, sets.iconButton);
  sets.badge = await buildBadge();
  await section(root, "Badge", null, sets.badge);
  sets.input = await buildField("Input");
  await section(root, "Input", "40px on desktop, 44px on mobile.", sets.input);
  sets.select = await buildField("Select");
  await section(root, "Select", null, [sets.select, await buildSelectMenu()]);
  sets.toggle = await buildToggle();
  await section(root, "Toggle", null, sets.toggle);
  sets.tab = await buildTab();
  await section(root, "Tabs", null, [sets.tab, tabList(sets.tab)]);
  sets.alert = await buildAlert(sets.iconButton);
  await section(root, "Alert", null, sets.alert);
  sets.avatar = await buildAvatar();
  await section(root, "Avatar", null, sets.avatar);
  sets.progress = await buildProgress();
  await section(root, "Progress", null, sets.progress);
  sets.tooltip = await buildTooltip();
  await section(root, "Tooltip", null, sets.tooltip);
  sets.divider = await buildDivider();
  await section(root, "Divider", null, sets.divider);
  sets.card = await buildCard();
  await section(root, "Card", null, sets.card);
  sets.modal = await buildModal(sets.iconButton, sets.button);
  await section(root, "Modal", null, sets.modal);

  await section(root, "Themes", "The same components in Obsidian Emerald and Cosmic Aurora.", [
    await themePreview("dark", sets),
    await themePreview("colorful", sets),
  ]);

  figma.viewport.scrollAndZoomIntoView([root]);
  figma.closePlugin(
    "alux.space: " + TOKENS.colors.length + " colours × 3 themes, " + TOKENS.dimensions.length + " dimensions, " +
    Object.keys(S.text).length + " text styles, " + Object.keys(sets).length + " component sets.",
  );
}

main().catch(function (err) {
  console.error(err);
  figma.closePlugin("alux.space plugin failed: " + (err && err.message ? err.message : String(err)));
});
