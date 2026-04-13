function AccountSection() {
  return (
    <section className="card account-card">
      <div className="account-row">
        <div>
          <p className="sub-text">토스뱅크 통장</p>
          <h3>150,009원</h3>
        </div>
        <button>송금</button>
      </div>

      <div className="account-row">
        <div>
          <p className="sub-text">달러라2030통장</p>
          <h3>73,820원</h3>
        </div>
        <button>송금</button>
      </div>

      <div className="account-row">
        <div>
          <p className="sub-text">투자 모아보기 · 8개</p>
          <h3>
            90,000,000원 <span className="rate">+12.5%</span>
          </h3>
        </div>
      </div>

      <div className="account-footer">내 계좌 · 대출 · 증권 · 포인트 보기</div>
    </section>
  );
}

export default AccountSection;
