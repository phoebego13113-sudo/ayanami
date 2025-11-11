// 元素数据库
const elementsData = {
    'H': {
        name: '氢',
        fullName: 'Hydrogen',
        number: 1,
        weight: 1.008,
        category: '非金属',
        description: '宇宙中最丰富的元素，纯真而充满能量...'
    },
    'C': {
        name: '碳',
        fullName: 'Carbon',
        number: 6,
        weight: 12.01,
        category: '非金属',
        description: '生命的基础，变化多端的万人迷...'
    },
    'O': {
        name: '氧',
        fullName: 'Oxygen',
        number: 8,
        weight: 16.00,
        category: '非金属',
        description: '生命不可或缺的伙伴，温柔但强大...'
    },
    'Na': {
        name: '钠',
        fullName: 'Sodium',
        number: 11,
        weight: 22.99,
        category: '碱金属',
        description: '活泼的火焰使者，遇水即燃...'
    }
};

// 当前选中的元素
let currentElement = 'Na';

// 游戏状态
let gameState = {
    unlockedElements: ['H', 'C', 'O', 'Na'],
    currentDialogue: 0,
    affectionLevels: {
        'H': 50,
        'C': 30,
        'O': 45,
        'Na': 65
    }
};

// 对话数据示例
const dialogues = {
    'Na': [
        {
            speaker: '钠 (Na)',
            text: '"喂！不要再拿水靠近我了！上次你不小心洒了一杯水在我身上，差点把实验室炸掉！虽然...虽然我知道你是关心我，想帮我降温，但是...我真的很怕水啊！"',
            choices: [
                { text: '🤝 "对不起，我会更小心的..."', hint: '[友好] 好感度 +5' },
                { text: '😏 "那你最喜欢和谁在一起呢？"', hint: '[好奇] 解锁知识点：钠的化合反应' },
                { text: '🧪 "我可以给你找个保护性的环境..."', hint: '[科学] 解锁知识点：钠的保存方法' }
            ]
        },
        {
            speaker: '钠 (Na)',
            text: '"其实...我最喜欢和氯在一起。虽然TA的性格有点强势，但当我们结合时，会产生非常稳定的盐...那种感觉很安心。"',
            choices: [
                { text: '💕 "看来你们很般配呢！"', hint: '[支持] 好感度 +10' },
                { text: '🤔 "为什么你们会如此稳定？"', hint: '[求知] 解锁知识点：离子键' }
            ]
        },
        {
            speaker: '钠 (Na)',
            text: '"谢谢你理解我...有时候，活泼的性格也是一种负担。但是，正因为如此，我才能在这个世界上发挥独特的作用，对吧？"',
            choices: [
                { text: '✨ "每个元素都有自己的价值！"', hint: '[鼓励] 好感度 +15' },
                { text: '📚 "能告诉我更多关于你的故事吗？"', hint: '[深入] 解锁新章节' }
            ]
        }
    ]
};

// 屏幕切换函数
function showScreen(screenId) {
    // 隐藏所有屏幕
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // 显示目标屏幕
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
        
        // 如果是游戏屏幕，初始化对话
        if (screenId === 'game-screen') {
            initDialogue();
        }
    }
}

// 选择元素
function selectElement(elementSymbol) {
    currentElement = elementSymbol;
    
    // 检查元素是否已解锁
    if (!gameState.unlockedElements.includes(elementSymbol)) {
        showNotification('该元素尚未解锁！');
        return;
    }
    
    // 更新元素详情页面
    updateElementDetail(elementSymbol);
    
    // 显示元素详情页面
    showScreen('element-detail');
}

// 更新元素详情
function updateElementDetail(elementSymbol) {
    const element = elementsData[elementSymbol];
    if (!element) return;
    
    // 这里可以动态更新元素详情页面的内容
    console.log('显示元素详情:', element);
}

// 初始化对话
function initDialogue() {
    const dialogueData = dialogues[currentElement];
    if (!dialogueData) return;
    
    gameState.currentDialogue = 0;
    displayDialogue(0);
}

