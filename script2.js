document.addEventListener('DOMContentLoaded', () => {
    const surveyQuestions = {
        'q1': { '문과': 'q1-1', '이과': 'q2-1', '예체능': 'q3-1', '융합': 'q4-1' },
        'q1-1': { '사회': '정책제안부', '경제·경영': '비즈니스 인사이트', '독서·토론,문학': '북커스' },
        'q2-1': { '실험·탐구': '사이언티아 / 뉴런', '코딩·AI': '융합사이언스' },
        'q3-1': { '미술·디자인': '아트랩', '미용': '유앤미', '체육활동': '탁구동아리', '방송': '방송부' },
        'q4-1': { '토론·이슈탐구': '인사이트 / 스펙업', '교육·창의활동': '에듀크래프트' }
    };

    const clubData = {
        '융합사이언스': {
            q1: "어떤 활동을 하는 동아리인가요?",
            a1: "우리 동아리는 코딩을 통해 아두이노와 인공지능 등을 제어하는 활동을 합니다.",
            q2: "이 동아리는 어떤 결과를 목표로 삼고 있나요?",
            a2: "저희 동아리는 자율주행차를 만드는 걸 목표로하고 있습니다.",
            q3: "우리 동아리의 장점을 딱 한가지 꼽아본다면 어떤 것이 될까요?",
            a3: "장점은 상상하는 것을 실행할 수 있는 환경이 갖춰진 것입니다."
        },
        '탁구동아리': {
            q1: "어떤 활동을 하는 동아리인가요?",
            a1: "우리 동아리는 일단 탁구를 중점적으로 다양한 체육활동을 하고 있습니다.",
            q2: "이 동아리는 어떤 결과를 목표로 삼고 있나요?",
            a2: "다양한 체육활동을 통해 체력향상 및 다양한 종목에서 다양한 기술을 구사하는 것을 목표하고 있습니다.",
            q3: "우리 동아리의 장점을 딱 한가지 꼽아본다면 어떤 것이 될까요?",
            a3: "우리 동아리의 장점은 농구장과 탁구장을 사용할 수 있는 게 장점입니다."
        },
        '에듀크래프트': {
            q1: "어떤 활동을 하는 동아리인가요?",
            a1: "저희 에듀크래프트 동아리는 이름처럼 ‘교육(Edu)’과 ‘창의적 제작(Craft)’을 결합한 교육 중심 동아리입니다. 직접 수업을 기획하고 진행하면서, 교육 문제에 대해 세계와 함께 고민하고 가르침을 창의적으로 빚어나가자는 뜻을 담고 있습니다. 주로 초등학생들을 대상으로 재능기부 수업을 진행하며 수업 주제는 문학, 과학, 미술 등 다양하고, 멘토들이 스스로 교구를 만들고 프로그램을 설계하면서 수업 전체를 운영합니다. 저희 동아리는 ‘세상을 가르치며 배우는 법’을 함께 고민하는 교육 중심의 동아리입니다.",
            q2: "이 동아리는 어떤 결과를 목표로 삼고 있나요?",
            a2: "저희는 ’배움의 선순환’을 만드는 걸 목표로 하고 있습니다. 멘토들이 수업을 준비하면서 교육의 가치를 직접 느끼고, 아이들에게는 배움의 즐거움을 선물하는 것입니다. 또, 하나의 수업을 완성하기 위해 협동심과 책임감이 정말 중요하다고 생각합니다. 그래서 동아리 안에서는 서로 의지하면서 협력하는 법을 배우고, 나중에는 교사나 교육 리더로 성장할 수 있는 기반을 쌓는 걸 큰 목표로 두고 있습니다.",
            q3: "우리 동아리의 장점을 딱 한 가지 꼽아본다면 어떤 것이 될까요?",
            a3: "한 가지로 말하자면, ‘함께 성장하는 분위기’입니다. 누가 혼자 힘들게 하지 않고, 다 같이 준비하고 고민하면서 성장합니다. 단 한 명의 아이도, 단 한 명의 멘토도 혼자 두지 않는 분위기 속에서 모두가 서로를 돕고 배우며 발전합니다. 수업 준비는 쉽지 않지만, 끝나고 나면 ‘우리가 진짜 하나의 팀이구나’ 하는 뿌듯함이 크고 아이들에게 배움을 주면서 동시에 우리도 배우는 그런 따뜻한 경험을 할 수 있다는 게 에듀크래프트의 가장 큰 매력이라고 생각합니다."
        },
        '인사이트': {
            q1: "어떤 활동을 하는 동아리인가요?",
            a1: "저희 동아리 '인사이트'는 동아리명처럼 세상을 꿰뚫는 통찰력을 기르는 것을 목적으로 만들어진 문이과 융합동아리입니다! 생기부 맞춤형 활동을 하며 예를 들어, 시사 이슈 관련 주제 토론, 대주제를 정하고 유사한 계열 친구들이 모여 하는 미니 융합세션, 미디어리터러시, 정보 전달 포스터 제작 등 다양한 활동들을 해왔습니다.",
            q2: "이 동아리는 어떤 결과를 목표로 삼고 있나요?",
            a2: "저희 동아리는 동아리 부원들이 다각도로 현상을 바라보는 능력과 융합사고력 그리고 진로 역량 강화를 이루어 성장하는 것을 목표로 삼고 있습니다! 뿐만 아니라 다른 사람들과의 협동, 의사소통, 관계형성 등을 통해 서로 좋은 영향력을 주고 받는 상호작용을 원활하게 수행할 수 있는 결과를 목표로 하고 있습니다.",
            q3: "우리 동아리의 장점을 딱 한가지 꼽아본다면 어떤 것이 될까요?",
            a3: "생기부'만큼은 정말 풍성하게 만들 수 있다는 것이 가장 큰 장점이라고 생각합니다. 실제 동아리 활동들을 특목고, 자사고 친구들의 동아리 활동들을 참고해 동아리 활동을 계획한 만큼, 더욱 대학 입시에서 생기부만큼은 정말 잘 챙겨 메리트가 있었다! 라는 얘기가 나올 수 있게 어렵지만 의미 있는 활동들을 많이 진행했습니다."
        },
        '정책제안부': {
            q1: "어떤 활동을 하는 동아리인가요?",
            a1: "우리 동아리는 사회 문제를 분석하고 창의적인 해결책을 제시하는 정책 제안 중심 동아리입니다.",
            q2: "이 동아리는 어떤 결과를 목표로 삼고 있나요?",
            a2: "성남시 정책제안에 참여해 지역 사회의 문제를 발견하고, 현실적이면서도 혁신적인 정책을 제안해 사회에 긍정적인 변화를 만드는 것을 목표로 하고 있습니다.",
            q3: "우리 동아리의 장점을 딱 한가지 꼽아본다면 어떤 것이 될까요?",
            a3: "다양한 진로를 가지고 있는 학생들이 많아 다양한 분야에 흥미를 가지고 정책을 제안할 수 있습니다."
        },
        '비즈니스 인사이트': {
            q1: "어떤 활동을 하는 동아리인가요?",
            a1: "경제, 경영에 대한 이해를 바탕으로 실제 기업 사례를 분석하고 모의주식과 토론을 통해 경제적 사고력을 키우는 동아리입니다.",
            q2: "이 동아리는 어떤 결과를 목표로 삼고 있나요?",
            a2: "동아리 활동을 통해 문제를 다각도로 보고 근거를 들어 설명하는 힘을 기르는 것을 목표로 합니다.",
            q3: "우리 동아리의 장점을 딱 한가지 꼽아본다면 어떤 것이 있을까요?",
            a3: "문제 해결 능력을 키울 수 있습니다."
        },
        '사이언티아': {
            q1: "어떤 활동을 하는 동아리인가요?",
            a1: "화학, 생명 관련 과학실험 및 탐구 활동을 합니다.",
            q2: "이 동아리는 어떤 결과를 목표로 삼고 있나요?",
            a2: "학교 수업시간에는 해보지 못하는 실험이나 추가적인 탐구를 동아리 내에서 진행하여 학생 개인의 탐구 역량을 키우는 것을 목표로 합니다.",
            q3: "우리 동아리의 장점을 딱 한가지 꼽아본다면 어떤 것이 있을까요?",
            a3: "효과적인 생기부를 얻을 수 있습니다."
        },
        '유앤미': {
            q1: "어떤 활동을 하는 동아리인가요?",
            a1: "네일, 메이크업, 헤어, 특수분장 등 미용과 관련된 활동을 직접 해보는 동아리입니다.",
            q2: "이 동아리는 어떤 결과를 목표로 삼고 있나요?",
            a2: "미용의 재미를 알려주고 서로의 개성과 스타일을 존중하며 창의적인 작품을 만듭니다.",
            q3: "우리 동아리의 장점을 딱 한가지 꼽아본다면 어떤 것이 있을까요?",
            a3: "실제로 사용하는 전문적인 제품들로 직접 체험할 수 있고, 자격증이 있는 동아리장, 부장에게 직접 배울 수 있습니다."
        },
        '스펙업': {
            q1: "어떤 활동을 하는 동아리인가요?",
            a1: "동아리 부원들이 관심있어하는 이슈를 토의를 통해 정하고 더욱 심화해서 각자의 탐구 주제를 정합니다. 그리고 여러 매체를 통해서 자신들의 주제를 탐구하고 융합적인 사고를 할 수 있게 합니다. 그리고 마무리로 자신의 의견을 정리해서 보고서를 작성하는 활동을 주로 합니다.",
            q2: "", a2: "", q3: "", a3: ""
        },
        '아트랩': {
            q1: "어떤 활동을 하는 동아리인가요?",
            a1: "미술동아리는 다양한 예술 활동을 통해 표현력과 창의력을 기르고 있습니다. 아크릴 추상화, 도자기 페인팅, 조소 활동, 인물 크로키, 학교 벽화 작업 등 다양한 활동을 합니다.",
            q2: "", a2: "", q3: "", a3: ""
        },
        '방송부': {
            q1: "어떤 활동을 하는 동아리인가요?",
            a1: "방송부는 학교 행사와 주요 소식을 전달하며 기획력과 협동심을 기르는 동아리입니다. 행사 진행 시 아나운서, 음향, 영상 촬영, 편집 등 다양한 역할을 분담하여 팀워크를 발휘하고, 방송 콘텐츠를 직접 기획하고 제작하며 창의적인 아이디어를 실현합니다.",
            q2: "", a2: "", q3: "", a3: ""
        },
        '북커스': {
            q1: "어떤 활동을 하는 동아리인가요?",
            a1: "다양한 분야의 책을 함께 읽고 토론하며 사고력과 표현력을 기르는 동아리입니다. 독서 감상문 작성, 주제별 토론, 독서 캠페인, 독서 퀴즈 대회 등 여러 활동을 통해 생각을 나누고 글쓰기 실력도 키우고 있습니다.",
            q2: "이 동아리는 어떤 결과를 목표로 삼고 있나요?",
            a2: "‘책을 통해 성장하는 사람’을 만드는 것을 목표로 합니다. 책 속 지식을 현실에 적용하고, 토론을 통해 다양한 시각을 배우며, 발표와 글쓰기 능력을 함께 키우는 것을 중요하게 생각합니다.",
            q3: "우리 동아리의 장점을 딱 한가지 꼽아본다면 어떤 것이 있을까요?",
            a3: "서로의 생각을 존중하며 깊이 있는 대화를 나눌 수 있다는 점입니다. 학년과 전공에 상관없이 누구나 자신의 의견을 자유롭게 표현할 수 있고, 이를 통해 사고의 폭이 넓어지는 게 가장 큰 장점입니다."
        },
        '뉴런': {
            q1: "어떤 활동을 하는 동아리인가요?",
            a1: "뉴런 동아리는 크게 생명, 화학으로 나누어 두 가지 분야로 나누어 실험을 정합니다. 실험 전 간단한 PPT로 이해를 돕고, 실험 후 탐구보고서를 통해 궁금한 점을 추가적으로 탐구할 수 있습니다.",
            q2: "", a2: "", q3: "", a3: ""
        }
    };
    
    const app = document.getElementById('app');
    const allScreens = document.querySelectorAll('.question-container');
    let history = ['start-screen'];

    function showScreen(screenId) {
        allScreens.forEach(screen => screen.classList.add('hidden'));
        const screen = document.getElementById(screenId);
        if (screen) {
            screen.classList.remove('hidden');
        }
    }

    function handleNext(e) {
        const currentQuestionId = e.target.dataset.next;
        const selectedOption = document.querySelector(`input[name="${currentQuestionId}"]:checked`);
        if (!selectedOption) {
            alert('옵션을 선택해주세요.');
            return;
        }
        const nextStep = surveyQuestions[currentQuestionId][selectedOption.value];
        const nextIsQuestion = !!document.getElementById(nextStep);

        if (nextIsQuestion) {
            history.push(nextStep);
            showScreen(nextStep);
        } else {
            document.getElementById('result-text').textContent = nextStep;
            history.push('result');
            showScreen('result');
        }
    }

    function handleBack() {
        if (history.length > 1) {
            history.pop();
            const prevScreenId = history[history.length - 1];
            showScreen(prevScreenId);
        }
    }

    function showAllClubs() {
        const container = document.getElementById('club-buttons-container');
        container.innerHTML = ''; // Clear previous buttons
        Object.keys(clubData).forEach(clubName => {
            const button = document.createElement('button');
            button.className = 'club-list-btn';
            button.textContent = clubName;
            button.dataset.club = clubName;
            container.appendChild(button);
        });
        history.push('all-clubs-list');
        showScreen('all-clubs-list');
    }

    function showClubDetail(clubName) {
        const club = clubData[clubName];
        document.getElementById('club-detail-name').textContent = clubName;
        const contentDiv = document.getElementById('club-detail-content');
        
        let contentHTML = '';
        if(club.q1 && club.a1) contentHTML += `<h3>${club.q1}</h3><p>${club.a1}</p>`;
        if(club.q2 && club.a2) contentHTML += `<h3>${club.q2}</h3><p>${club.a2}</p>`;
        if(club.q3 && club.a3) contentHTML += `<h3>${club.q3}</h3><p>${club.a3}</p>`;
        
        contentDiv.innerHTML = contentHTML;
        history.push('club-detail');
        showScreen('club-detail');
    }

    // Event Listeners
    document.getElementById('start-btn').addEventListener('click', () => {
        const firstQuestionId = 'q1';
        history = [firstQuestionId];
        showScreen(firstQuestionId);
    });

    document.getElementById('show-all-clubs-btn').addEventListener('click', showAllClubs);

    app.addEventListener('click', (e) => {
        if (e.target.classList.contains('next-btn')) {
            handleNext(e);
        } else if (e.target.classList.contains('prev-btn')) {
            handleBack();
        } else if (e.target.classList.contains('club-list-btn')) {
            showClubDetail(e.target.dataset.club);
        }
    });

    // Initial state
    showScreen('start-screen');
});