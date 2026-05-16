
using Moq;
using R.Application.DTOs;
using R.Application.Services;
using R.Domain.Entities;
using R.Domain.Infra.Interfaces;

[TestFixture]
public class AuthServiceTests
{
    private Mock<IUserRepository> _userRepoMock;
    private Mock<IRoleRepositry> _roleRepoMock;
    private Mock<IRefreshTokenRepositry> _refreshRepoMock;
    private Mock<ITokenService> _tokenServiceMock;
    private Mock<IOwnerRepository> _ownerRepoMock;
    private Mock<IClientRepository> _clientRepoMock;
    private AuthService _authService = null!;
    private Mock<IUnitOfWork> _unitOfWorkMock;


    [SetUp]
    public void Setup()
    {
        _userRepoMock = new Mock<IUserRepository>();
        _roleRepoMock = new Mock<IRoleRepositry>();
        _refreshRepoMock = new Mock<IRefreshTokenRepositry>();
        _tokenServiceMock = new Mock<ITokenService>();
        _ownerRepoMock = new Mock<IOwnerRepository>();
        _clientRepoMock = new Mock<IClientRepository>();
        _unitOfWorkMock = new Mock<IUnitOfWork>();
        _authService = new AuthService(
            _userRepoMock.Object,
            _roleRepoMock.Object,
            _refreshRepoMock.Object,
            _tokenServiceMock.Object,
            _ownerRepoMock.Object,
            _clientRepoMock.Object,
            _unitOfWorkMock.Object
        );
    }

    [Test]
    public void Register_Should_Throw_Exception_When_Email_Already_Exists()
    {
        var request = new RegisterClientDto
        {
            Name = "Test User",
            Email = "florent@test.com",
            Password = "password123",
            Profession = "Engineer"
        };

        _roleRepoMock.Setup(repo => repo.ExistsAsync(It.IsAny<int>()))
            .ReturnsAsync(true);

        _userRepoMock.Setup(repo => repo.EmailExistsAsync(request.Email))
            .ReturnsAsync(true);


        var ex = Assert.ThrowsAsync<Exception>(async () =>
        {
            await _authService.RegisterClientAsync(request);
        });

        
        Assert.That(ex.Message, Is.EqualTo("Email already exists!"));
    }
}