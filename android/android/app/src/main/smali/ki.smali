.class public Lki;
.super Landroidx/fragment/app/Fragment;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final W:Landroid/os/Handler;

.field public X:Lyi;


# direct methods
.method public constructor <init>()V
    .locals 2

    .line 1
    invoke-direct {p0}, Landroidx/fragment/app/Fragment;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Landroid/os/Handler;

    .line 5
    .line 6
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    invoke-direct {v0, v1}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 11
    .line 12
    .line 13
    iput-object v0, p0, Lki;->W:Landroid/os/Handler;

    .line 14
    .line 15
    return-void
.end method


# virtual methods
.method public final dismiss()V
    .locals 6

    .line 1
    iget-object v0, p0, Lki;->X:Lyi;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    iput-boolean v1, v0, Lyi;->m:Z

    .line 5
    .line 6
    invoke-virtual {p0}, Lki;->j()V

    .line 7
    .line 8
    .line 9
    iget-object v0, p0, Lki;->X:Lyi;

    .line 10
    .line 11
    iget-boolean v0, v0, Lyi;->o:Z

    .line 12
    .line 13
    const/4 v2, 0x1

    .line 14
    if-nez v0, :cond_0

    .line 15
    .line 16
    invoke-virtual {p0}, Landroidx/fragment/app/Fragment;->isAdded()Z

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    if-eqz v0, :cond_0

    .line 21
    .line 22
    invoke-virtual {p0}, Landroidx/fragment/app/Fragment;->getParentFragmentManager()Landroidx/fragment/app/x;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    new-instance v3, Landroidx/fragment/app/a;

    .line 30
    .line 31
    invoke-direct {v3, v0}, Landroidx/fragment/app/a;-><init>(Landroidx/fragment/app/x;)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {v3, p0}, Landroidx/fragment/app/a;->h(Landroidx/fragment/app/Fragment;)Landroidx/fragment/app/a;

    .line 35
    .line 36
    .line 37
    invoke-virtual {v3, v2, v2}, Landroidx/fragment/app/a;->f(ZZ)I

    .line 38
    .line 39
    .line 40
    :cond_0
    invoke-virtual {p0}, Landroidx/fragment/app/Fragment;->getContext()Landroid/content/Context;

    .line 41
    .line 42
    .line 43
    move-result-object v0

    .line 44
    if-eqz v0, :cond_2

    .line 45
    .line 46
    sget-object v3, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 47
    .line 48
    sget v4, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 49
    .line 50
    const/16 v5, 0x1d

    .line 51
    .line 52
    if-ne v4, v5, :cond_2

    .line 53
    .line 54
    if-eqz v3, :cond_2

    .line 55
    .line 56
    invoke-virtual {v0}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 57
    .line 58
    .line 59
    move-result-object v0

    .line 60
    const v4, 0x7f030003

    .line 61
    .line 62
    .line 63
    invoke-virtual {v0, v4}, Landroid/content/res/Resources;->getStringArray(I)[Ljava/lang/String;

    .line 64
    .line 65
    .line 66
    move-result-object v0

    .line 67
    array-length v4, v0

    .line 68
    :goto_0
    if-ge v1, v4, :cond_2

    .line 69
    .line 70
    aget-object v5, v0, v1

    .line 71
    .line 72
    invoke-virtual {v3, v5}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 73
    .line 74
    .line 75
    move-result v5

    .line 76
    if-eqz v5, :cond_1

    .line 77
    .line 78
    iget-object v0, p0, Lki;->X:Lyi;

    .line 79
    .line 80
    iput-boolean v2, v0, Lyi;->p:Z

    .line 81
    .line 82
    new-instance v1, Lji;

    .line 83
    .line 84
    invoke-direct {v1, v0, v2}, Lji;-><init>(Lyi;B)V

    .line 85
    .line 86
    .line 87
    const-wide/16 v2, 0x258

    .line 88
    .line 89
    iget-object p0, p0, Lki;->W:Landroid/os/Handler;

    .line 90
    .line 91
    invoke-virtual {p0, v1, v2, v3}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 92
    .line 93
    .line 94
    return-void

    .line 95
    :cond_1
    add-int/lit8 v1, v1, 0x1

    .line 96
    .line 97
    goto :goto_0

    .line 98
    :cond_2
    return-void
.end method

.method public final i(I)V
    .locals 3

    .line 1
    const/4 v0, 0x3

    .line 2
    if-eq p1, v0, :cond_0

    .line 3
    .line 4
    iget-object v0, p0, Lki;->X:Lyi;

    .line 5
    .line 6
    iget-boolean v0, v0, Lyi;->q:Z

    .line 7
    .line 8
    if-nez v0, :cond_4

    .line 9
    .line 10
    :cond_0
    invoke-virtual {p0}, Lki;->l()Z

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-eqz v0, :cond_1

    .line 15
    .line 16
    iget-object v0, p0, Lki;->X:Lyi;

    .line 17
    .line 18
    iput-byte p1, v0, Lyi;->l:B

    .line 19
    .line 20
    const/4 v0, 0x1

    .line 21
    if-ne p1, v0, :cond_1

    .line 22
    .line 23
    invoke-virtual {p0}, Landroidx/fragment/app/Fragment;->getContext()Landroid/content/Context;

    .line 24
    .line 25
    .line 26
    move-result-object p1

    .line 27
    const/16 v0, 0xa

    .line 28
    .line 29
    invoke-static {p1, v0}, Lh04;->a(Landroid/content/Context;I)Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object p1

    .line 33
    invoke-virtual {p0, v0, p1}, Lki;->o(ILjava/lang/CharSequence;)V

    .line 34
    .line 35
    .line 36
    :cond_1
    iget-object p0, p0, Lki;->X:Lyi;

    .line 37
    .line 38
    iget-object p1, p0, Lyi;->i:Lmj3;

    .line 39
    .line 40
    if-nez p1, :cond_2

    .line 41
    .line 42
    new-instance p1, Lmj3;

    .line 43
    .line 44
    const/16 v0, 0x12

    .line 45
    .line 46
    invoke-direct {p1, v0}, Lmj3;-><init>(B)V

    .line 47
    .line 48
    .line 49
    iput-object p1, p0, Lyi;->i:Lmj3;

    .line 50
    .line 51
    :cond_2
    iget-object p0, p1, Lmj3;->X:Ljava/lang/Object;

    .line 52
    .line 53
    check-cast p0, Landroid/os/CancellationSignal;

    .line 54
    .line 55
    const/4 v0, 0x0

    .line 56
    const-string v1, "CancelSignalProvider"

    .line 57
    .line 58
    if-eqz p0, :cond_3

    .line 59
    .line 60
    :try_start_0
    invoke-static {p0}, Lbx;->a(Landroid/os/CancellationSignal;)V
    :try_end_0
    .catch Ljava/lang/NullPointerException; {:try_start_0 .. :try_end_0} :catch_0

    .line 61
    .line 62
    .line 63
    goto :goto_0

    .line 64
    :catch_0
    move-exception p0

    .line 65
    const-string v2, "Got NPE while canceling biometric authentication."

    .line 66
    .line 67
    invoke-static {v1, v2, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 68
    .line 69
    .line 70
    :goto_0
    iput-object v0, p1, Lmj3;->X:Ljava/lang/Object;

    .line 71
    .line 72
    :cond_3
    iget-object p0, p1, Lmj3;->Y:Ljava/lang/Object;

    .line 73
    .line 74
    check-cast p0, Lax;

    .line 75
    .line 76
    if-eqz p0, :cond_4

    .line 77
    .line 78
    :try_start_1
    invoke-virtual {p0}, Lax;->a()V
    :try_end_1
    .catch Ljava/lang/NullPointerException; {:try_start_1 .. :try_end_1} :catch_1

    .line 79
    .line 80
    .line 81
    goto :goto_1

    .line 82
    :catch_1
    move-exception p0

    .line 83
    const-string v2, "Got NPE while canceling fingerprint authentication."

    .line 84
    .line 85
    invoke-static {v1, v2, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 86
    .line 87
    .line 88
    :goto_1
    iput-object v0, p1, Lmj3;->Y:Ljava/lang/Object;

    .line 89
    .line 90
    :cond_4
    return-void
.end method

.method public final j()V
    .locals 2

    .line 1
    iget-object v0, p0, Lki;->X:Lyi;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    iput-boolean v1, v0, Lyi;->m:Z

    .line 5
    .line 6
    invoke-virtual {p0}, Landroidx/fragment/app/Fragment;->isAdded()Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-eqz v0, :cond_1

    .line 11
    .line 12
    invoke-virtual {p0}, Landroidx/fragment/app/Fragment;->getParentFragmentManager()Landroidx/fragment/app/x;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    const-string v0, "androidx.biometric.FingerprintDialogFragment"

    .line 17
    .line 18
    invoke-virtual {p0, v0}, Landroidx/fragment/app/x;->D(Ljava/lang/String;)Landroidx/fragment/app/Fragment;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    check-cast v0, Lns0;

    .line 23
    .line 24
    if-eqz v0, :cond_1

    .line 25
    .line 26
    invoke-virtual {v0}, Landroidx/fragment/app/Fragment;->isAdded()Z

    .line 27
    .line 28
    .line 29
    move-result v1

    .line 30
    if-eqz v1, :cond_0

    .line 31
    .line 32
    invoke-virtual {v0}, Landroidx/fragment/app/i;->dismissAllowingStateLoss()V

    .line 33
    .line 34
    .line 35
    return-void

    .line 36
    :cond_0
    new-instance v1, Landroidx/fragment/app/a;

    .line 37
    .line 38
    invoke-direct {v1, p0}, Landroidx/fragment/app/a;-><init>(Landroidx/fragment/app/x;)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {v1, v0}, Landroidx/fragment/app/a;->h(Landroidx/fragment/app/Fragment;)Landroidx/fragment/app/a;

    .line 42
    .line 43
    .line 44
    const/4 p0, 0x1

    .line 45
    invoke-virtual {v1, p0, p0}, Landroidx/fragment/app/a;->f(ZZ)I

    .line 46
    .line 47
    .line 48
    :cond_1
    return-void
.end method

.method public final k()Z
    .locals 2

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v1, 0x1c

    .line 4
    .line 5
    if-gt v0, v1, :cond_0

    .line 6
    .line 7
    iget-object p0, p0, Lki;->X:Lyi;

    .line 8
    .line 9
    invoke-virtual {p0}, Lyi;->c()I

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    invoke-static {p0}, Liv3;->b(I)Z

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    if-eqz p0, :cond_0

    .line 18
    .line 19
    const/4 p0, 0x1

    .line 20
    return p0

    .line 21
    :cond_0
    const/4 p0, 0x0

    .line 22
    return p0
.end method

.method public final l()Z
    .locals 9

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    const/16 v2, 0x1c

    .line 5
    .line 6
    if-lt v0, v2, :cond_4

    .line 7
    .line 8
    invoke-virtual {p0}, Landroidx/fragment/app/Fragment;->getActivity()Landroidx/fragment/app/r;

    .line 9
    .line 10
    .line 11
    move-result-object v3

    .line 12
    const/4 v4, 0x0

    .line 13
    if-eqz v3, :cond_1

    .line 14
    .line 15
    iget-object v5, p0, Lki;->X:Lyi;

    .line 16
    .line 17
    iget-object v5, v5, Lyi;->g:Lri;

    .line 18
    .line 19
    if-eqz v5, :cond_1

    .line 20
    .line 21
    sget-object v5, Landroid/os/Build;->MANUFACTURER:Ljava/lang/String;

    .line 22
    .line 23
    sget-object v6, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 24
    .line 25
    if-ne v0, v2, :cond_1

    .line 26
    .line 27
    if-eqz v5, :cond_0

    .line 28
    .line 29
    invoke-virtual {v3}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    const v6, 0x7f030002

    .line 34
    .line 35
    .line 36
    invoke-virtual {v0, v6}, Landroid/content/res/Resources;->getStringArray(I)[Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object v0

    .line 40
    array-length v6, v0

    .line 41
    move v7, v4

    .line 42
    :goto_0
    if-ge v7, v6, :cond_0

    .line 43
    .line 44
    aget-object v8, v0, v7

    .line 45
    .line 46
    invoke-virtual {v5, v8}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 47
    .line 48
    .line 49
    move-result v8

    .line 50
    if-nez v8, :cond_4

    .line 51
    .line 52
    add-int/lit8 v7, v7, 0x1

    .line 53
    .line 54
    goto :goto_0

    .line 55
    :cond_0
    sget-object v0, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 56
    .line 57
    if-eqz v0, :cond_1

    .line 58
    .line 59
    invoke-virtual {v3}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 60
    .line 61
    .line 62
    move-result-object v3

    .line 63
    const v5, 0x7f030001

    .line 64
    .line 65
    .line 66
    invoke-virtual {v3, v5}, Landroid/content/res/Resources;->getStringArray(I)[Ljava/lang/String;

    .line 67
    .line 68
    .line 69
    move-result-object v3

    .line 70
    array-length v5, v3

    .line 71
    move v6, v4

    .line 72
    :goto_1
    if-ge v6, v5, :cond_1

    .line 73
    .line 74
    aget-object v7, v3, v6

    .line 75
    .line 76
    invoke-virtual {v0, v7}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    .line 77
    .line 78
    .line 79
    move-result v7

    .line 80
    if-nez v7, :cond_4

    .line 81
    .line 82
    add-int/lit8 v6, v6, 0x1

    .line 83
    .line 84
    goto :goto_1

    .line 85
    :cond_1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 86
    .line 87
    if-ne v0, v2, :cond_3

    .line 88
    .line 89
    invoke-virtual {p0}, Landroidx/fragment/app/Fragment;->getContext()Landroid/content/Context;

    .line 90
    .line 91
    .line 92
    move-result-object p0

    .line 93
    if-eqz p0, :cond_2

    .line 94
    .line 95
    invoke-virtual {p0}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;

    .line 96
    .line 97
    .line 98
    move-result-object v0

    .line 99
    if-eqz v0, :cond_2

    .line 100
    .line 101
    invoke-virtual {p0}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;

    .line 102
    .line 103
    .line 104
    move-result-object p0

    .line 105
    invoke-static {p0}, Lh12;->a(Landroid/content/pm/PackageManager;)Z

    .line 106
    .line 107
    .line 108
    move-result p0

    .line 109
    if-eqz p0, :cond_2

    .line 110
    .line 111
    return v4

    .line 112
    :cond_2
    return v1

    .line 113
    :cond_3
    return v4

    .line 114
    :cond_4
    return v1
.end method

.method public final m()V
    .locals 5

    .line 1
    invoke-virtual {p0}, Landroidx/fragment/app/Fragment;->getActivity()Landroidx/fragment/app/r;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    const-string p0, "BiometricFragment"

    .line 8
    .line 9
    const-string v0, "Failed to check device credential. Client FragmentActivity not found."

    .line 10
    .line 11
    invoke-static {p0, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 12
    .line 13
    .line 14
    return-void

    .line 15
    :cond_0
    invoke-static {v0}, Lyj1;->a(Landroid/content/Context;)Landroid/app/KeyguardManager;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    if-nez v0, :cond_1

    .line 20
    .line 21
    const v0, 0x7f0f0074

    .line 22
    .line 23
    .line 24
    invoke-virtual {p0, v0}, Landroidx/fragment/app/Fragment;->getString(I)Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    const/16 v1, 0xc

    .line 29
    .line 30
    invoke-virtual {p0, v1, v0}, Lki;->n(ILjava/lang/CharSequence;)V

    .line 31
    .line 32
    .line 33
    return-void

    .line 34
    :cond_1
    iget-object v1, p0, Lki;->X:Lyi;

    .line 35
    .line 36
    iget-object v1, v1, Lyi;->f:Lsi;

    .line 37
    .line 38
    const/4 v2, 0x0

    .line 39
    if-eqz v1, :cond_2

    .line 40
    .line 41
    iget-object v3, v1, Lsi;->a:Ljava/lang/String;

    .line 42
    .line 43
    goto :goto_0

    .line 44
    :cond_2
    move-object v3, v2

    .line 45
    :goto_0
    if-eqz v1, :cond_3

    .line 46
    .line 47
    iget-object v4, v1, Lsi;->b:Ljava/lang/String;

    .line 48
    .line 49
    goto :goto_1

    .line 50
    :cond_3
    move-object v4, v2

    .line 51
    :goto_1
    if-eqz v1, :cond_4

    .line 52
    .line 53
    iget-object v2, v1, Lsi;->c:Ljava/lang/String;

    .line 54
    .line 55
    :cond_4
    if-nez v4, :cond_5

    .line 56
    .line 57
    move-object v4, v2

    .line 58
    :cond_5
    invoke-static {v0, v3, v4}, Lei;->a(Landroid/app/KeyguardManager;Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Landroid/content/Intent;

    .line 59
    .line 60
    .line 61
    move-result-object v0

    .line 62
    if-nez v0, :cond_6

    .line 63
    .line 64
    const v0, 0x7f0f0073

    .line 65
    .line 66
    .line 67
    invoke-virtual {p0, v0}, Landroidx/fragment/app/Fragment;->getString(I)Ljava/lang/String;

    .line 68
    .line 69
    .line 70
    move-result-object v0

    .line 71
    const/16 v1, 0xe

    .line 72
    .line 73
    invoke-virtual {p0, v1, v0}, Lki;->n(ILjava/lang/CharSequence;)V

    .line 74
    .line 75
    .line 76
    return-void

    .line 77
    :cond_6
    iget-object v1, p0, Lki;->X:Lyi;

    .line 78
    .line 79
    const/4 v2, 0x1

    .line 80
    iput-boolean v2, v1, Lyi;->o:Z

    .line 81
    .line 82
    invoke-virtual {p0}, Lki;->l()Z

    .line 83
    .line 84
    .line 85
    move-result v1

    .line 86
    if-eqz v1, :cond_7

    .line 87
    .line 88
    invoke-virtual {p0}, Lki;->j()V

    .line 89
    .line 90
    .line 91
    :cond_7
    const/high16 v1, 0x8080000

    .line 92
    .line 93
    invoke-virtual {v0, v1}, Landroid/content/Intent;->setFlags(I)Landroid/content/Intent;

    .line 94
    .line 95
    .line 96
    invoke-virtual {p0, v0, v2}, Landroidx/fragment/app/Fragment;->startActivityForResult(Landroid/content/Intent;I)V

    .line 97
    .line 98
    .line 99
    return-void
.end method

.method public final n(ILjava/lang/CharSequence;)V
    .locals 0

    .line 1
    invoke-virtual {p0, p1, p2}, Lki;->o(ILjava/lang/CharSequence;)V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lki;->dismiss()V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public final o(ILjava/lang/CharSequence;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lki;->X:Lyi;

    .line 2
    .line 3
    iget-boolean v1, v0, Lyi;->o:Z

    .line 4
    .line 5
    const-string v2, "BiometricFragment"

    .line 6
    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    const-string p0, "Error not sent to client. User is confirming their device credential."

    .line 10
    .line 11
    invoke-static {v2, p0}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 12
    .line 13
    .line 14
    return-void

    .line 15
    :cond_0
    iget-boolean v1, v0, Lyi;->n:Z

    .line 16
    .line 17
    if-nez v1, :cond_1

    .line 18
    .line 19
    const-string p0, "Error not sent to client. Client is not awaiting a result."

    .line 20
    .line 21
    invoke-static {v2, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 22
    .line 23
    .line 24
    return-void

    .line 25
    :cond_1
    const/4 v1, 0x0

    .line 26
    iput-boolean v1, v0, Lyi;->n:Z

    .line 27
    .line 28
    iget-object v0, v0, Lyi;->d:Ljava/util/concurrent/Executor;

    .line 29
    .line 30
    if-nez v0, :cond_2

    .line 31
    .line 32
    new-instance v0, Lwi;

    .line 33
    .line 34
    invoke-direct {v0}, Lwi;-><init>()V

    .line 35
    .line 36
    .line 37
    :cond_2
    new-instance v2, Lci;

    .line 38
    .line 39
    invoke-direct {v2, p0, p1, p2, v1}, Lci;-><init>(Lki;ILjava/lang/CharSequence;B)V

    .line 40
    .line 41
    .line 42
    invoke-interface {v0, v2}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 43
    .line 44
    .line 45
    return-void
.end method

.method public final onActivityResult(IILandroid/content/Intent;)V
    .locals 0

    .line 1
    invoke-super {p0, p1, p2, p3}, Landroidx/fragment/app/Fragment;->onActivityResult(IILandroid/content/Intent;)V

    .line 2
    .line 3
    .line 4
    const/4 p3, 0x1

    .line 5
    if-ne p1, p3, :cond_1

    .line 6
    .line 7
    iget-object p1, p0, Lki;->X:Lyi;

    .line 8
    .line 9
    const/4 p3, 0x0

    .line 10
    iput-boolean p3, p1, Lyi;->o:Z

    .line 11
    .line 12
    const/4 p1, -0x1

    .line 13
    if-ne p2, p1, :cond_0

    .line 14
    .line 15
    new-instance p1, Lqi;

    .line 16
    .line 17
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 18
    .line 19
    .line 20
    invoke-virtual {p0, p1}, Lki;->p(Lqi;)V

    .line 21
    .line 22
    .line 23
    return-void

    .line 24
    :cond_0
    const p1, 0x7f0f0075

    .line 25
    .line 26
    .line 27
    invoke-virtual {p0, p1}, Landroidx/fragment/app/Fragment;->getString(I)Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object p1

    .line 31
    const/16 p2, 0xa

    .line 32
    .line 33
    invoke-virtual {p0, p2, p1}, Lki;->n(ILjava/lang/CharSequence;)V

    .line 34
    .line 35
    .line 36
    :cond_1
    return-void
.end method

.method public final onCreate(Landroid/os/Bundle;)V
    .locals 2

    .line 1
    invoke-super {p0, p1}, Landroidx/fragment/app/Fragment;->onCreate(Landroid/os/Bundle;)V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Landroidx/fragment/app/Fragment;->getActivity()Landroidx/fragment/app/r;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    if-nez p1, :cond_0

    .line 9
    .line 10
    return-void

    .line 11
    :cond_0
    new-instance p1, Lhi2;

    .line 12
    .line 13
    invoke-virtual {p0}, Landroidx/fragment/app/Fragment;->getActivity()Landroidx/fragment/app/r;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    invoke-direct {p1, v0}, Lhi2;-><init>(Landroidx/fragment/app/r;)V

    .line 18
    .line 19
    .line 20
    const-class v0, Lyi;

    .line 21
    .line 22
    invoke-virtual {p1, v0}, Lhi2;->b(Ljava/lang/Class;)Lb73;

    .line 23
    .line 24
    .line 25
    move-result-object p1

    .line 26
    check-cast p1, Lyi;

    .line 27
    .line 28
    iput-object p1, p0, Lki;->X:Lyi;

    .line 29
    .line 30
    iget-object v0, p1, Lyi;->r:Lbu1;

    .line 31
    .line 32
    if-nez v0, :cond_1

    .line 33
    .line 34
    new-instance v0, Lbu1;

    .line 35
    .line 36
    invoke-direct {v0}, Landroidx/lifecycle/b;-><init>()V

    .line 37
    .line 38
    .line 39
    iput-object v0, p1, Lyi;->r:Lbu1;

    .line 40
    .line 41
    :cond_1
    new-instance p1, Ldi;

    .line 42
    .line 43
    const/4 v1, 0x0

    .line 44
    invoke-direct {p1, p0, v1}, Ldi;-><init>(Lki;B)V

    .line 45
    .line 46
    .line 47
    invoke-virtual {v0, p0, p1}, Landroidx/lifecycle/b;->e(Ljl1;Lnx1;)V

    .line 48
    .line 49
    .line 50
    iget-object p1, p0, Lki;->X:Lyi;

    .line 51
    .line 52
    iget-object v0, p1, Lyi;->s:Lbu1;

    .line 53
    .line 54
    if-nez v0, :cond_2

    .line 55
    .line 56
    new-instance v0, Lbu1;

    .line 57
    .line 58
    invoke-direct {v0}, Landroidx/lifecycle/b;-><init>()V

    .line 59
    .line 60
    .line 61
    iput-object v0, p1, Lyi;->s:Lbu1;

    .line 62
    .line 63
    :cond_2
    new-instance p1, Ldi;

    .line 64
    .line 65
    const/4 v1, 0x1

    .line 66
    invoke-direct {p1, p0, v1}, Ldi;-><init>(Lki;B)V

    .line 67
    .line 68
    .line 69
    invoke-virtual {v0, p0, p1}, Landroidx/lifecycle/b;->e(Ljl1;Lnx1;)V

    .line 70
    .line 71
    .line 72
    iget-object p1, p0, Lki;->X:Lyi;

    .line 73
    .line 74
    iget-object v0, p1, Lyi;->t:Lbu1;

    .line 75
    .line 76
    if-nez v0, :cond_3

    .line 77
    .line 78
    new-instance v0, Lbu1;

    .line 79
    .line 80
    invoke-direct {v0}, Landroidx/lifecycle/b;-><init>()V

    .line 81
    .line 82
    .line 83
    iput-object v0, p1, Lyi;->t:Lbu1;

    .line 84
    .line 85
    :cond_3
    new-instance p1, Ldi;

    .line 86
    .line 87
    const/4 v1, 0x2

    .line 88
    invoke-direct {p1, p0, v1}, Ldi;-><init>(Lki;B)V

    .line 89
    .line 90
    .line 91
    invoke-virtual {v0, p0, p1}, Landroidx/lifecycle/b;->e(Ljl1;Lnx1;)V

    .line 92
    .line 93
    .line 94
    iget-object p1, p0, Lki;->X:Lyi;

    .line 95
    .line 96
    iget-object v0, p1, Lyi;->u:Lbu1;

    .line 97
    .line 98
    if-nez v0, :cond_4

    .line 99
    .line 100
    new-instance v0, Lbu1;

    .line 101
    .line 102
    invoke-direct {v0}, Landroidx/lifecycle/b;-><init>()V

    .line 103
    .line 104
    .line 105
    iput-object v0, p1, Lyi;->u:Lbu1;

    .line 106
    .line 107
    :cond_4
    new-instance p1, Ldi;

    .line 108
    .line 109
    const/4 v1, 0x3

    .line 110
    invoke-direct {p1, p0, v1}, Ldi;-><init>(Lki;B)V

    .line 111
    .line 112
    .line 113
    invoke-virtual {v0, p0, p1}, Landroidx/lifecycle/b;->e(Ljl1;Lnx1;)V

    .line 114
    .line 115
    .line 116
    iget-object p1, p0, Lki;->X:Lyi;

    .line 117
    .line 118
    iget-object v0, p1, Lyi;->v:Lbu1;

    .line 119
    .line 120
    if-nez v0, :cond_5

    .line 121
    .line 122
    new-instance v0, Lbu1;

    .line 123
    .line 124
    invoke-direct {v0}, Landroidx/lifecycle/b;-><init>()V

    .line 125
    .line 126
    .line 127
    iput-object v0, p1, Lyi;->v:Lbu1;

    .line 128
    .line 129
    :cond_5
    new-instance p1, Ldi;

    .line 130
    .line 131
    const/4 v1, 0x4

    .line 132
    invoke-direct {p1, p0, v1}, Ldi;-><init>(Lki;B)V

    .line 133
    .line 134
    .line 135
    invoke-virtual {v0, p0, p1}, Landroidx/lifecycle/b;->e(Ljl1;Lnx1;)V

    .line 136
    .line 137
    .line 138
    iget-object p1, p0, Lki;->X:Lyi;

    .line 139
    .line 140
    iget-object v0, p1, Lyi;->x:Lbu1;

    .line 141
    .line 142
    if-nez v0, :cond_6

    .line 143
    .line 144
    new-instance v0, Lbu1;

    .line 145
    .line 146
    invoke-direct {v0}, Landroidx/lifecycle/b;-><init>()V

    .line 147
    .line 148
    .line 149
    iput-object v0, p1, Lyi;->x:Lbu1;

    .line 150
    .line 151
    :cond_6
    new-instance p1, Ldi;

    .line 152
    .line 153
    const/4 v1, 0x5

    .line 154
    invoke-direct {p1, p0, v1}, Ldi;-><init>(Lki;B)V

    .line 155
    .line 156
    .line 157
    invoke-virtual {v0, p0, p1}, Landroidx/lifecycle/b;->e(Ljl1;Lnx1;)V

    .line 158
    .line 159
    .line 160
    return-void
.end method

.method public final onStart()V
    .locals 4

    .line 1
    invoke-super {p0}, Landroidx/fragment/app/Fragment;->onStart()V

    .line 2
    .line 3
    .line 4
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 5
    .line 6
    const/16 v1, 0x1d

    .line 7
    .line 8
    if-ne v0, v1, :cond_0

    .line 9
    .line 10
    iget-object v0, p0, Lki;->X:Lyi;

    .line 11
    .line 12
    invoke-virtual {v0}, Lyi;->c()I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    invoke-static {v0}, Liv3;->b(I)Z

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    if-eqz v0, :cond_0

    .line 21
    .line 22
    iget-object v0, p0, Lki;->X:Lyi;

    .line 23
    .line 24
    const/4 v1, 0x1

    .line 25
    iput-boolean v1, v0, Lyi;->q:Z

    .line 26
    .line 27
    new-instance v1, Lji;

    .line 28
    .line 29
    const/4 v2, 0x2

    .line 30
    invoke-direct {v1, v0, v2}, Lji;-><init>(Lyi;B)V

    .line 31
    .line 32
    .line 33
    const-wide/16 v2, 0xfa

    .line 34
    .line 35
    iget-object p0, p0, Lki;->W:Landroid/os/Handler;

    .line 36
    .line 37
    invoke-virtual {p0, v1, v2, v3}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 38
    .line 39
    .line 40
    :cond_0
    return-void
.end method

.method public final onStop()V
    .locals 2

    .line 1
    invoke-super {p0}, Landroidx/fragment/app/Fragment;->onStop()V

    .line 2
    .line 3
    .line 4
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 5
    .line 6
    const/16 v1, 0x1d

    .line 7
    .line 8
    if-ge v0, v1, :cond_1

    .line 9
    .line 10
    iget-object v0, p0, Lki;->X:Lyi;

    .line 11
    .line 12
    iget-boolean v0, v0, Lyi;->o:Z

    .line 13
    .line 14
    if-nez v0, :cond_1

    .line 15
    .line 16
    invoke-virtual {p0}, Landroidx/fragment/app/Fragment;->getActivity()Landroidx/fragment/app/r;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    if-eqz v0, :cond_0

    .line 21
    .line 22
    invoke-virtual {v0}, Landroid/app/Activity;->isChangingConfigurations()Z

    .line 23
    .line 24
    .line 25
    move-result v0

    .line 26
    if-nez v0, :cond_1

    .line 27
    .line 28
    :cond_0
    const/4 v0, 0x0

    .line 29
    invoke-virtual {p0, v0}, Lki;->i(I)V

    .line 30
    .line 31
    .line 32
    :cond_1
    return-void
.end method

.method public final p(Lqi;)V
    .locals 4

    .line 1
    iget-object v0, p0, Lki;->X:Lyi;

    .line 2
    .line 3
    iget-boolean v1, v0, Lyi;->n:Z

    .line 4
    .line 5
    if-nez v1, :cond_0

    .line 6
    .line 7
    const-string p1, "BiometricFragment"

    .line 8
    .line 9
    const-string v0, "Success not sent to client. Client is not awaiting a result."

    .line 10
    .line 11
    invoke-static {p1, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 12
    .line 13
    .line 14
    goto :goto_0

    .line 15
    :cond_0
    const/4 v1, 0x0

    .line 16
    iput-boolean v1, v0, Lyi;->n:Z

    .line 17
    .line 18
    iget-object v0, v0, Lyi;->d:Ljava/util/concurrent/Executor;

    .line 19
    .line 20
    if-nez v0, :cond_1

    .line 21
    .line 22
    new-instance v0, Lwi;

    .line 23
    .line 24
    invoke-direct {v0}, Lwi;-><init>()V

    .line 25
    .line 26
    .line 27
    :cond_1
    new-instance v2, Lyz0;

    .line 28
    .line 29
    const/4 v3, 0x6

    .line 30
    invoke-direct {v2, p0, p1, v3, v1}, Lyz0;-><init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 31
    .line 32
    .line 33
    invoke-interface {v0, v2}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 34
    .line 35
    .line 36
    :goto_0
    invoke-virtual {p0}, Lki;->dismiss()V

    .line 37
    .line 38
    .line 39
    return-void
.end method

.method public final q(Ljava/lang/CharSequence;)V
    .locals 2

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    const p1, 0x7f0f0062

    .line 4
    .line 5
    .line 6
    invoke-virtual {p0, p1}, Landroidx/fragment/app/Fragment;->getString(I)Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    :cond_0
    iget-object v0, p0, Lki;->X:Lyi;

    .line 11
    .line 12
    const/4 v1, 0x2

    .line 13
    invoke-virtual {v0, v1}, Lyi;->d(I)V

    .line 14
    .line 15
    .line 16
    iget-object p0, p0, Lki;->X:Lyi;

    .line 17
    .line 18
    iget-object v0, p0, Lyi;->A:Lbu1;

    .line 19
    .line 20
    if-nez v0, :cond_1

    .line 21
    .line 22
    new-instance v0, Lbu1;

    .line 23
    .line 24
    invoke-direct {v0}, Landroidx/lifecycle/b;-><init>()V

    .line 25
    .line 26
    .line 27
    iput-object v0, p0, Lyi;->A:Lbu1;

    .line 28
    .line 29
    :cond_1
    invoke-static {v0, p1}, Lyi;->f(Lbu1;Ljava/lang/Object;)V

    .line 30
    .line 31
    .line 32
    return-void
.end method

.method public final r()V
    .locals 11

    .line 1
    iget-object v0, p0, Lki;->X:Lyi;

    .line 2
    .line 3
    iget-boolean v0, v0, Lyi;->m:Z

    .line 4
    .line 5
    if-nez v0, :cond_17

    .line 6
    .line 7
    invoke-virtual {p0}, Landroidx/fragment/app/Fragment;->getContext()Landroid/content/Context;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    const-string v1, "BiometricFragment"

    .line 12
    .line 13
    if-nez v0, :cond_0

    .line 14
    .line 15
    const-string p0, "Not showing biometric prompt. Context is null."

    .line 16
    .line 17
    invoke-static {v1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 18
    .line 19
    .line 20
    return-void

    .line 21
    :cond_0
    iget-object v0, p0, Lki;->X:Lyi;

    .line 22
    .line 23
    const/4 v2, 0x1

    .line 24
    iput-boolean v2, v0, Lyi;->m:Z

    .line 25
    .line 26
    iput-boolean v2, v0, Lyi;->n:Z

    .line 27
    .line 28
    invoke-virtual {p0}, Lki;->l()Z

    .line 29
    .line 30
    .line 31
    move-result v0

    .line 32
    if-eqz v0, :cond_1

    .line 33
    .line 34
    invoke-virtual {p0}, Landroidx/fragment/app/Fragment;->requireContext()Landroid/content/Context;

    .line 35
    .line 36
    .line 37
    move-result-object v0

    .line 38
    invoke-virtual {v0}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 39
    .line 40
    .line 41
    move-result-object v0

    .line 42
    const/16 v1, 0xc

    .line 43
    .line 44
    invoke-static {v0, v1}, Lh04;->a(Landroid/content/Context;I)Ljava/lang/String;

    .line 45
    .line 46
    .line 47
    move-result-object v0

    .line 48
    invoke-virtual {p0, v1, v0}, Lki;->n(ILjava/lang/CharSequence;)V

    .line 49
    .line 50
    .line 51
    return-void

    .line 52
    :cond_1
    invoke-virtual {p0}, Landroidx/fragment/app/Fragment;->requireContext()Landroid/content/Context;

    .line 53
    .line 54
    .line 55
    move-result-object v0

    .line 56
    invoke-virtual {v0}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 57
    .line 58
    .line 59
    move-result-object v0

    .line 60
    invoke-static {v0}, Lfi;->d(Landroid/content/Context;)Landroid/hardware/biometrics/BiometricPrompt$Builder;

    .line 61
    .line 62
    .line 63
    move-result-object v0

    .line 64
    iget-object v3, p0, Lki;->X:Lyi;

    .line 65
    .line 66
    iget-object v3, v3, Lyi;->f:Lsi;

    .line 67
    .line 68
    const/4 v4, 0x0

    .line 69
    if-eqz v3, :cond_2

    .line 70
    .line 71
    iget-object v5, v3, Lsi;->a:Ljava/lang/String;

    .line 72
    .line 73
    goto :goto_0

    .line 74
    :cond_2
    move-object v5, v4

    .line 75
    :goto_0
    if-eqz v3, :cond_3

    .line 76
    .line 77
    iget-object v6, v3, Lsi;->b:Ljava/lang/String;

    .line 78
    .line 79
    goto :goto_1

    .line 80
    :cond_3
    move-object v6, v4

    .line 81
    :goto_1
    if-eqz v3, :cond_4

    .line 82
    .line 83
    iget-object v3, v3, Lsi;->c:Ljava/lang/String;

    .line 84
    .line 85
    goto :goto_2

    .line 86
    :cond_4
    move-object v3, v4

    .line 87
    :goto_2
    if-eqz v5, :cond_5

    .line 88
    .line 89
    invoke-static {v0, v5}, Lfi;->h(Landroid/hardware/biometrics/BiometricPrompt$Builder;Ljava/lang/CharSequence;)V

    .line 90
    .line 91
    .line 92
    :cond_5
    if-eqz v6, :cond_6

    .line 93
    .line 94
    invoke-static {v0, v6}, Lfi;->g(Landroid/hardware/biometrics/BiometricPrompt$Builder;Ljava/lang/CharSequence;)V

    .line 95
    .line 96
    .line 97
    :cond_6
    if-eqz v3, :cond_7

    .line 98
    .line 99
    invoke-static {v0, v3}, Lfi;->e(Landroid/hardware/biometrics/BiometricPrompt$Builder;Ljava/lang/CharSequence;)V

    .line 100
    .line 101
    .line 102
    :cond_7
    iget-object v3, p0, Lki;->X:Lyi;

    .line 103
    .line 104
    iget-object v5, v3, Lyi;->k:Ljava/lang/String;

    .line 105
    .line 106
    const-string v6, ""

    .line 107
    .line 108
    if-eqz v5, :cond_8

    .line 109
    .line 110
    move-object v4, v5

    .line 111
    goto :goto_3

    .line 112
    :cond_8
    iget-object v3, v3, Lyi;->f:Lsi;

    .line 113
    .line 114
    if-eqz v3, :cond_9

    .line 115
    .line 116
    iget-object v4, v3, Lsi;->d:Ljava/lang/String;

    .line 117
    .line 118
    if-nez v4, :cond_9

    .line 119
    .line 120
    move-object v4, v6

    .line 121
    :cond_9
    :goto_3
    invoke-static {v4}, Landroid/text/TextUtils;->isEmpty(Ljava/lang/CharSequence;)Z

    .line 122
    .line 123
    .line 124
    move-result v3

    .line 125
    if-nez v3, :cond_c

    .line 126
    .line 127
    iget-object v3, p0, Lki;->X:Lyi;

    .line 128
    .line 129
    iget-object v3, v3, Lyi;->d:Ljava/util/concurrent/Executor;

    .line 130
    .line 131
    if-nez v3, :cond_a

    .line 132
    .line 133
    new-instance v3, Lwi;

    .line 134
    .line 135
    invoke-direct {v3}, Lwi;-><init>()V

    .line 136
    .line 137
    .line 138
    :cond_a
    iget-object v5, p0, Lki;->X:Lyi;

    .line 139
    .line 140
    iget-object v7, v5, Lyi;->j:Lxi;

    .line 141
    .line 142
    if-nez v7, :cond_b

    .line 143
    .line 144
    new-instance v7, Lxi;

    .line 145
    .line 146
    invoke-direct {v7, v5}, Lxi;-><init>(Lyi;)V

    .line 147
    .line 148
    .line 149
    iput-object v7, v5, Lyi;->j:Lxi;

    .line 150
    .line 151
    :cond_b
    invoke-static {v0, v4, v3, v7}, Lfi;->f(Landroid/hardware/biometrics/BiometricPrompt$Builder;Ljava/lang/CharSequence;Ljava/util/concurrent/Executor;Landroid/content/DialogInterface$OnClickListener;)V

    .line 152
    .line 153
    .line 154
    :cond_c
    sget v3, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 155
    .line 156
    const/16 v4, 0x1d

    .line 157
    .line 158
    if-lt v3, v4, :cond_e

    .line 159
    .line 160
    iget-object v5, p0, Lki;->X:Lyi;

    .line 161
    .line 162
    iget-object v5, v5, Lyi;->f:Lsi;

    .line 163
    .line 164
    if-eqz v5, :cond_d

    .line 165
    .line 166
    const/4 v5, 0x0

    .line 167
    goto :goto_4

    .line 168
    :cond_d
    move v5, v2

    .line 169
    :goto_4
    invoke-static {v0, v5}, Lgi;->a(Landroid/hardware/biometrics/BiometricPrompt$Builder;Z)V

    .line 170
    .line 171
    .line 172
    :cond_e
    iget-object v5, p0, Lki;->X:Lyi;

    .line 173
    .line 174
    invoke-virtual {v5}, Lyi;->c()I

    .line 175
    .line 176
    .line 177
    move-result v5

    .line 178
    const/16 v7, 0x1e

    .line 179
    .line 180
    if-lt v3, v7, :cond_f

    .line 181
    .line 182
    invoke-static {v0, v5}, Lhi;->a(Landroid/hardware/biometrics/BiometricPrompt$Builder;I)V

    .line 183
    .line 184
    .line 185
    goto :goto_5

    .line 186
    :cond_f
    if-lt v3, v4, :cond_10

    .line 187
    .line 188
    invoke-static {v5}, Liv3;->b(I)Z

    .line 189
    .line 190
    .line 191
    move-result v3

    .line 192
    invoke-static {v0, v3}, Lgi;->b(Landroid/hardware/biometrics/BiometricPrompt$Builder;Z)V

    .line 193
    .line 194
    .line 195
    :cond_10
    :goto_5
    invoke-static {v0}, Lfi;->c(Landroid/hardware/biometrics/BiometricPrompt$Builder;)Landroid/hardware/biometrics/BiometricPrompt;

    .line 196
    .line 197
    .line 198
    move-result-object v0

    .line 199
    invoke-virtual {p0}, Landroidx/fragment/app/Fragment;->getContext()Landroid/content/Context;

    .line 200
    .line 201
    .line 202
    move-result-object v3

    .line 203
    iget-object v4, p0, Lki;->X:Lyi;

    .line 204
    .line 205
    iget-object v4, v4, Lyi;->g:Lri;

    .line 206
    .line 207
    invoke-static {v4}, Lzy3;->c(Lri;)Landroid/hardware/biometrics/BiometricPrompt$CryptoObject;

    .line 208
    .line 209
    .line 210
    move-result-object v4

    .line 211
    iget-object v5, p0, Lki;->X:Lyi;

    .line 212
    .line 213
    iget-object v7, v5, Lyi;->i:Lmj3;

    .line 214
    .line 215
    if-nez v7, :cond_11

    .line 216
    .line 217
    new-instance v7, Lmj3;

    .line 218
    .line 219
    const/16 v8, 0x12

    .line 220
    .line 221
    invoke-direct {v7, v8}, Lmj3;-><init>(B)V

    .line 222
    .line 223
    .line 224
    iput-object v7, v5, Lyi;->i:Lmj3;

    .line 225
    .line 226
    :cond_11
    iget-object v5, v7, Lmj3;->X:Ljava/lang/Object;

    .line 227
    .line 228
    check-cast v5, Landroid/os/CancellationSignal;

    .line 229
    .line 230
    if-nez v5, :cond_12

    .line 231
    .line 232
    invoke-static {}, Lbx;->b()Landroid/os/CancellationSignal;

    .line 233
    .line 234
    .line 235
    move-result-object v5

    .line 236
    iput-object v5, v7, Lmj3;->X:Ljava/lang/Object;

    .line 237
    .line 238
    :cond_12
    new-instance v7, Lii;

    .line 239
    .line 240
    invoke-direct {v7}, Lii;-><init>()V

    .line 241
    .line 242
    .line 243
    iget-object v8, p0, Lki;->X:Lyi;

    .line 244
    .line 245
    iget-object v9, v8, Lyi;->h:Lcd;

    .line 246
    .line 247
    if-nez v9, :cond_13

    .line 248
    .line 249
    new-instance v9, Lcd;

    .line 250
    .line 251
    new-instance v10, Lvi;

    .line 252
    .line 253
    invoke-direct {v10, v8}, Lvi;-><init>(Lyi;)V

    .line 254
    .line 255
    .line 256
    invoke-direct {v9, v10}, Lcd;-><init>(Lvi;)V

    .line 257
    .line 258
    .line 259
    iput-object v9, v8, Lyi;->h:Lcd;

    .line 260
    .line 261
    :cond_13
    iget-object v8, v9, Lcd;->a:Landroid/hardware/biometrics/BiometricPrompt$AuthenticationCallback;

    .line 262
    .line 263
    if-nez v8, :cond_14

    .line 264
    .line 265
    iget-object v8, v9, Lcd;->b:Lvi;

    .line 266
    .line 267
    invoke-static {v8}, Lzc;->a(Lbd;)Landroid/hardware/biometrics/BiometricPrompt$AuthenticationCallback;

    .line 268
    .line 269
    .line 270
    move-result-object v8

    .line 271
    iput-object v8, v9, Lcd;->a:Landroid/hardware/biometrics/BiometricPrompt$AuthenticationCallback;

    .line 272
    .line 273
    :cond_14
    if-nez v4, :cond_15

    .line 274
    .line 275
    :try_start_0
    invoke-static {v0, v5, v7, v8}, Lfi;->b(Landroid/hardware/biometrics/BiometricPrompt;Landroid/os/CancellationSignal;Ljava/util/concurrent/Executor;Landroid/hardware/biometrics/BiometricPrompt$AuthenticationCallback;)V

    .line 276
    .line 277
    .line 278
    return-void

    .line 279
    :cond_15
    invoke-static {v0, v4, v5, v7, v8}, Lfi;->a(Landroid/hardware/biometrics/BiometricPrompt;Landroid/hardware/biometrics/BiometricPrompt$CryptoObject;Landroid/os/CancellationSignal;Ljava/util/concurrent/Executor;Landroid/hardware/biometrics/BiometricPrompt$AuthenticationCallback;)V
    :try_end_0
    .catch Ljava/lang/NullPointerException; {:try_start_0 .. :try_end_0} :catch_0

    .line 280
    .line 281
    .line 282
    return-void

    .line 283
    :catch_0
    move-exception v0

    .line 284
    const-string v4, "Got NPE while authenticating with biometric prompt."

    .line 285
    .line 286
    invoke-static {v1, v4, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 287
    .line 288
    .line 289
    if-eqz v3, :cond_16

    .line 290
    .line 291
    const v0, 0x7f0f0062

    .line 292
    .line 293
    .line 294
    invoke-virtual {v3, v0}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 295
    .line 296
    .line 297
    move-result-object v6

    .line 298
    :cond_16
    invoke-virtual {p0, v2, v6}, Lki;->n(ILjava/lang/CharSequence;)V

    .line 299
    .line 300
    .line 301
    :cond_17
    return-void
.end method
