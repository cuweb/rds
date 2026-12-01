import{j as s}from"./jsx-runtime-CjKLalhz.js";import{P as l}from"./PageHeader-i2CdvLuB.js";import{M as H}from"./Main-deCa9WRS.js";import"./iframe-ChjSKNJm.js";import"./preload-helper-Dp1pzeXC.js";import"./parseISO-BGl-MJHo.js";import"./format-BDD0as5c.js";import"./isSameDay-C9OCNg_L.js";import"./propClasses-CJUCiil5.js";const z={title:"Components/Page Header",component:l,tags:["autodocs"],parameters:{controls:{sort:"requiredFirst"}}},e={args:{header:"Page Header",as:"h1",size:"lg",content:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc varius feugiat euismod. Ut ut diam dapibus nisi ullamcorper sollicitudin id vitae turpis.",isWhite:!1,isCenter:!1,noUnderline:!1},render:g=>s.jsx(H,{children:s.jsx(l,{...g})})},r={...e,args:{...e.args,preHeader:"Section introduction"}},a={...r,args:{...r.args,as:"h2",size:"md"}};var i,t,n;e.parameters={...e.parameters,docs:{...(i=e.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    header: 'Page Header',
    as: 'h1',
    size: 'lg',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc varius feugiat euismod. Ut ut diam dapibus nisi ullamcorper sollicitudin id vitae turpis.',
    isWhite: false,
    isCenter: false,
    noUnderline: false
  },
  render: args => {
    return <Main>
        <PageHeader {...args} />
      </Main>;
  }
}`,...(n=(t=e.parameters)==null?void 0:t.docs)==null?void 0:n.source}}};var o,d,m;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
  ...Primary,
  args: {
    ...Primary.args,
    preHeader: 'Section introduction'
  }
}`,...(m=(d=r.parameters)==null?void 0:d.docs)==null?void 0:m.source}}};var c,p,u;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...H1WithPreHeader,
  args: {
    ...H1WithPreHeader.args,
    as: 'h2',
    size: 'md'
  }
}`,...(u=(p=a.parameters)==null?void 0:p.docs)==null?void 0:u.source}}};const M=["Primary","H1WithPreHeader","H2WithPreHeader"];export{r as H1WithPreHeader,a as H2WithPreHeader,e as Primary,M as __namedExportsOrder,z as default};
