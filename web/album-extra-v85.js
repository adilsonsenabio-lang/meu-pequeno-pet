// Álbum V85: quatro mascotes novos e três objetos redesenhados.
// IDs antigos e imagens originais permanecem disponíveis para saves anteriores.
export const NEW_ALBUM_MASCOTS = Object.freeze({
  mini_dragon: 'Dragãozinho',
  axolotl: 'Axolote sorridente',
  ghostling: 'Fantasminha',
  mushroom: 'Cogumelinho'
});

const svg = (name, art) => '<span class="v85-art v85-' + name + '"><svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">' + art + '</svg></span>';
const sparkle = '<path d="M53 7h3v4h4v3h-4v4h-3v-4h-4v-3h4Z" fill="#fff5ba"/><rect x="47" y="20" width="3" height="3" fill="#b9fcfc"/>';

const ARTS = {
  mini_dragon: [
    '<ellipse cx="32" cy="55" rx="18" ry="3" fill="#29284c" opacity=".28"/>',
    '<g class="v85-tail"><path d="M19 38H9v-5H5v6h4v6h10v-3Z" fill="#263955"/><path d="M16 36H9v4h10v-4Z" fill="#48a99f"/><path d="M7 31h6l-3 5Z" fill="#ffe399"/></g>',
    '<g class="v85-wing"><path d="M28 35 17 16l-7 4 4 8-2 8 11 6Z" fill="#34366c"/><path d="M26 34 17 20l-4 1 5 8-3 6 7 3Z" fill="#aa92e9"/><path d="m17 20-3 1 5 7-3 3Z" fill="#e9c5ff"/></g>',
    '<path d="M23 32h17v4h6v12h-7v6H24v-4h-7V39h6Z" fill="#263955"/>',
    '<path d="M25 34h15v4h5v10h-7v5H25v-5h-6v-8h6Z" fill="#49b5a2"/>',
    '<path d="M33 36h7v4h3v9h-8v-3h-3Z" fill="#f7d89a"/><rect x="25" y="50" width="6" height="5" fill="#2f626f"/><rect x="37" y="50" width="6" height="5" fill="#2f626f"/>',
    '<path d="M20 24h7v-4h14v4h6v6h3v12h-4v4H25v-4h-7V30h2Z" fill="#283c64"/>',
    '<path d="M22 25h7v-4h11v4h5v6h3v9h-5v4H26v-4h-6v-9h2Z" fill="#62cfb7"/><path d="M23 27h16v3H23Z" fill="#adffdb"/>',
    '<path d="M24 23v-7h4v7Zm12 0v-8h4v8Z" fill="#ffe7a0"/><path d="M24 18v5h4v-5Zm12-1v6h4v-6Z" fill="#d3a569"/>',
    '<rect x="34" y="29" width="7" height="9" rx="2" fill="#2a2c5e"/><rect class="v85-blink" x="37" y="30" width="3" height="6" fill="#fffdf6"/><rect x="39" y="31" width="2" height="2" fill="#fff"/>',
    '<path d="M42 40h4v2h-4Zm-4 3h6v2h-6Z" fill="#f48f9d"/><rect x="24" y="39" width="4" height="2" fill="#f8a4b6"/>',
    sparkle
  ].join(''),
  axolotl: [
    '<ellipse cx="31" cy="55" rx="17" ry="3" fill="#34335c" opacity=".27"/>',
    '<g class="v85-tail"><path d="M18 41H9v-5H5v-5h7v4h10Z" fill="#4b3f7b"/><path d="M17 38h-7v-5h-3v-2h8v4h6Z" fill="#8de3ef"/><path d="M8 32v6h6" stroke="#eea9dc" stroke-width="3" fill="none"/></g>',
    '<path d="M22 37h21v5h4v9h-8v4H25v-4h-8v-8h5Z" fill="#5f447a"/><path d="M24 39h17v5h4v6h-8v3H26v-3h-7v-6h5Z" fill="#ef96c9"/>',
    '<path d="M13 29H8v-7H5v-4h8v6h5Zm38 0h5v-7h3v-4h-8v6h-5Z" fill="#a86bad"/><path d="M10 30v-9h4v7Zm41 0v-9h-4v7Z" fill="#ffbbdb"/>',
    '<path d="M18 22h7v-3h16v3h6v7h4v15h-5v5H18v-5h-5V29h5Z" fill="#5b3c76"/>',
    '<path d="M20 23h6v-3h14v3h5v8h4v11h-5v5H20v-5h-5V31h5Z" fill="#ffafd5"/><path d="M22 23h18v4H22Z" fill="#ffdfef"/>',
    '<rect x="22" y="32" width="6" height="7" fill="#35335e"/><rect x="37" y="32" width="6" height="7" fill="#35335e"/><rect class="v85-blink" x="24" y="32" width="2" height="4" fill="#fff"/><rect x="39" y="32" width="2" height="4" fill="#fff"/>',
    '<path d="M30 40h5v2h-5Zm-2 3h9v2h-9Z" fill="#98506f"/><rect x="17" y="40" width="5" height="3" fill="#f2779b"/><rect x="43" y="40" width="4" height="3" fill="#f2779b"/>',
    '<rect x="22" y="51" width="6" height="4" fill="#b9749c"/><rect x="37" y="51" width="6" height="4" fill="#b9749c"/>',
    '<path d="M11 14h3v5h3v3h-6Zm44 0h-3v5h-3v3h6Z" fill="#f7d9fc"/>',sparkle
  ].join(''),
  ghostling: [
    '<ellipse cx="31" cy="56" rx="16" ry="3" fill="#292951" opacity=".23"/>',
    '<g class="v85-body"><path d="M20 15h7v-4h12v4h7v6h5v28h-5v6l-6-4-7 4-7-4-7 4-5-6V21h6Z" fill="#4b4383"/>',
    '<path d="M22 17h7v-4h8v4h7v6h5v24h-5v6l-6-4-6 5-6-5-6 4-4-6V23h6Z" fill="#b6b8ff"/>',
    '<path d="M21 22h5v-4h10v3H24v18h-4Z" fill="#f3f2ff"/><path d="M44 29h5v15h-5Z" fill="#8c91d5"/>',
    '<path d="M16 35h-5v8h8v-5Zm33 0h5v8h-8v-5Z" fill="#7f7fd3"/><path d="M12 39h6v3h-6Zm35 0h6v3h-6Z" fill="#dadbff"/>',
    '<rect x="24" y="29" width="6" height="10" fill="#333058"/><rect x="37" y="29" width="6" height="10" fill="#333058"/><rect class="v85-blink" x="26" y="30" width="2" height="4" fill="#fff"/><rect x="39" y="30" width="2" height="4" fill="#fff"/>',
    '<path d="M30 40h6v2h-6Zm-2 2h10v2H28Z" fill="#695a88"/><rect x="19" y="40" width="4" height="3" fill="#e9a8d7"/><rect x="44" y="40" width="4" height="3" fill="#e9a8d7"/>',
    '<path d="M32 7h3v4h4v3h-4v4h-3v-4h-4v-3h4Z" fill="#ffe18e"/>',sparkle,'</g>'
  ].join(''),
  mushroom: [
    '<ellipse cx="32" cy="55" rx="17" ry="3" fill="#28294d" opacity=".25"/>',
    '<g class="v85-body"><path d="M24 34h17v5h5v14H20V39h4Z" fill="#483d68"/><path d="M26 35h13v5h5v11H22V40h4Z" fill="#fff0c8"/>',
    '<path d="M25 50h6v5h-9v-3Zm14 0h-6v5h9v-3Z" fill="#745c83"/>',
    '<path d="M12 27h5v-9h7v-5h15v5h7v9h5v11H12Z" fill="#442f68"/><path d="M14 28h5v-9h7v-4h11v4h7v9h5v8H14Z" fill="#b6588d"/>',
    '<path d="M18 28h4v-7h9v-4h5v4h-9v7h-9Z" fill="#fca7bd"/><path d="M38 22h5v6h-5Zm-9 1h5v5h-5Zm-12 8h5v3h-5Z" fill="#fff0c7"/>',
    '<path d="M16 35h31v4H16Z" fill="#ffe4bd"/><path d="M19 36h26v2H19Z" fill="#75507a"/>',
    '<rect x="24" y="41" width="5" height="7" fill="#3c3158"/><rect x="37" y="41" width="5" height="7" fill="#3c3158"/><rect class="v85-blink" x="26" y="41" width="2" height="3" fill="#fff"/><rect x="39" y="41" width="2" height="3" fill="#fff"/>',
    '<path d="M31 49h4v2h-4Z" fill="#9b6a7b"/><rect x="20" y="46" width="3" height="2" fill="#f2a1b3"/><rect x="43" y="46" width="3" height="2" fill="#f2a1b3"/>',
    '<path d="M13 39h-3v5h6v-4Zm38 0h3v5h-6v-4Z" fill="#f7d1b7"/>',sparkle,'</g>'
  ].join(''),
  drum: [
    '<path d="M13 25h38v29H13Z" fill="#4c407a"/><path d="M16 28h32v23H16Z" fill="#9279d8"/><path d="M21 16h8v-6h6v6h8v9H21Z" fill="#57447f"/><path d="M24 18h16v5H24Z" fill="#d6b7ff"/>',
    '<path d="M9 25h46v5H9Z" fill="#fee0a4"/><path d="M18 33h8v18h-8Zm20 0h8v18h-8Z" fill="#d7bbef"/><path d="M27 37h10v14H27Z" fill="#644882"/><path d="M30 42h4v5h-4Z" fill="#ffc979"/>',
    '<path d="M17 21V9h4v12Zm26 0V9h4v12Z" fill="#5b4585"/><path d="M20 10h11v5H20Zm27 0h8v5h-8Z" fill="#ff9cc8"/>',
    '<rect x="22" y="33" width="4" height="6" fill="#fff7c9"/><rect x="38" y="33" width="4" height="6" fill="#fff7c9"/>',sparkle
  ].join(''),
  instrument: [
    '<path d="M7 27 31 9l26 18v6H7Z" fill="#4b416b"/><path d="M11 27 31 13l22 14Z" fill="#dd8fbd"/><path d="M11 32h42v23H11Z" fill="#55426c"/><path d="M14 33h36v19H14Z" fill="#f6d8b6"/>',
    '<path d="M25 35h15v15H25Z" fill="#4f617e"/><path d="M28 38h9v10h-9Z" fill="#a6e1dc"/><rect x="29" y="37" width="7" height="2" fill="#fef4d5"/>',
    '<g class="v85-wing"><path d="M35 36h9v5h4v4h-4v5H28v-5h3v-6h4Z" fill="#425d80"/><path d="M36 38h7v5h3v3h-4v2H32v-4h3Z" fill="#6bbcb5"/><rect x="41" y="40" width="2" height="2" fill="#fff"/><rect x="42" y="41" width="2" height="2" fill="#32304c"/><path d="M34 46h7v2h-7Z" fill="#eeb680"/></g>',
    '<rect x="16" y="49" width="32" height="3" fill="#d2a66c"/>',sparkle
  ].join(''),
  gift: [
    '<ellipse cx="32" cy="56" rx="20" ry="3" fill="#2a294b" opacity=".22"/>',
    '<path d="M11 29h42v25H11Z" fill="#3b416b"/><path d="M14 32h36v18H14Z" fill="#b67e57"/><path d="M17 35h30v4H17Z" fill="#f5c287"/><rect x="16" y="44" width="32" height="3" fill="#d99c67"/>',
    '<g class="v85-lid"><path d="M8 23h48v12H8Z" fill="#3b416b"/><path d="M11 25h42v7H11Z" fill="#ffe2aa"/><rect x="14" y="28" width="35" height="2" fill="#d89e6c"/>',
    '<path d="M25 23v-6h-7v-6h9v3h6v9Zm14 0v-6h7v-6h-9v3h-6v9Z" fill="#c77eae"/><path d="M27 17h10v8H27Z" fill="#fff2c7"/></g>',
    '<rect x="29" y="35" width="7" height="15" fill="#6d5284"/><rect x="30" y="41" width="5" height="6" fill="#ffebae"/>',sparkle
  ].join('')
};

export function albumExtraArt(kind) {
  if (!Object.hasOwn(ARTS, kind)) return '';
  return svg(kind, ARTS[kind]);
}