// 显示对话
function displayDialogue(index) {
    const dialogueData = dialogues[currentElement];
    if (!dialogueData || index >= dialogueData.length) return;
    
    const dialogue = dialogueData[index];
    
    // 更新对话内容
    document.querySelector('.speaker-name').textContent = dialogue.speaker;
    document.querySelector('#dialogue-content').textContent = dialogue.text;
    
    // 更新选项
    const choicesContainer = document.querySelector('.choices-container');
    choicesContainer.innerHTML = '';
    
    dialogue.choices.forEach((choice, i) => {
        const choiceBox = document.createElement('div');
        choiceBox.className = 'choice-box';
        choiceBox.onclick = () => makeChoice(i + 1);
        
        choiceBox.innerHTML = `
            <div class="choice-text">${choice.text}</div>
            <div class="choice-hint">${choice.hint}</div>
        `;
        
        choicesContainer.appendChild(choiceBox);
    });
}

// 做出选择
function makeChoice(choiceNum) {
    console.log('选择了选项:', choiceNum);
    
    // 显示知识点弹窗（演示）
    if (choiceNum === 2 || choiceNum === 3) {
        showKnowledgePopup();
    }
    
    // 更新好感度
    updateAffection(5);
    
    // 播放音效（如果有）
    playSound('choice');
    
    // 进入下一段对话
    gameState.currentDialogue++;
    
    setTimeout(() => {
        if (gameState.currentDialogue < dialogues[currentElement].length) {
            displayDialogue(gameState.currentDialogue);
        } else {
            showNotification('本章节已完成！🎉');
            setTimeout(() => {
                showScreen('element-detail');
            }, 2000);
        }
    }, 500);
}

// 显示知识点弹窗
function showKnowledgePopup() {
    const popup = document.querySelector('.knowledge-popup');
    popup.style.display = 'block';
    popup.classList.add('show');
    
    // 5秒后自动关闭
    setTimeout(() => {
        popup.classList.remove('show');
        setTimeout(() => {
            popup.style.display = 'none';
        }, 500);
    }, 5000);
}

// 关闭知识点弹窗
document.querySelector('.close-popup')?.addEventListener('click', function() {
    const popup = document.querySelector('.knowledge-popup');
    popup.classList.remove('show');
    setTimeout(() => {
        popup.style.display = 'none';
    }, 500);
});

// 更新好感度
function updateAffection(amount) {
    if (gameState.affectionLevels[currentElement]) {
        gameState.affectionLevels[currentElement] += amount;
        
        // 更新UI
        const affectionFill = document.querySelector('.affection-fill');
        if (affectionFill) {
            const percentage = (gameState.affectionLevels[currentElement] / 100) * 100;
            affectionFill.style.width = percentage + '%';
        }
        
        // 显示提示
        showNotification(`好感度 +${amount}！当前：${gameState.affectionLevels[currentElement]}/100`);
    }
}

// 显示通知
function showNotification(message) {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(99, 102, 241, 0.95);
        color: white;
        padding: 15px 30px;
        border-radius: 10px;
        font-size: 1.1em;
        z-index: 10000;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        animation: slideDown 0.5s ease;
    `;
    
    document.body.appendChild(notification);
    
    // 3秒后移除
    setTimeout(() => {
        notification.style.animation = 'slideUp 0.5s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 500);
    }, 3000);
}

// 播放音效（占位函数）
function playSound(soundName) {
    // 这里可以添加真实的音效播放逻辑
    console.log('播放音效:', soundName);
}

// 对话框点击继续
document.querySelector('.dialogue-box')?.addEventListener('click', function(e) {
    if (e.target.closest('.dialogue-continue')) {
        // 如果还有对话，继续下一段
        // 这里可以添加自动推进对话的逻辑
    }
});

// 添加键盘快捷键
document.addEventListener('keydown', function(e) {
    // ESC键返回主菜单
    if (e.key === 'Escape') {
        const currentScreen = document.querySelector('.screen.active');
        if (currentScreen && currentScreen.id !== 'main-menu') {
            showScreen('main-menu');
        }
    }
    
    // 数字键1-3选择选项
    if (e.key >= '1' && e.key <= '3') {
        const choiceNum = parseInt(e.key);
        const choices = document.querySelectorAll('.choice-box');
        if (choices[choiceNum - 1]) {
            choices[choiceNum - 1].click();
        }
    }
    
    // 空格键继续对话
    if (e.key === ' ') {
        const dialogueBox = document.querySelector('.dialogue-box');
        if (dialogueBox && document.querySelector('.screen.active')?.id === 'game-screen') {
            e.preventDefault();
            // 可以添加继续对话的逻辑
        }
    }
});

// 添加动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
    
    @keyframes slideUp {
        from {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        to {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
    }
`;
document.head.appendChild(style);

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    console.log('元素之恋 - 游戏已加载');
    console.log('已解锁元素:', gameState.unlockedElements);
    
    // 显示欢迎消息
    setTimeout(() => {
        showNotification('欢迎来到元素之恋！🎮');
    }, 500);
});

