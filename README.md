# Daniel eFootball Collection

**Pacote de desenvolvimento: V4 + V5**

Aplicativo pessoal de coleção eFootball, com identidade visual Stadium, preparado para computador e Android (PWA).

## Recursos do aplicativo
- Base inicial com 363 jogadores e imagens extraídas do álbum HTML V41.
- Navegação entre Visão geral, Minha coleção, Montar elenco, Estatísticas e Configurações.
- Pesquisa e filtros por tipo, posição, liga, time e país.
- Filtros para favoritos e cartas já obtidas.
- Ficha do jogador com estilos ofensivo e defensivo quando disponíveis.
- Montador com formações 4-3-3, 4-2-3-1, 4-4-2 e 3-5-2.
- Seleção de titulares e reservas com imagem, remoção individual e filtros no seletor.
- Favoritos, cartas obtidas e escalação salvos localmente.
- Exportação e importação de backup dos dados pessoais.
- Manifesto PWA e cache offline inicial para estrutura e base de jogadores.

## Como executar localmente
É necessário servir os arquivos por HTTP (não abrir `index.html` diretamente por `file://`).

Com Python, dentro desta pasta (Windows):

```bash
py -m http.server 8080
```

Abra `http://localhost:8080`.

## Dados e privacidade
A base de jogadores fica em `data/players.json`. Favoritos, cartas obtidas e escalações ficam no armazenamento local do navegador/dispositivo e podem ser exportados em backup. Nenhuma conta ou serviço de login é necessário nesta versão.

## Próximas etapas
1. Testar e refinar a experiência visual no computador e no Android.
2. Integrar o repositório remoto do GitHub e um manifesto de versão para atualizar a base sem apagar dados pessoais.
3. Finalizar instalação PWA e sincronização offline.
4. Empacotar para Android com Capacitor.

A sincronização remota ainda não está conectada nesta versão.


## V4 + V5
- Bandeiras extraídas da versão HTML V41: 48 arquivos locais e a bandeira da Inglaterra carregada pela URL original da V41.
- Escudo genérico cinza idêntico ao da V41 para jogadores marcados como SEM CLUBE.
- Mapa de escudos e aliases reaproveitado da V41; os escudos adicionais são procurados na fonte pública de logos quando houver internet. Os endereços externos de escudos exigem conexão.
- Pesquisa sem distinção de acentos, ordenação por nome/raridade/time/país/posição e contagem real dos resultados filtrados.
- Estatísticas ampliadas com progresso da coleção, cartas restantes, clubes e países.
- Os dados pessoais continuam no armazenamento local `dec-personal-v1`; a atualização da base não substitui favoritos, cartas obtidas ou escalações.
