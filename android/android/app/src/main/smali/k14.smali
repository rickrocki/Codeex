.class public abstract Lk14;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static a(Landroid/content/Context;Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;)Lk11;
    .locals 6

    .line 1
    new-instance v0, Lk11;

    .line 2
    .line 3
    invoke-static {p1}, Lmv3;->f(Ljava/lang/Object;)V

    .line 4
    .line 5
    .line 6
    new-instance v1, Lhw1;

    .line 7
    .line 8
    const/16 v2, 0x8

    .line 9
    .line 10
    invoke-direct {v1, v2}, Lhw1;-><init>(B)V

    .line 11
    .line 12
    .line 13
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    new-instance v5, Ly01;

    .line 18
    .line 19
    invoke-direct {v5, v1, v2}, Ly01;-><init>(Lhw1;Landroid/os/Looper;)V

    .line 20
    .line 21
    .line 22
    const/4 v2, 0x0

    .line 23
    sget-object v3, Lxc;->a:Lmj3;

    .line 24
    .line 25
    move-object v1, p0

    .line 26
    move-object v4, p1

    .line 27
    invoke-direct/range {v0 .. v5}, Lz01;-><init>(Landroid/content/Context;Landroid/app/Activity;Lmj3;Lv6;Ly01;)V

    .line 28
    .line 29
    .line 30
    return-object v0
.end method

.method public static b(Landroid/content/Intent;)Lf24;
    .locals 4

    .line 1
    sget-object v0, Lzf3;->a:Lcc;

    .line 2
    .line 3
    sget-object v0, Lcom/google/android/gms/common/api/Status;->c0:Lcom/google/android/gms/common/api/Status;

    .line 4
    .line 5
    const/4 v1, 0x0

    .line 6
    if-nez p0, :cond_0

    .line 7
    .line 8
    new-instance p0, Ln11;

    .line 9
    .line 10
    invoke-direct {p0, v1, v0}, Ln11;-><init>(Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;Lcom/google/android/gms/common/api/Status;)V

    .line 11
    .line 12
    .line 13
    goto :goto_0

    .line 14
    :cond_0
    const-string v2, "googleSignInStatus"

    .line 15
    .line 16
    invoke-virtual {p0, v2}, Landroid/content/Intent;->getParcelableExtra(Ljava/lang/String;)Landroid/os/Parcelable;

    .line 17
    .line 18
    .line 19
    move-result-object v2

    .line 20
    check-cast v2, Lcom/google/android/gms/common/api/Status;

    .line 21
    .line 22
    const-string v3, "googleSignInAccount"

    .line 23
    .line 24
    invoke-virtual {p0, v3}, Landroid/content/Intent;->getParcelableExtra(Ljava/lang/String;)Landroid/os/Parcelable;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    check-cast p0, Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;

    .line 29
    .line 30
    if-nez p0, :cond_2

    .line 31
    .line 32
    new-instance p0, Ln11;

    .line 33
    .line 34
    if-eqz v2, :cond_1

    .line 35
    .line 36
    move-object v0, v2

    .line 37
    :cond_1
    invoke-direct {p0, v1, v0}, Ln11;-><init>(Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;Lcom/google/android/gms/common/api/Status;)V

    .line 38
    .line 39
    .line 40
    goto :goto_0

    .line 41
    :cond_2
    new-instance v0, Ln11;

    .line 42
    .line 43
    sget-object v1, Lcom/google/android/gms/common/api/Status;->a0:Lcom/google/android/gms/common/api/Status;

    .line 44
    .line 45
    invoke-direct {v0, p0, v1}, Ln11;-><init>(Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;Lcom/google/android/gms/common/api/Status;)V

    .line 46
    .line 47
    .line 48
    move-object p0, v0

    .line 49
    :goto_0
    iget-object v0, p0, Ln11;->W:Lcom/google/android/gms/common/api/Status;

    .line 50
    .line 51
    invoke-virtual {v0}, Lcom/google/android/gms/common/api/Status;->b()Z

    .line 52
    .line 53
    .line 54
    move-result v1

    .line 55
    if-eqz v1, :cond_3

    .line 56
    .line 57
    iget-object p0, p0, Ln11;->X:Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;

    .line 58
    .line 59
    if-eqz p0, :cond_3

    .line 60
    .line 61
    invoke-static {p0}, Ljy3;->d(Ljava/lang/Object;)Lf24;

    .line 62
    .line 63
    .line 64
    move-result-object p0

    .line 65
    return-object p0

    .line 66
    :cond_3
    invoke-static {v0}, Lvu3;->a(Lcom/google/android/gms/common/api/Status;)Lc7;

    .line 67
    .line 68
    .line 69
    move-result-object p0

    .line 70
    invoke-static {p0}, Ljy3;->c(Ljava/lang/Exception;)Lf24;

    .line 71
    .line 72
    .line 73
    move-result-object p0

    .line 74
    return-object p0
.end method
