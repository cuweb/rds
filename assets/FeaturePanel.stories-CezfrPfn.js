import{j as e}from"./jsx-runtime-CYnhUPpV.js";import{F as t}from"./FeaturePanel-epiTv-Gj.js";import{M as n}from"./Main-zdU3vz8y.js";import{B as u}from"./ButtonGroup-CdGykDSb.js";import{B as l}from"./Button-B7l1C3JJ.js";import"./iframe-X0_B9g_n.js";import"./preload-helper-Dp1pzeXC.js";import"./propClasses-CJUCiil5.js";import"./PageHeader-B2nbnJfD.js";import"./parseISO-BGl-MJHo.js";import"./format-BDD0as5c.js";import"./isSameDay-C9OCNg_L.js";import"./Icon-rRtZIbeW.js";const U={title:"Components/Feature Panel",component:t,tags:["autodocs"],parameters:{docs:{description:{component:"Use Content for the heading and text, and an optional Aside for media or other content. Set hasImage for an image aside (hidden on mobile), and reverse to place it on the left. The aside takes 50% of the desktop width for images and 25% otherwise. Set objectPosition on the image to control its focal point."}},controls:{sort:"requiredFirst"}}},a={args:{isDark:!0,maxWidth:"7xl"},render:r=>e.jsx(n,{maxWidth:"7xl",children:e.jsx(t,{...r,children:e.jsxs(t.Content,{title:"Accessibility",preHeader:"Collaborative Specialization",children:[e.jsx("p",{children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi quis velit est. Quisque convallis risus sit amet magna auctor luctus."}),e.jsx("p",{children:"Sed tempus, lectus et feugiat venenatis, metus metus placerat urna, at efficitur eros lacus at dui. In suscipit dui eu cursus euismod. Aliquam purus augue, tincidunt aliquet porta id, lobortis at ante."}),e.jsx(u,{children:e.jsx(l,{color:"red",icon:"arrow-right",title:"Upload Your Transcript",type:"button",iconPosition:"right"})})]})})})},i={args:{isDark:!0,maxWidth:"5xl",hasImage:!0},render:r=>e.jsx(n,{maxWidth:"7xl",children:e.jsxs(t,{...r,children:[e.jsxs(t.Content,{title:"Accessibility",preHeader:"Collaborative Specialization",children:[e.jsx("p",{children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi quis velit est. Quisque convallis risus sit amet magna auctor luctus."}),e.jsx("p",{children:"Sed tempus, lectus et feugiat venenatis, metus metus placerat urna, at efficitur eros lacus at dui. In suscipit dui eu cursus euismod. Aliquam purus augue, tincidunt aliquet porta id, lobortis at ante."}),e.jsx(u,{children:e.jsx(l,{color:"red",icon:"arrow-right",title:"Upload Your Transcript",type:"button",iconPosition:"right"})})]}),e.jsx(t.Aside,{children:e.jsx("img",{src:"https://picsum.photos/id/20/1920/840",alt:"Aerial view of Carleton University",style:{objectPosition:"50% 50%"}})})]})})},s={...i,args:{...i.args,isDark:!1,reverse:!0}},o={args:{isDark:!1,maxWidth:"5xl"},render:r=>e.jsx(n,{maxWidth:"7xl",children:e.jsxs(t,{...r,children:[e.jsx(t.Content,{title:"Considering the Biomedical Engineering MEng?",preHeader:"Check your eligibility before you apply",children:e.jsx("p",{children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi quis velit est. Quisque convallis risus sit amet magna auctor luctus."})}),e.jsx(t.Aside,{children:e.jsx(u,{children:e.jsx(l,{color:"red",icon:"arrow-right",title:"Upload Your Transcript",type:"button",iconPosition:"right"})})})]})})};var c,d,p;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    isDark: true,
    maxWidth: '7xl'
  },
  render: args => <Main maxWidth="7xl">
      <FeaturePanel {...args}>
        <FeaturePanel.Content title="Accessibility" preHeader="Collaborative Specialization">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi quis velit est. Quisque convallis risus sit
            amet magna auctor luctus.
          </p>
          <p>
            Sed tempus, lectus et feugiat venenatis, metus metus placerat urna, at efficitur eros lacus at dui. In
            suscipit dui eu cursus euismod. Aliquam purus augue, tincidunt aliquet porta id, lobortis at ante.
          </p>
          <ButtonGroup>
            <Button color="red" icon="arrow-right" title="Upload Your Transcript" type="button" iconPosition="right" />
          </ButtonGroup>
        </FeaturePanel.Content>
      </FeaturePanel>
    </Main>
}`,...(p=(d=a.parameters)==null?void 0:d.docs)==null?void 0:p.source}}};var m,g,h;i.parameters={...i.parameters,docs:{...(m=i.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    isDark: true,
    maxWidth: '5xl',
    hasImage: true
  },
  render: args => <Main maxWidth="7xl">
      <FeaturePanel {...args}>
        <FeaturePanel.Content title="Accessibility" preHeader="Collaborative Specialization">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi quis velit est. Quisque convallis risus sit
            amet magna auctor luctus.
          </p>
          <p>
            Sed tempus, lectus et feugiat venenatis, metus metus placerat urna, at efficitur eros lacus at dui. In
            suscipit dui eu cursus euismod. Aliquam purus augue, tincidunt aliquet porta id, lobortis at ante.
          </p>
          <ButtonGroup>
            <Button color="red" icon="arrow-right" title="Upload Your Transcript" type="button" iconPosition="right" />
          </ButtonGroup>
        </FeaturePanel.Content>
        <FeaturePanel.Aside>
          <img src="https://picsum.photos/id/20/1920/840" alt="Aerial view of Carleton University" style={{
          objectPosition: '50% 50%'
        }} />
        </FeaturePanel.Aside>
      </FeaturePanel>
    </Main>
}`,...(h=(g=i.parameters)==null?void 0:g.docs)==null?void 0:h.source}}};var x,f,b;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
  ...ImageOnRigth,
  args: {
    ...ImageOnRigth.args,
    isDark: false,
    reverse: true
  }
}`,...(b=(f=s.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};var P,j,v;o.parameters={...o.parameters,docs:{...(P=o.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    isDark: false,
    maxWidth: '5xl'
  },
  render: args => <Main maxWidth="7xl">
      <FeaturePanel {...args}>
        <FeaturePanel.Content title="Considering the Biomedical Engineering MEng?" preHeader="Check your eligibility before you apply">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi quis velit est. Quisque convallis risus sit
            amet magna auctor luctus.
          </p>
        </FeaturePanel.Content>
        <FeaturePanel.Aside>
          <ButtonGroup>
            <Button color="red" icon="arrow-right" title="Upload Your Transcript" type="button" iconPosition="right" />
          </ButtonGroup>
        </FeaturePanel.Aside>
      </FeaturePanel>
    </Main>
}`,...(v=(j=o.parameters)==null?void 0:j.docs)==null?void 0:v.source}}};const D=["Primary","ImageOnRigth","ImageOnLeft","WithCallToAction"];export{s as ImageOnLeft,i as ImageOnRigth,a as Primary,o as WithCallToAction,D as __namedExportsOrder,U as default};
