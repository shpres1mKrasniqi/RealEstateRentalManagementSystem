namespace R.Application.DTOs
{
    public class CreatePaymentDto
    {
        public int ContractId { get; set; }
        public decimal Amount { get; set; }
        public string Description { get; set; }
    }
}
