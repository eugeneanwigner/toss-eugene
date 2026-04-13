function SpendingSection() {
  return (
    <section className="card spending-card">
      <div className="spending-row">
        <div>
          <p className="sub-text">이번 달 소비</p>
          <h3>125,000원</h3>
        </div>
        <button className="light-btn">새 내역 1건</button>
      </div>

      <div className="divider"></div>

      <div className="spending-row">
        <div>
          <p className="sub-text">3월 25일 낼 카드값</p>
          <h3>921,000원</h3>
        </div>
      </div>
    </section>
  );
}

export default SpendingSection;
