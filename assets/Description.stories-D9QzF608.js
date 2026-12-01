import{j as r}from"./jsx-runtime-CjKLalhz.js";import{M as o}from"./Main-deCa9WRS.js";import{P as u}from"./PageHeader-i2CdvLuB.js";import{D as s}from"./Description-ASjRlkO6.js";import{D as n}from"./DescriptionData-BUiyB3_e.js";import"./iframe-ChjSKNJm.js";import"./preload-helper-Dp1pzeXC.js";import"./parseISO-BGl-MJHo.js";import"./format-BDD0as5c.js";import"./isSameDay-C9OCNg_L.js";import"./propClasses-CJUCiil5.js";import"./Icon-DIaJEv5k.js";const U={title:"Components/Description",component:s,tags:["autodocs"],argTypes:{},parameters:{controls:{sort:"requiredFirst"}}},i={render:a=>r.jsx(o,{children:r.jsx(s,{...a,children:r.jsx(s.Meta,{term:n[0].term,children:n[0].details})})})},c={render:a=>r.jsx(o,{children:r.jsx(s,{...a,children:r.jsx(s.Meta,{term:n[0].term,useColumns:!0,children:n[0].details})})})},d={render:a=>r.jsx(o,{children:r.jsx(s,{...a,children:r.jsx(s.Accordion,{term:n[0].term,children:n[0].details})})})},t={render:a=>r.jsxs(o,{children:[r.jsx(u,{as:"h2",header:"Description header",size:"md"}),r.jsx(s,{...a,children:n.map(e=>r.jsx(s.Meta,{term:e==null?void 0:e.term,children:e==null?void 0:e.details},e==null?void 0:e.id))})]})},p={render:a=>r.jsxs(o,{children:[r.jsx(u,{as:"h2",header:"Description header",size:"md"}),r.jsx(s,{...a,children:n.map(e=>r.jsx(s.Meta,{term:e==null?void 0:e.term,useColumns:!0,children:e==null?void 0:e.details},e==null?void 0:e.id))})]})},l={render:a=>r.jsxs(o,{children:[r.jsx(u,{as:"h2",header:"Description header",size:"md"}),r.jsx(s,{...a,children:n.map(e=>r.jsx(s.Accordion,{term:e==null?void 0:e.term,children:e==null?void 0:e.details},e==null?void 0:e.id))})]})},m={render:a=>r.jsxs(o,{children:[r.jsx(u,{as:"h2",header:"Description header",size:"md"}),r.jsx(s,{...a,children:n.map(e=>r.jsx(s.Accordion,{term:e==null?void 0:e.term,styleType:"card",children:e==null?void 0:e.details},e==null?void 0:e.id))})]})};var M,h,D;i.parameters={...i.parameters,docs:{...(M=i.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: args => <Main>
      <Description {...args}>
        <Description.Meta term={descMeta[0].term}>{descMeta[0].details}</Description.Meta>
      </Description>
    </Main>
}`,...(D=(h=i.parameters)==null?void 0:h.docs)==null?void 0:D.source}}};var x,g,j;c.parameters={...c.parameters,docs:{...(x=c.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: args => <Main>
      <Description {...args}>
        <Description.Meta term={descMeta[0].term} useColumns>
          {descMeta[0].details}
        </Description.Meta>
      </Description>
    </Main>
}`,...(j=(g=c.parameters)==null?void 0:g.docs)==null?void 0:j.source}}};var A,y,C;d.parameters={...d.parameters,docs:{...(A=d.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: args => <Main>
      <Description {...args}>
        <Description.Accordion term={descMeta[0].term}>{descMeta[0].details}</Description.Accordion>
      </Description>
    </Main>
}`,...(C=(y=d.parameters)==null?void 0:y.docs)==null?void 0:C.source}}};var S,z,P;t.parameters={...t.parameters,docs:{...(S=t.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: args => <Main>
      <PageHeader as="h2" header="Description header" size="md" />
      <Description {...args}>
        {descMeta.map(item => <Description.Meta key={item?.id} term={item?.term}>
            {item?.details}
          </Description.Meta>)}
      </Description>
    </Main>
}`,...(P=(z=t.parameters)==null?void 0:z.docs)==null?void 0:P.source}}};var f,k,H;p.parameters={...p.parameters,docs:{...(f=p.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: args => <Main>
      <PageHeader as="h2" header="Description header" size="md" />
      <Description {...args}>
        {descMeta.map(item => <Description.Meta key={item?.id} term={item?.term} useColumns>
            {item?.details}
          </Description.Meta>)}
      </Description>
    </Main>
}`,...(H=(k=p.parameters)==null?void 0:k.docs)==null?void 0:H.source}}};var T,E,_;l.parameters={...l.parameters,docs:{...(T=l.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: args => <Main>
      <PageHeader as="h2" header="Description header" size="md" />
      <Description {...args}>
        {descMeta.map(item => <Description.Accordion key={item?.id} term={item?.term}>
            {item?.details}
          </Description.Accordion>)}
      </Description>
    </Main>
}`,...(_=(E=l.parameters)==null?void 0:E.docs)==null?void 0:_.source}}};var q,F,O;m.parameters={...m.parameters,docs:{...(q=m.parameters)==null?void 0:q.docs,source:{originalSource:`{
  render: args => <Main>
      <PageHeader as="h2" header="Description header" size="md" />
      <Description {...args}>
        {descMeta.map(item => <Description.Accordion key={item?.id} term={item?.term} styleType="card">
            {item?.details}
          </Description.Accordion>)}
      </Description>
    </Main>
}`,...(O=(F=m.parameters)==null?void 0:F.docs)==null?void 0:O.source}}};const V=["Primary","Columns","Accordion","MultipleStacked","MultipleColumns","MultipleAccordions","MultipleAccordionsCard"];export{d as Accordion,c as Columns,l as MultipleAccordions,m as MultipleAccordionsCard,p as MultipleColumns,t as MultipleStacked,i as Primary,V as __namedExportsOrder,U as default};
