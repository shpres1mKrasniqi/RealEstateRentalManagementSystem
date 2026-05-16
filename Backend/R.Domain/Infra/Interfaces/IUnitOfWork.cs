
namespace R.Domain.Infra.Interfaces
{
   public interface IUnitOfWork
    {
        Task SaveChangesAsync();
    }
}
