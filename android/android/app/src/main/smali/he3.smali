.class public final Lhe3;
.super Ltd3;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lc11;
.implements Ld11;


# static fields
.field public static final l:Lnd3;


# instance fields
.field public final e:Landroid/content/Context;

.field public final f:Lhf3;

.field public final g:Lnd3;

.field public final h:Ljava/util/Set;

.field public final i:Lcd0;

.field public j:Llm2;

.field public k:Lp4;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    sget-object v0, Lje3;->a:Lnd3;

    .line 2
    .line 3
    sput-object v0, Lhe3;->l:Lnd3;

    .line 4
    .line 5
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;Lhf3;Lcd0;)V
    .locals 2

    .line 1
    const-string v0, "com.google.android.gms.signin.internal.ISignInCallbacks"

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {p0, v0, v1}, Ltd3;-><init>(Ljava/lang/String;B)V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lhe3;->e:Landroid/content/Context;

    .line 8
    .line 9
    iput-object p2, p0, Lhe3;->f:Lhf3;

    .line 10
    .line 11
    iput-object p3, p0, Lhe3;->i:Lcd0;

    .line 12
    .line 13
    iget-object p1, p3, Lcd0;->W:Ljava/lang/Object;

    .line 14
    .line 15
    check-cast p1, Ljava/util/Set;

    .line 16
    .line 17
    iput-object p1, p0, Lhe3;->h:Ljava/util/Set;

    .line 18
    .line 19
    sget-object p1, Lhe3;->l:Lnd3;

    .line 20
    .line 21
    iput-object p1, p0, Lhe3;->g:Lnd3;

    .line 22
    .line 23
    return-void
.end method


