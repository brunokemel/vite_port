import {
  HeaderContainer,
  Container,
  PromptLine,
  OutputBlock,
  Line,
  Divider,
  Avatar,
  SocialRow,
  SocialLink,
  Cursor,
  ScrollHint,
} from './styled'

const Header = () => {
  return (
    <HeaderContainer id="inicio">
      <Container>
        <Avatar
          src="https://github.com/brunokemel.png"
          alt="Bruno Kemel"
          onError={(e) => {
            e.currentTarget.src = 'https://via.placeholder.com/64/1e1e1e/4ade80?text=BK'
          }}
        />

        {/* Prompt */}
        <PromptLine>
          <span className="user">brunokemel</span>
          <span>@portfolio ~$</span>
          <span className="cmd">cat</span>
          <span className="flag">about.json</span>
        </PromptLine>
 
        {/* Output */}
        <OutputBlock>
          <Line>
            <span className="key">name:</span>
            <span className="val green">"Bruno Kemel"</span>
          </Line>
          <Line>
            <span className="key">role:</span>
            <span className="val">"Desenvolvedor Back-End | Python · Node.js · RPA"</span>
          </Line>
          <Line>
            <span className="key">location:</span>
            <span className="val">"Belém, Pará — Brasil"</span>
          </Line>
          <Line>
            <span className="key">focus:</span>
            <span className="amber">"APIs · Automação · Integrações"</span>
          </Line>
          <Line>
            <span className="key">company:</span>
            <span className="green">"Digital Point · Estágio em Desenvolvimento de Software"</span>
          </Line>
          <Line>
            <span className="key">experience:</span>
            <span className="val">"Desde fev/2026 · Automações e integrações para saúde ocupacional"</span>
          </Line>
          <Line>
            <span className="key">education:</span>
            <span className="val">"Análise e Desenvolvimento de Sistemas · Estácio · Em curso"</span>
          </Line>
 
          <Divider />
 
          <Line>
            <span className="key">stack:</span>
            <span className="blue">["Python", "TypeScript", "Node.js", "FastAPI", "Flask", "PostgreSQL", "React", "Vue.js"]</span>
          </Line>

          <Divider />

          <Line>
            <span className="key">specialties:</span>
            <span className="amber">["APIs REST", "RPA", "Selenium", "Integração de sistemas", "Aplicações desktop"]</span>
          </Line>
 
          <Divider />
 
          <Line>
            <span className="key">bio:</span>
            <span className="val">
              "Desenvolvo APIs, integrações e automações para reduzir tarefas manuais. Na Digital Point, trabalho com Python e Selenium em rotinas de saúde ocupacional. Nos meus projetos, construo soluções com Node.js e TypeScript, integração de pagamentos e aplicações Python para desktop. Também uso React e Vue.js para desenvolver interfaces web."
              <Cursor />
            </span>
          </Line>
 
          <SocialRow>
            <SocialLink href="https://github.com/brunokemel" target="_blank" rel="noopener">
              ⌥ github
            </SocialLink>
            <SocialLink href="https://www.linkedin.com/in/bruno-kemel/" target="_blank" rel="noopener">
              ↗ linkedin
            </SocialLink>
            <SocialLink href="mailto:br.kemel@gmail.com">
              ✉ email
            </SocialLink>
          </SocialRow>
        </OutputBlock>
      </Container>
 
      <ScrollHint>
        <span>scroll</span>
        <span>↓</span>
      </ScrollHint>
    </HeaderContainer>
  )
}
 
export default Header
