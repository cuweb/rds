import{j as r}from"./jsx-runtime-B2YuVusV.js";import{W as s}from"./WideImage-B_tdmgag.js";import{B as o}from"./Button-Cg9D973x.js";import{B as d}from"./ButtonGroup-D1fNGBUh.js";import{M as u}from"./Main-D5p3ahP3.js";import{S as g}from"./Section-Cbvfqjlq.js";import"./iframe-B3aHTrA5.js";import"./preload-helper-Dp1pzeXC.js";import"./PageHeader-BJwRBgSs.js";import"./parseISO-BGl-MJHo.js";import"./format-BDD0as5c.js";import"./isSameDay-C9OCNg_L.js";import"./propClasses-CJUCiil5.js";import"./Icon-DBKWg--X.js";const v={title:"Components/Wide Image",component:s,tags:["autodocs"],parameters:{controls:{sort:"requiredFirst"}}},e={args:{as:"section",title:"Wide Image",image:"https://picsum.photos/id/381/600/400",headerType:"h1",maxWidth:"7xl",opacity:60,focalPointX:50,focalPointY:50,isType:"light",hasWave:!1,hasScroll:!1,noUnderline:!0},render:a=>r.jsx(u,{children:r.jsx(s,{...a,children:r.jsxs(d,{children:[r.jsx(o,{title:"Apply Now"}),r.jsx(o,{title:"Request Information",color:"dark-grey"})]})})})},t={args:{...e.args,as:"div"},render:a=>r.jsx(g,{children:r.jsx(s,{...a,children:r.jsxs(d,{children:[r.jsx(o,{title:"Apply Now"}),r.jsx(o,{title:"Request Information",color:"dark-grey"})]})})})};var i,n,m;e.parameters={...e.parameters,docs:{...(i=e.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    as: 'section',
    title: 'Wide Image',
    image: 'https://picsum.photos/id/381/600/400',
    headerType: 'h1',
    maxWidth: '7xl',
    opacity: 60,
    focalPointX: 50,
    focalPointY: 50,
    isType: 'light',
    hasWave: false,
    hasScroll: false,
    noUnderline: true
  },
  render: args => {
    return <Main>
        <WideImage {...args}>
          <ButtonGroup>
            <Button title="Apply Now" />
            <Button title="Request Information" color="dark-grey" />
          </ButtonGroup>
        </WideImage>
      </Main>;
  }
}`,...(m=(n=e.parameters)==null?void 0:n.docs)==null?void 0:m.source}}};var p,l,c;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    as: 'div'
  },
  render: args => {
    return <Section>
        <WideImage {...args}>
          <ButtonGroup>
            <Button title="Apply Now" />
            <Button title="Request Information" color="dark-grey" />
          </ButtonGroup>
        </WideImage>
      </Section>;
  }
}`,...(c=(l=t.parameters)==null?void 0:l.docs)==null?void 0:c.source}}};const w=["Primary","InsideSection"];export{t as InsideSection,e as Primary,w as __namedExportsOrder,v as default};