# virtual methods
.method public final a(Li50;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lhe3;->k:Lp4;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lp4;->g(Li50;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final c(I)V
    .locals 1

    .line 1
    iget-object p0, p0, Lhe3;->k:Lp4;

    .line 2
    .line 3
    iget-object v0, p0, Lp4;->b0:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast v0, Le11;

    .line 6
    .line 7
    iget-object v0, v0, Le11;->j:Ljava/util/concurrent/ConcurrentHashMap;

    .line 8
    .line 9
    iget-object p0, p0, Lp4;->Y:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast p0, Lh7;

    .line 12
    .line 13
    invoke-virtual {v0, p0}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    check-cast p0, Lwd3;

    .line 18
    .line 19
    if-eqz p0, :cond_1

    .line 20
    .line 21
    iget-boolean v0, p0, Lwd3;->l:Z

    .line 22
    .line 23
    if-eqz v0, :cond_0

    .line 24
    .line 25
    new-instance p1, Li50;

    .line 26
    .line 27
    const/16 v0, 0x11

    .line 28
    .line 29
    invoke-direct {p1, v0}, Li50;-><init>(I)V

    .line 30
    .line 31
    .line 32
    invoke-virtual {p0, p1}, Lwd3;->o(Li50;)V

    .line 33
    .line 34
    .line 35
    return-void

    .line 36
    :cond_0
    invoke-virtual {p0, p1}, Lwd3;->c(I)V

    .line 37
    .line 38
    .line 39
    :cond_1
    return-void
.end method

.method public final onConnected()V
    .locals 8

    .line 1
    iget-object v0, p0, Lhe3;->j:Llm2;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    const-string v1, "<<default account>>"

    .line 7
    .line 8
    const/4 v2, 0x1

    .line 9
    const/4 v3, 0x0

    .line 10
    :try_start_0
    iget-object v4, v0, Llm2;->z:Lcd0;

    .line 11
    .line 12
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    new-instance v4, Landroid/accounts/Account;

    .line 16
    .line 17
    const-string v5, "com.google"

    .line 18
    .line 19
    invoke-direct {v4, v1, v5}, Landroid/accounts/Account;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    iget-object v5, v4, Landroid/accounts/Account;->name:Ljava/lang/String;

    .line 23
    .line 24
    invoke-virtual {v1, v5}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 25
    .line 26
    .line 27
    move-result v1

    .line 28
    if-eqz v1, :cond_0

    .line 29
    .line 30
    iget-object v1, v0, Lcom/google/android/gms/common/internal/a;->c:Landroid/content/Context;

    .line 31
    .line 32
    invoke-static {v1}, Lep2;->a(Landroid/content/Context;)Lep2;

    .line 33
    .line 34
    .line 35
    move-result-object v1

    .line 36
    invoke-virtual {v1}, Lep2;->b()Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;

    .line 37
    .line 38
    .line 39
    move-result-object v1

    .line 40
    goto :goto_0

    .line 41
    :cond_0
    move-object v1, v3

    .line 42
    :goto_0
    new-instance v5, Lgf3;

    .line 43
    .line 44
    iget-object v6, v0, Llm2;->B:Ljava/lang/Integer;

    .line 45
    .line 46
    invoke-static {v6}, Lmv3;->f(Ljava/lang/Object;)V

    .line 47
    .line 48
    .line 49
    invoke-virtual {v6}, Ljava/lang/Integer;->intValue()I

    .line 50
    .line 51
    .line 52
    move-result v6

    .line 53
    const/4 v7, 0x2

    .line 54
    invoke-direct {v5, v7, v4, v6, v1}, Lgf3;-><init>(ILandroid/accounts/Account;ILcom/google/android/gms/auth/api/signin/GoogleSignInAccount;)V

    .line 55
    .line 56
    .line 57
    invoke-virtual {v0}, Lcom/google/android/gms/common/internal/a;->r()Landroid/os/IInterface;

    .line 58
    .line 59
    .line 60
    move-result-object v0

    .line 61
    check-cast v0, Lne3;

    .line 62
    .line 63
    new-instance v1, Lwe3;

    .line 64
    .line 65
    invoke-direct {v1, v2, v5}, Lwe3;-><init>(ILgf3;)V

    .line 66
    .line 67
    .line 68
    invoke-virtual {v0}, Lmd3;->a()Landroid/os/Parcel;

    .line 69
    .line 70
    .line 71
    move-result-object v4

    .line 72
    invoke-static {v4, v1}, Lce3;->c(Landroid/os/Parcel;Landroid/os/Parcelable;)V

    .line 73
    .line 74
    .line 75
    invoke-static {v4, p0}, Lce3;->d(Landroid/os/Parcel;Landroid/os/IInterface;)V

    .line 76
    .line 77
    .line 78
    const/16 v1, 0xc

    .line 79
    .line 80
    invoke-virtual {v0, v1, v4}, Lmd3;->c(ILandroid/os/Parcel;)V
    :try_end_0
    .catch Landroid/os/RemoteException; {:try_start_0 .. :try_end_0} :catch_0

    .line 81
    .line 82
    .line 83
    return-void

    .line 84
    :catch_0
    move-exception v0

    .line 85
    const-string v1, "Remote service probably died when signIn is called"

    .line 86
    .line 87
    const-string v4, "SignInClientImpl"

    .line 88
    .line 89
    invoke-static {v4, v1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 90
    .line 91
    .line 92
    :try_start_1
    new-instance v1, Lye3;

    .line 93
    .line 94
    new-instance v5, Li50;

    .line 95
    .line 96
    const/16 v6, 0x8

    .line 97
    .line 98
    invoke-direct {v5, v6, v3}, Li50;-><init>(ILandroid/app/PendingIntent;)V

    .line 99
    .line 100
    .line 101
    invoke-direct {v1, v2, v5, v3}, Lye3;-><init>(ILi50;Lif3;)V

    .line 102
    .line 103
    .line 104
    new-instance v2, Lyz0;

    .line 105
    .line 106
    const/16 v3, 0x15

    .line 107
    .line 108
    const/4 v5, 0x0

    .line 109
    invoke-direct {v2, p0, v1, v3, v5}, Lyz0;-><init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 110
    .line 111
    .line 112
    iget-object p0, p0, Lhe3;->f:Lhf3;

    .line 113
    .line 114
    invoke-virtual {p0, v2}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z
    :try_end_1
    .catch Landroid/os/RemoteException; {:try_start_1 .. :try_end_1} :catch_1

    .line 115
    .line 116
    .line 117
    goto :goto_1

    .line 118
    :catch_1
    const-string p0, "ISignInCallbacks#onSignInComplete should be executed from the same process, unexpected RemoteException."

    .line 119
    .line 120
    invoke-static {v4, p0, v0}, Landroid/util/Log;->wtf(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 121
    .line 122
    .line 123
    :goto_1
    return-void
.end method