// 保存游戏进度
function saveGame() {
    localStorage.setItem('elementGameSave', JSON.stringify(gameState));
    showNotification('游戏已保存！💾');
}

// 加载游戏进度
function loadGame() {
    const savedData = localStorage.getItem('elementGameSave');
    if (savedData) {
        gameState = JSON.parse(savedData);
        showNotification('游戏进度已加载！📂');
    }
}

// 设置相关函数
function updateVolume(type, value) {
    const labels = {
        'master': '主音量',
        'bgm': '背景音乐',
        'sfx': '音效',
        'voice': '语音'
    };
    
    // 更新显示值
    const settingItems = document.querySelectorAll('.setting-item');
    settingItems.forEach(item => {
        const label = item.querySelector('.setting-label span:first-child');
        if (label && label.textContent === labels[type]) {
            const valueSpan = item.querySelector('.setting-value');
            if (valueSpan) {
                valueSpan.textContent = value + '%';
            }
        }
    });
    
    console.log(`${labels[type]}设置为: ${value}%`);
}

function updateTextSpeed(value) {
    const speedNames = {
        'slow': '慢速',
        'medium': '中速',
        'fast': '快速',
        'instant': '瞬间显示'
    };
    console.log(`文字速度设置为: ${speedNames[value]}`);
}

function updateAutoSpeed(value) {
    const settingItems = document.querySelectorAll('.setting-item');
    settingItems.forEach(item => {
        const label = item.querySelector('.setting-label span:first-child');
        if (label && label.textContent === '自动播放速度') {
            const valueSpan = item.querySelector('.setting-value');
            if (valueSpan) {
                valueSpan.textContent = value + '秒';
            }
        }
    });
    console.log(`自动播放速度设置为: ${value}秒`);
}

function toggleFullscreen(checked) {
    if (checked) {
        if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen();
        }
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        }
    }
    console.log(`全屏模式: ${checked ? '开启' : '关闭'}`);
}

function toggleKnowledgeTips(checked) {
    console.log(`知识点提示: ${checked ? '开启' : '关闭'}`);
}

function toggleSkipRead(checked) {
    console.log(`跳过已读文本: ${checked ? '开启' : '关闭'}`);
}

function toggleChoiceHints(checked) {
    console.log(`选项分支提示: ${checked ? '开启' : '关闭'}`);
}

function updateDifficulty(value) {
    const difficultyNames = {
        'easy': '简单',
        'normal': '普通',
        'hard': '困难'
    };
    showNotification(`难度模式已设置为: ${difficultyNames[value]}`);
}

function updateAIModel(value) {
    const modelNames = {
        'local': '本地Stable Diffusion',
        'leonardo': 'Leonardo.AI',
        'midjourney': 'Midjourney',
        'custom': '自定义API'
    };
    showNotification(`AI模型已切换为: ${modelNames[value]}`);
}

function exportData() {
    const data = JSON.stringify(gameState, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'element-game-data.json';
    a.click();
    showNotification('数据导出成功！📤');
}

function confirmReset() {
    if (confirm('确定要重置所有游戏数据吗？此操作不可撤销！')) {
        localStorage.clear();
        gameState = {
            unlockedElements: ['H'],
            currentDialogue: 0,
            affectionLevels: {
                'H': 0
            }
        };
        showNotification('游戏数据已重置！');
        setTimeout(() => {
            location.reload();
        }, 1500);
    }
}

// 导出函数供HTML调用
window.showScreen = showScreen;
window.selectElement = selectElement;
window.makeChoice = makeChoice;
window.saveGame = saveGame;
window.loadGame = loadGame;
window.updateVolume = updateVolume;
window.updateTextSpeed = updateTextSpeed;
window.updateAutoSpeed = updateAutoSpeed;
window.toggleFullscreen = toggleFullscreen;
window.toggleKnowledgeTips = toggleKnowledgeTips;
window.toggleSkipRead = toggleSkipRead;
window.toggleChoiceHints = toggleChoiceHints;
window.updateDifficulty = updateDifficulty;
window.updateAIModel = updateAIModel;
window.exportData = exportData;
window.confirmReset = confirmReset;

