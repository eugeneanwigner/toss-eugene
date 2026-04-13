import AccountSection from "./AccountSection";
import SpendingSection from "./SpendingSection";
import CreditSection from "./CreditSection";

function Main() {
  return (
    <main className="main">
      <div className="bank-title-box">토스뱅크</div>
      <AccountSection />
      <SpendingSection />
      <CreditSection />
    </main>
  );
}

export default Main;
