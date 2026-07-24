"use client";

import { useEffect, useRef } from "react";

const EMBED_HTML = `
<div class='tableauPlaceholder' id='viz1784860889901' style='position: relative'>
  <noscript>
    <a href='https://www.nikhilgupta.org.in/'>
      <img alt='GoodNews Dashboard ' src='https://public.tableau.com/static/images/As/Assesment3_17587210464800/GoodNewsDashboard/1_rss.png' style='border: none' />
    </a>
  </noscript>
  <object class='tableauViz' style='display:none;'>
    <param name='host_url' value='https%3A%2F%2Fpublic.tableau.com%2F' />
    <param name='embed_code_version' value='3' />
    <param name='site_root' value='' />
    <param name='name' value='Assesment3_17587210464800/GoodNewsDashboard' />
    <param name='tabs' value='no' />
    <param name='toolbar' value='yes' />
    <param name='static_image' value='https://public.tableau.com/static/images/As/Assesment3_17587210464800/GoodNewsDashboard/1.png' />
    <param name='animate_transition' value='yes' />
    <param name='display_static_image' value='yes' />
    <param name='display_spinner' value='yes' />
    <param name='display_overlay' value='yes' />
    <param name='display_count' value='yes' />
    <param name='language' value='en-US' />
    <param name='filter' value='publish=yes' />
  </object>
</div>`;

// ponytail: mirrors Tableau's own generated embed snippet verbatim; the
// useEffect only exists because a <script> in dangerouslySetInnerHTML never executes.
export default function TableauEmbed() {
  const wrapRef = useRef(null);

  useEffect(() => {
    const divElement = wrapRef.current?.querySelector(".tableauPlaceholder");
    const vizElement = divElement?.getElementsByTagName("object")[0];
    if (!vizElement) return;

    vizElement.style.width = "100%";
    vizElement.style.height =
      divElement.offsetWidth > 500 ? `${divElement.offsetWidth * 0.75}px` : "1927px";

    const script = document.createElement("script");
    script.src = "https://public.tableau.com/javascripts/api/viz_v1.js";
    vizElement.parentNode.insertBefore(script, vizElement);
  }, []);

  return <div ref={wrapRef} dangerouslySetInnerHTML={{ __html: EMBED_HTML }} />;
}
