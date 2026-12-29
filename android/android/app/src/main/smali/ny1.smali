.class public final Lny1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public A:I

.field public B:I

.field public C:S

.field public D:La93;

.field public a:Lfg0;

.field public b:Lh50;

.field public final c:Ljava/util/ArrayList;

.field public final d:Ljava/util/ArrayList;

.field public e:Lsr2;

.field public f:Z

.field public g:Lhw1;

.field public h:Z

.field public i:Z

.field public j:Lz60;

.field public k:Lnm;

.field public l:Lew1;

.field public m:Ljava/net/Proxy;

.field public n:Ljava/net/ProxySelector;

.field public o:Lhw1;

.field public p:Ljavax/net/SocketFactory;

.field public q:Ljavax/net/ssl/SSLSocketFactory;

.field public r:Ljavax/net/ssl/X509TrustManager;

.field public s:Ljava/util/List;

.field public t:Ljava/util/List;

.field public u:Ljavax/net/ssl/HostnameVerifier;

.field public v:Lqz;

.field public w:Lzx3;

.field public x:I

.field public y:I

.field public z:I


# direct methods
.method public constructor <init>()V
    .locals 3

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lfg0;

    .line 5
    .line 6
    invoke-direct {v0}, Lfg0;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lny1;->a:Lfg0;

    .line 10
    .line 11
    new-instance v0, Lh50;

    .line 12
    .line 13
    invoke-direct {v0}, Lh50;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object v0, p0, Lny1;->b:Lh50;

    .line 17
    .line 18
    new-instance v0, Ljava/util/ArrayList;

    .line 19
    .line 20
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 21
    .line 22
    .line 23
    iput-object v0, p0, Lny1;->c:Ljava/util/ArrayList;

    .line 24
    .line 25
    new-instance v0, Ljava/util/ArrayList;

    .line 26
    .line 27
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 28
    .line 29
    .line 30
    iput-object v0, p0, Lny1;->d:Ljava/util/ArrayList;

    .line 31
    .line 32
    sget-object v0, Lwn0;->NONE:Lwn0;

    .line 33
    .line 34
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    new-instance v1, Lsr2;

    .line 38
    .line 39
    const/4 v2, 0x4

    .line 40
    invoke-direct {v1, v0, v2}, Lsr2;-><init>(Ljava/lang/Object;B)V

    .line 41
    .line 42
    .line 43
    iput-object v1, p0, Lny1;->e:Lsr2;

    .line 44
    .line 45
    const/4 v0, 0x1

    .line 46
    iput-boolean v0, p0, Lny1;->f:Z

    .line 47
    .line 48
    sget-object v1, Lhw1;->Y:Lhw1;

    .line 49
    .line 50
    iput-object v1, p0, Lny1;->g:Lhw1;

    .line 51
    .line 52
    iput-boolean v0, p0, Lny1;->h:Z

    .line 53
    .line 54
    iput-boolean v0, p0, Lny1;->i:Z

    .line 55
    .line 56
    sget-object v0, Lz60;->k:Ljb0;

    .line 57
    .line 58
    iput-object v0, p0, Lny1;->j:Lz60;

    .line 59
    .line 60
    sget-object v0, Lew1;->Z:Lew1;

    .line 61
    .line 62
    iput-object v0, p0, Lny1;->l:Lew1;

    .line 63
    .line 64
    iput-object v1, p0, Lny1;->o:Lhw1;

    .line 65
    .line 66
    invoke-static {}, Ljavax/net/SocketFactory;->getDefault()Ljavax/net/SocketFactory;

    .line 67
    .line 68
    .line 69
    move-result-object v0

    .line 70
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 71
    .line 72
    .line 73
    iput-object v0, p0, Lny1;->p:Ljavax/net/SocketFactory;

    .line 74
    .line 75
    sget-object v0, Loy1;->B0:Ljava/util/List;

    .line 76
    .line 77
    iput-object v0, p0, Lny1;->s:Ljava/util/List;

    .line 78
    .line 79
    sget-object v0, Loy1;->A0:Ljava/util/List;

    .line 80
    .line 81
    iput-object v0, p0, Lny1;->t:Ljava/util/List;

    .line 82
    .line 83
    sget-object v0, Lmy1;->a:Lmy1;

    .line 84
    .line 85
    iput-object v0, p0, Lny1;->u:Ljavax/net/ssl/HostnameVerifier;

    .line 86
    .line 87
    sget-object v0, Lqz;->c:Lqz;

    .line 88
    .line 89
    iput-object v0, p0, Lny1;->v:Lqz;

    .line 90
    .line 91
    const/16 v0, 0x2710

    .line 92
    .line 93
    iput v0, p0, Lny1;->y:I

    .line 94
    .line 95
    iput v0, p0, Lny1;->z:I

    .line 96
    .line 97
    iput v0, p0, Lny1;->A:I

    .line 98
    .line 99
    const/16 v0, 0x400

    .line 100
    .line 101
    iput-short v0, p0, Lny1;->C:S

    .line 102
    .line 103
    return-void
