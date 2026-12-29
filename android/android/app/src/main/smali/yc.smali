.class public final Lyc;
.super Landroid/hardware/biometrics/BiometricPrompt$AuthenticationCallback;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic a:Lbd;


# direct methods
.method public constructor <init>(Lbd;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lyc;->a:Lbd;

    .line 2
    .line 3
    invoke-direct {p0}, Landroid/hardware/biometrics/BiometricPrompt$AuthenticationCallback;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public onAuthenticationError(ILjava/lang/CharSequence;)V
    .locals 1

    .line 1
    iget-object p0, p0, Lyc;->a:Lbd;

    .line 2
    .line 3
    check-cast p0, Lvi;

    .line 4
    .line 5
    iget-object p0, p0, Lvi;->a:Ljava/lang/ref/WeakReference;

    .line 6
    .line 7
    invoke-virtual {p0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    if-eqz v0, :cond_1

    .line 12
    .line 13
    invoke-virtual {p0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    check-cast v0, Lyi;

    .line 18
    .line 19
    iget-boolean v0, v0, Lyi;->o:Z

    .line 20
    .line 21
    if-nez v0, :cond_1

    .line 22
    .line 23
    invoke-virtual {p0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    check-cast v0, Lyi;

    .line 28
    .line 29
    iget-boolean v0, v0, Lyi;->n:Z

    .line 30
    .line 31
    if-eqz v0, :cond_1

    .line 32
    .line 33
    invoke-virtual {p0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    check-cast p0, Lyi;

    .line 38
    .line 39
    new-instance v0, Lbi;

    .line 40
    .line 41
    invoke-direct {v0, p1, p2}, Lbi;-><init>(ILjava/lang/CharSequence;)V

    .line 42
    .line 43
    .line 44
    iget-object p1, p0, Lyi;->s:Lbu1;

    .line 45
    .line 46
    if-nez p1, :cond_0

    .line 47
    .line 48
    new-instance p1, Lbu1;

    .line 49
    .line 50
    invoke-direct {p1}, Landroidx/lifecycle/b;-><init>()V

    .line 51
    .line 52
    .line 53
    iput-object p1, p0, Lyi;->s:Lbu1;

    .line 54
    .line 55
    :cond_0
    invoke-static {p1, v0}, Lyi;->f(Lbu1;Ljava/lang/Object;)V

    .line 56
    .line 57
    .line 58
    :cond_1
    return-void
.end method

.method public onAuthenticationFailed()V
    .locals 1

    .line 1
    iget-object p0, p0, Lyc;->a:Lbd;

    .line 2
    .line 3
    check-cast p0, Lvi;

    .line 4
    .line 5
    iget-object p0, p0, Lvi;->a:Ljava/lang/ref/WeakReference;

    .line 6
    .line 7
    invoke-virtual {p0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    if-eqz v0, :cond_1

    .line 12
    .line 13
    invoke-virtual {p0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    check-cast v0, Lyi;

    .line 18
    .line 19
    iget-boolean v0, v0, Lyi;->n:Z

    .line 20
    .line 21
    if-eqz v0, :cond_1

    .line 22
    .line 23
    invoke-virtual {p0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    check-cast p0, Lyi;

    .line 28
    .line 29
    iget-object v0, p0, Lyi;->u:Lbu1;

    .line 30
    .line 31
    if-nez v0, :cond_0

    .line 32
    .line 33
    new-instance v0, Lbu1;

    .line 34
    .line 35
    invoke-direct {v0}, Landroidx/lifecycle/b;-><init>()V

    .line 36
    .line 37
    .line 38
    iput-object v0, p0, Lyi;->u:Lbu1;

    .line 39
    .line 40
    :cond_0
    sget-object p0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 41
    .line 42
    invoke-static {v0, p0}, Lyi;->f(Lbu1;Ljava/lang/Object;)V

    .line 43
    .line 44
    .line 45
    :cond_1
    return-void
.end method

.method public onAuthenticationHelp(ILjava/lang/CharSequence;)V
    .locals 0

    .line 1
    return-void
.end method

.method public onAuthenticationSucceeded(Landroid/hardware/biometrics/BiometricPrompt$AuthenticationResult;)V
    .locals 3

    .line 1
    const/16 v0, 0x1e

    .line 2
    .line 3
    if-eqz p1, :cond_0

    .line 4
    .line 5
    invoke-virtual {p1}, Landroid/hardware/biometrics/BiometricPrompt$AuthenticationResult;->getCryptoObject()Landroid/hardware/biometrics/BiometricPrompt$CryptoObject;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    if-eqz v1, :cond_0

    .line 10
    .line 11
    invoke-static {v1}, Lc80;->d(Landroid/hardware/biometrics/BiometricPrompt$CryptoObject;)Ljavax/crypto/Cipher;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    if-nez v2, :cond_0

    .line 16
    .line 17
    invoke-static {v1}, Lc80;->f(Landroid/hardware/biometrics/BiometricPrompt$CryptoObject;)Ljava/security/Signature;

    .line 18
    .line 19
    .line 20
    move-result-object v2

    .line 21
    if-nez v2, :cond_0

    .line 22
    .line 23
    invoke-static {v1}, Lc80;->e(Landroid/hardware/biometrics/BiometricPrompt$CryptoObject;)Ljavax/crypto/Mac;

    .line 24
    .line 25
    .line 26
    move-result-object v2

    .line 27
    if-nez v2, :cond_0

    .line 28
    .line 29
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 30
    .line 31
    if-lt v2, v0, :cond_0

    .line 32
    .line 33
    invoke-static {v1}, Ld80;->b(Landroid/hardware/biometrics/BiometricPrompt$CryptoObject;)Landroid/security/identity/IdentityCredential;

    .line 34
    .line 35
    .line 36
    move-result-object v1

    .line 37
    :cond_0
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 38
    .line 39
    const/4 v2, -0x1

    .line 40
    if-lt v1, v0, :cond_1

    .line 41
    .line 42
    if-eqz p1, :cond_2

    .line 43
    .line 44
    invoke-static {p1}, Lad;->a(Landroid/hardware/biometrics/BiometricPrompt$AuthenticationResult;)I

    .line 45
    .line 46
    .line 47
    move-result p1

    .line 48
    goto :goto_0

    .line 49
    :cond_1
    const/16 p1, 0x1d

    .line 50
    .line 51
    if-ne v1, p1, :cond_3

    .line 52
    .line 53
    :cond_2
    move p1, v2

    .line 54
    goto :goto_0

    .line 55
    :cond_3
    const/4 p1, 0x2

    .line 56
    :goto_0
    new-instance v0, Lqi;

    .line 57
    .line 58
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 59
    .line 60
    .line 61
    iget-object p0, p0, Lyc;->a:Lbd;

    .line 62
    .line 63
    check-cast p0, Lvi;

    .line 64
    .line 65
    iget-object p0, p0, Lvi;->a:Ljava/lang/ref/WeakReference;

    .line 66
    .line 67
    invoke-virtual {p0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 68
    .line 69
    .line 70
    move-result-object v1

    .line 71
    if-eqz v1, :cond_6

    .line 72
    .line 73
    invoke-virtual {p0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 74
    .line 75
    .line 76
    move-result-object v1

    .line 77
    check-cast v1, Lyi;

    .line 78
    .line 79
    iget-boolean v1, v1, Lyi;->n:Z

    .line 80
    .line 81
    if-eqz v1, :cond_6

    .line 82
    .line 83
    if-ne p1, v2, :cond_4

    .line 84
    .line 85
    new-instance v0, Lqi;

    .line 86
    .line 87
    invoke-virtual {p0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 88
    .line 89
    .line 90
    move-result-object p1

    .line 91
    check-cast p1, Lyi;

    .line 92
    .line 93
    invoke-virtual {p1}, Lyi;->c()I

    .line 94
    .line 95
    .line 96
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 97
    .line 98
    .line 99
    :cond_4
    invoke-virtual {p0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 100
    .line 101
    .line 102
    move-result-object p0

    .line 103
    check-cast p0, Lyi;

    .line 104
    .line 105
    iget-object p1, p0, Lyi;->r:Lbu1;

    .line 106
    .line 107
    if-nez p1, :cond_5

    .line 108
    .line 109
    new-instance p1, Lbu1;

    .line 110
    .line 111
    invoke-direct {p1}, Landroidx/lifecycle/b;-><init>()V

    .line 112
    .line 113
    .line 114
    iput-object p1, p0, Lyi;->r:Lbu1;

    .line 115
    .line 116
    :cond_5
    invoke-static {p1, v0}, Lyi;->f(Lbu1;Ljava/lang/Object;)V

    .line 117
    .line 118
    .line 119
    :cond_6
    return-void
.end method
