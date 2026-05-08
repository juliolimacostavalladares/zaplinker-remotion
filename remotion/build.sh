#!/bin/bash

# ============================================================================
# ZapLinker Commercial - Build Scripts
# ============================================================================

# Cores para output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}╔════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║   ZapLinker Commercial - Build Tool   ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════╝${NC}"
echo ""

# ============================================================================
# FUNÇÃO: Renderizar formato específico
# ============================================================================
render_format() {
    local format=$1
    local composition=$2
    local output=$3

    echo -e "${YELLOW}📹 Renderizando: ${format}${NC}"

    remotion render \
        remotion/Root \
        "${composition}" \
        "out/${output}.mp4" \
        --codec h264 \
        --crf 18 \
        --preset medium

    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ ${format} renderizado com sucesso!${NC}"
        echo -e "${GREEN}   Arquivo: out/${output}.mp4${NC}"
        echo ""
    else
        echo -e "${RED}❌ Erro ao renderizar ${format}${NC}"
        exit 1
    fi
}

# ============================================================================
# MENU PRINCIPAL
# ============================================================================
echo "Escolha uma opção:"
echo ""
echo "1) Renderizar TODOS os formatos"
echo "2) YouTube (16:9, 35s)"
echo "3) Instagram Reels (9:16, 15s)"
echo "4) TikTok (9:16, 15s)"
echo "5) LinkedIn (1:1, 30s)"
echo "6) YouTube Shorts (9:16, 60s)"
echo "7) Facebook Feed (4:5, 35s)"
echo "8) YouTube Pre-roll (16:9, 6s)"
echo "9) Com Áudio (16:9, 35s)"
echo "10) Preview no navegador"
echo ""
read -p "Opção: " option

case $option in
    1)
        echo -e "${BLUE}🚀 Renderizando TODOS os formatos...${NC}"
        echo ""

        render_format "YouTube" "ZapLinkerCommercial_YouTube" "zaplinker-youtube"
        render_format "Instagram Reels" "ZapLinkerCommercial_InstagramReels" "zaplinker-instagram-reels"
        render_format "TikTok" "ZapLinkerCommercial_TikTok" "zaplinker-tiktok"
        render_format "LinkedIn" "ZapLinkerCommercial_LinkedIn" "zaplinker-linkedin"
        render_format "YouTube Shorts" "ZapLinkerCommercial_YouTubeShorts" "zaplinker-youtube-shorts"
        render_format "Facebook" "ZapLinkerCommercial_Facebook" "zaplinker-facebook"
        render_format "YouTube Pre-roll" "ZapLinkerCommercial_YouTubePreroll" "zaplinker-preroll"

        echo -e "${GREEN}🎉 Todos os formatos renderizados!${NC}"
        echo -e "${GREEN}📁 Arquivos em: out/${NC}"
        ;;
    2)
        render_format "YouTube" "ZapLinkerCommercial_YouTube" "zaplinker-youtube"
        ;;
    3)
        render_format "Instagram Reels" "ZapLinkerCommercial_InstagramReels" "zaplinker-instagram-reels"
        ;;
    4)
        render_format "TikTok" "ZapLinkerCommercial_TikTok" "zaplinker-tiktok"
        ;;
    5)
        render_format "LinkedIn" "ZapLinkerCommercial_LinkedIn" "zaplinker-linkedin"
        ;;
    6)
        render_format "YouTube Shorts" "ZapLinkerCommercial_YouTubeShorts" "zaplinker-youtube-shorts"
        ;;
    7)
        render_format "Facebook" "ZapLinkerCommercial_Facebook" "zaplinker-facebook"
        ;;
    8)
        render_format "YouTube Pre-roll" "ZapLinkerCommercial_YouTubePreroll" "zaplinker-preroll"
        ;;
    9)
        render_format "Com Áudio" "ZapLinkerCommercial_WithAudio" "zaplinker-with-audio"
        ;;
    10)
        echo -e "${BLUE}🌐 Abrindo preview no navegador...${NC}"
        npm run dev
        ;;
    *)
        echo -e "${RED}❌ Opção inválida${NC}"
        exit 1
        ;;
esac

echo ""
echo -e "${GREEN}✨ Processo concluído!${NC}"