.end method


# virtual methods
.method public final a(JLjava/util/concurrent/TimeUnit;)V
    .locals 1

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string v0, "timeout"

    .line 5
    .line 6
    invoke-static {v0, p1, p2, p3}, Lh43;->b(Ljava/lang/String;JLjava/util/concurrent/TimeUnit;)I

    .line 7
    .line 8
    .line 9
    move-result p1

    .line 10
    iput p1, p0, Lny1;->x:I

    .line 11
    .line 12
    return-void
.end method

.method public final b(JLjava/util/concurrent/TimeUnit;)V
    .locals 1

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string v0, "timeout"

    .line 5
    .line 6
    invoke-static {v0, p1, p2, p3}, Lh43;->b(Ljava/lang/String;JLjava/util/concurrent/TimeUnit;)I

    .line 7
    .line 8
    .line 9
    move-result p1

    .line 10
    iput p1, p0, Lny1;->y:I

    .line 11
    .line 12
    return-void
.end method

.method public final c(JLjava/util/concurrent/TimeUnit;)V
    .locals 1

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string v0, "timeout"

    .line 5
    .line 6
    invoke-static {v0, p1, p2, p3}, Lh43;->b(Ljava/lang/String;JLjava/util/concurrent/TimeUnit;)I

    .line 7
    .line 8
    .line 9
    move-result p1

    .line 10
    iput p1, p0, Lny1;->z:I

    .line 11
    .line 12
    return-void
.end method

.method public final d(Ljavax/net/SocketFactory;)V
    .locals 1

    .line 1
    instance-of v0, p1, Ljavax/net/ssl/SSLSocketFactory;

    .line 2
    .line 3
    if-nez v0, :cond_1

    .line 4
    .line 5
    iget-object v0, p0, Lny1;->p:Ljavax/net/SocketFactory;

    .line 6
    .line 7
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    const/4 v0, 0x0

    .line 14
    iput-object v0, p0, Lny1;->D:La93;

    .line 15
    .line 16
    :cond_0
    iput-object p1, p0, Lny1;->p:Ljavax/net/SocketFactory;

    .line 17
    .line 18
    return-void

    .line 19
    :cond_1
    const-string p0, "socketFactory instanceof SSLSocketFactory"

    .line 20
    .line 21
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    return-void
.end method

.method public final e(Ljavax/net/ssl/SSLSocketFactory;Ljavax/net/ssl/X509TrustManager;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lny1;->q:Ljavax/net/ssl/SSLSocketFactory;

    .line 2
    .line 3
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    iget-object v0, p0, Lny1;->r:Ljavax/net/ssl/X509TrustManager;

    .line 10
    .line 11
    invoke-virtual {p2, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-nez v0, :cond_1

    .line 16
    .line 17
    :cond_0
    const/4 v0, 0x0

    .line 18
    iput-object v0, p0, Lny1;->D:La93;

    .line 19
    .line 20
    :cond_1
    iput-object p1, p0, Lny1;->q:Ljavax/net/ssl/SSLSocketFactory;

    .line 21
    .line 22
    sget-object p1, Lx22;->a:Lx22;

    .line 23
    .line 24
    sget-object p1, Lx22;->a:Lx22;

    .line 25
    .line 26
    invoke-virtual {p1, p2}, Lx22;->b(Ljavax/net/ssl/X509TrustManager;)Lzx3;

    .line 27
    .line 28
    .line 29
    move-result-object p1

    .line 30
    iput-object p1, p0, Lny1;->w:Lzx3;

    .line 31
    .line 32
    iput-object p2, p0, Lny1;->r:Ljavax/net/ssl/X509TrustManager;

    .line 33
    .line 34
    return-void
.end method

.method public final f(JLjava/util/concurrent/TimeUnit;)V
    .locals 1

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string v0, "timeout"

    .line 5
    .line 6
    invoke-static {v0, p1, p2, p3}, Lh43;->b(Ljava/lang/String;JLjava/util/concurrent/TimeUnit;)I

    .line 7
    .line 8
    .line 9
    move-result p1

    .line 10
    iput p1, p0, Lny1;->A:I

    .line 11
    .line 12
    return-void
.end method
