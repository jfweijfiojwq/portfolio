document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const contentSections = document.querySelectorAll('.content-section');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // 모든 버튼과 섹션에서 active 클래스 제거
            tabButtons.forEach(btn => btn.classList.remove('active'));
            contentSections.forEach(section => section.classList.remove('active'));

            // 클릭된 버튼에 active 클래스 추가
            button.classList.add('active');

            // 클릭된 버튼에 해당하는 콘텐츠 섹션을 찾아 active 클래스 추가
            const targetTab = button.getAttribute('data-tab');
            const targetSection = document.getElementById(targetTab);
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });
});