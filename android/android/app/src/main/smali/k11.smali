.class public final Lk11;
.super Lz01;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final k:La24;

.field public static l:B = 0x1t


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, La24;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lk11;->k:La24;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final d()Landroid/content/Intent;
    .locals 4

    .line 1
    invoke-virtual {p0}, Lk11;->h()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    add-int/lit8 v1, v0, -0x1

    .line 6
    .line 7
    if-eqz v0, :cond_2

    .line 8
    .line 9
    const/4 v0, 0x2

    .line 10
    const/4 v2, 0x0

    .line 11
    iget-object v3, p0, Lz01;->d:Lv6;

    .line 12
    .line 13
    iget-object p0, p0, Lz01;->a:Landroid/content/Context;

    .line 14
    .line 15
    if-eq v1, v0, :cond_1

    .line 16
    .line 17
    const/4 v0, 0x3

    .line 18
    if-eq v1, v0, :cond_0

    .line 19
    .line 20
    check-cast v3, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;

    .line 21
    .line 22
    sget-object v0, Lzf3;->a:Lcc;

    .line 23
    .line 24
    const-string v1, "getNoImplementationSignInIntent()"

    .line 25
    .line 26
    new-array v2, v2, [Ljava/lang/Object;

    .line 27
    .line 28
    invoke-virtual {v0, v1, v2}, Lcc;->b(Ljava/lang/String;[Ljava/lang/Object;)V

    .line 29
    .line 30
    .line 31
    invoke-static {p0, v3}, Lzf3;->a(Landroid/content/Context;Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;)Landroid/content/Intent;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    const-string v0, "com.google.android.gms.auth.NO_IMPL"

    .line 36
    .line 37
    invoke-virtual {p0, v0}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    .line 38
    .line 39
    .line 40
    return-object p0

    .line 41
    :cond_0
    check-cast v3, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;

    .line 42
    .line 43
    invoke-static {p0, v3}, Lzf3;->a(Landroid/content/Context;Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;)Landroid/content/Intent;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    return-object p0

    .line 48
    :cond_1
    check-cast v3, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;

    .line 49
    .line 50
    sget-object v0, Lzf3;->a:Lcc;

    .line 51
    .line 52
    const-string v1, "getFallbackSignInIntent()"

    .line 53
    .line 54
    new-array v2, v2, [Ljava/lang/Object;

    .line 55
    .line 56
    invoke-virtual {v0, v1, v2}, Lcc;->b(Ljava/lang/String;[Ljava/lang/Object;)V

    .line 57
    .line 58
    .line 59
    invoke-static {p0, v3}, Lzf3;->a(Landroid/content/Context;Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;)Landroid/content/Intent;

    .line 60
    .line 61
    .line 62
    move-result-object p0

    .line 63
    const-string v0, "com.google.android.gms.auth.APPAUTH_SIGN_IN"

    .line 64
    .line 65
    invoke-virtual {p0, v0}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    .line 66
    .line 67
    .line 68
    return-object p0

    .line 69
    :cond_2
    const/4 p0, 0x0

    .line 70
    throw p0
.end method

.method public final e()Lf24;
    .locals 5

    .line 1
    invoke-virtual {p0}, Lk11;->h()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x3

    .line 6
    const/4 v2, 0x0

    .line 7
    const/4 v3, 0x1

    .line 8
    if-ne v0, v1, :cond_0

    .line 9
    .line 10
    move v0, v3

    .line 11
    goto :goto_0

    .line 12
    :cond_0
    move v0, v2

    .line 13
    :goto_0
    sget-object v1, Lzf3;->a:Lcc;

    .line 14
    .line 15
    const-string v4, "Revoking access"

    .line 16
    .line 17
    new-array v2, v2, [Ljava/lang/Object;

    .line 18
    .line 19
    invoke-virtual {v1, v4, v2}, Lcc;->b(Ljava/lang/String;[Ljava/lang/Object;)V

    .line 20
    .line 21
    .line 22
    iget-object v1, p0, Lz01;->a:Landroid/content/Context;

    .line 23
    .line 24
    invoke-static {v1}, Lep2;->a(Landroid/content/Context;)Lep2;

    .line 25
    .line 26
    .line 27
    move-result-object v2

    .line 28
    const-string v4, "refreshToken"

    .line 29
    .line 30
    invoke-virtual {v2, v4}, Lep2;->d(Ljava/lang/String;)Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object v2

    .line 34
    invoke-static {v1}, Lzf3;->b(Landroid/content/Context;)V

    .line 35
    .line 36
    .line 37
    if-eqz v0, :cond_2

    .line 38
    .line 39
    if-nez v2, :cond_1

    .line 40
    .line 41
    sget-object p0, Lnf3;->Y:Lcc;

    .line 42
    .line 43
    new-instance p0, Lcom/google/android/gms/common/api/Status;

    .line 44
    .line 45
    const/4 v0, 0x4

    .line 46
    const/4 v1, 0x0

    .line 47
    invoke-direct {p0, v0, v1, v1, v1}, Lcom/google/android/gms/common/api/Status;-><init>(ILjava/lang/String;Landroid/app/PendingIntent;Li50;)V

    .line 48
    .line 49
    .line 50
    invoke-virtual {p0}, Lcom/google/android/gms/common/api/Status;->b()Z

    .line 51
    .line 52
    .line 53
    move-result v0

    .line 54
    xor-int/2addr v0, v3

    .line 55
    const-string v1, "Status code must not be SUCCESS"

    .line 56
    .line 57
    invoke-static {v1, v0}, Lmv3;->a(Ljava/lang/String;Z)V

    .line 58
    .line 59
    .line 60
    new-instance v0, Lse3;

    .line 61
    .line 62
    invoke-direct {v0, p0}, Lse3;-><init>(Lcom/google/android/gms/common/api/Status;)V

    .line 63
    .line 64
    .line 65
    invoke-virtual {v0, p0}, Lcom/google/android/gms/common/api/internal/BasePendingResult;->h(Lcf2;)V

    .line 66
    .line 67
    .line 68
    goto :goto_1

    .line 69
    :cond_1
    new-instance p0, Lnf3;

    .line 70
    .line 71
    invoke-direct {p0, v2}, Lnf3;-><init>(Ljava/lang/String;)V

    .line 72
    .line 73
    .line 74
    new-instance v0, Ljava/lang/Thread;

    .line 75
    .line 76
    invoke-direct {v0, p0}, Ljava/lang/Thread;-><init>(Ljava/lang/Runnable;)V

    .line 77
    .line 78
    .line 79
    invoke-virtual {v0}, Ljava/lang/Thread;->start()V

    .line 80
    .line 81
    .line 82
    iget-object v0, p0, Lnf3;->X:Lxo2;

    .line 83
    .line 84
    goto :goto_1

    .line 85
    :cond_2
    new-instance v0, Lxf3;

    .line 86
    .line 87
    iget-object p0, p0, Lz01;->h:Lyd3;

    .line 88
    .line 89
    invoke-direct {v0, p0, v3}, Lxf3;-><init>(Lyd3;B)V

    .line 90
    .line 91
    .line 92
    iget-object p0, p0, Lyd3;->a:Lz01;

    .line 93
    .line 94
    invoke-virtual {p0, v3, v0}, Lz01;->b(ILyf3;)V

    .line 95
    .line 96
    .line 97
    :goto_1
    new-instance p0, Liw1;

    .line 98
    .line 99
    const/16 v1, 0x18

    .line 100
    .line 101
    invoke-direct {p0, v1}, Liw1;-><init>(B)V

    .line 102
    .line 103
    .line 104
    new-instance v1, Lov2;

    .line 105
    .line 106
    invoke-direct {v1}, Lov2;-><init>()V

    .line 107
    .line 108
    .line 109
    new-instance v2, Lef3;

    .line 110
    .line 111
    invoke-direct {v2, v0, v1, p0}, Lef3;-><init>(Lcv3;Lov2;Ly12;)V

    .line 112
    .line 113
    .line 114
    invoke-virtual {v0, v2}, Lcom/google/android/gms/common/api/internal/BasePendingResult;->d(Lx12;)V

    .line 115
    .line 116
    .line 117
    iget-object p0, v1, Lov2;->a:Lf24;

    .line 118
    .line 119
    return-object p0
.end method

.method public final f()Lf24;
    .locals 6

    .line 1
    invoke-virtual {p0}, Lk11;->h()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x3

    .line 6
    const/4 v2, 0x0

    .line 7
    const/4 v3, 0x1

    .line 8
    if-ne v0, v1, :cond_0

    .line 9
    .line 10
    move v0, v3

    .line 11
    goto :goto_0

    .line 12
    :cond_0
    move v0, v2

    .line 13
    :goto_0
    sget-object v1, Lzf3;->a:Lcc;

    .line 14
    .line 15
    const-string v4, "Signing out"

    .line 16
    .line 17
    new-array v5, v2, [Ljava/lang/Object;

    .line 18
    .line 19
    invoke-virtual {v1, v4, v5}, Lcc;->b(Ljava/lang/String;[Ljava/lang/Object;)V

    .line 20
    .line 21
    .line 22
    iget-object v1, p0, Lz01;->a:Landroid/content/Context;

    .line 23
    .line 24
    invoke-static {v1}, Lzf3;->b(Landroid/content/Context;)V

    .line 25
    .line 26
    .line 27
    iget-object p0, p0, Lz01;->h:Lyd3;

    .line 28
    .line 29
    if-eqz v0, :cond_1

    .line 30
    .line 31
    new-instance v0, Lxo2;

    .line 32
    .line 33
    invoke-direct {v0, p0, v2}, Lxo2;-><init>(Lyd3;B)V

    .line 34
    .line 35
    .line 36
    sget-object p0, Lcom/google/android/gms/common/api/Status;->a0:Lcom/google/android/gms/common/api/Status;

    .line 37
    .line 38
    invoke-virtual {v0, p0}, Lcom/google/android/gms/common/api/internal/BasePendingResult;->h(Lcf2;)V

    .line 39
    .line 40
    .line 41
    goto :goto_1

    .line 42
    :cond_1
    new-instance v0, Lxf3;

    .line 43
    .line 44
    invoke-direct {v0, p0, v2}, Lxf3;-><init>(Lyd3;B)V

    .line 45
    .line 46
    .line 47
    iget-object p0, p0, Lyd3;->a:Lz01;

    .line 48
    .line 49
    invoke-virtual {p0, v3, v0}, Lz01;->b(ILyf3;)V

    .line 50
    .line 51
    .line 52
    :goto_1
    new-instance p0, Liw1;

    .line 53
    .line 54
    const/16 v1, 0x18

    .line 55
    .line 56
    invoke-direct {p0, v1}, Liw1;-><init>(B)V

    .line 57
    .line 58
    .line 59
    new-instance v1, Lov2;

    .line 60
    .line 61
    invoke-direct {v1}, Lov2;-><init>()V

    .line 62
    .line 63
    .line 64
    new-instance v2, Lef3;

    .line 65
    .line 66
    invoke-direct {v2, v0, v1, p0}, Lef3;-><init>(Lcv3;Lov2;Ly12;)V

    .line 67
    .line 68
    .line 69
    invoke-virtual {v0, v2}, Lcom/google/android/gms/common/api/internal/BasePendingResult;->d(Lx12;)V

    .line 70
    .line 71
    .line 72
    iget-object p0, v1, Lov2;->a:Lf24;

    .line 73
    .line 74
    return-object p0
.end method

.method public final g()Lf24;
    .locals 15

    .line 1
    iget-object v0, p0, Lz01;->h:Lyd3;

    .line 2
    .line 3
    iget-object v1, p0, Lz01;->a:Landroid/content/Context;

    .line 4
    .line 5
    iget-object v2, p0, Lz01;->d:Lv6;

    .line 6
    .line 7
    check-cast v2, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;

    .line 8
    .line 9
    invoke-virtual {p0}, Lk11;->h()I

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    const/4 v3, 0x3

    .line 14
    const/4 v4, 0x1

    .line 15
    const/4 v5, 0x0

    .line 16
    if-ne p0, v3, :cond_0

    .line 17
    .line 18
    move p0, v4

    .line 19
    goto :goto_0

    .line 20
    :cond_0
    move p0, v5

    .line 21
    :goto_0
    sget-object v3, Lzf3;->a:Lcc;

    .line 22
    .line 23
    const-string v6, "silentSignIn()"

    .line 24
    .line 25
    new-array v7, v5, [Ljava/lang/Object;

    .line 26
    .line 27
    invoke-virtual {v3, v6, v7}, Lcc;->b(Ljava/lang/String;[Ljava/lang/Object;)V

    .line 28
    .line 29
    .line 30
    const-string v6, "getEligibleSavedSignInResult()"

    .line 31
    .line 32
    new-array v7, v5, [Ljava/lang/Object;

    .line 33
    .line 34
    invoke-virtual {v3, v6, v7}, Lcc;->b(Ljava/lang/String;[Ljava/lang/Object;)V

    .line 35
    .line 36
    .line 37
    invoke-static {v2}, Lmv3;->f(Ljava/lang/Object;)V

    .line 38
    .line 39
    .line 40
    invoke-static {v1}, Lag3;->T(Landroid/content/Context;)Lag3;

    .line 41
    .line 42
    .line 43
    move-result-object v6

    .line 44
    monitor-enter v6

    .line 45
    :try_start_0
    iget-object v7, v6, Lag3;->Z:Ljava/lang/Object;

    .line 46
    .line 47
    check-cast v7, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 48
    .line 49
    monitor-exit v6

    .line 50
    const/4 v6, 0x0

    .line 51
    if-eqz v7, :cond_3

    .line 52
    .line 53
    iget-object v8, v7, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;->Y:Landroid/accounts/Account;

    .line 54
    .line 55
    iget-object v9, v2, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;->Y:Landroid/accounts/Account;

    .line 56
    .line 57
    if-nez v8, :cond_1

    .line 58
    .line 59
    if-nez v9, :cond_3

    .line 60
    .line 61
    goto :goto_1

    .line 62
    :cond_1
    invoke-virtual {v8, v9}, Landroid/accounts/Account;->equals(Ljava/lang/Object;)Z

    .line 63
    .line 64
    .line 65
    move-result v8

    .line 66
    if-eqz v8, :cond_3

    .line 67
    .line 68
    :goto_1
    iget-boolean v8, v2, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;->a0:Z

    .line 69
    .line 70
    if-nez v8, :cond_3

    .line 71
    .line 72
    iget-boolean v8, v2, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;->Z:Z

    .line 73
    .line 74
    if-eqz v8, :cond_2

    .line 75
    .line 76
    iget-boolean v8, v7, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;->Z:Z

    .line 77
    .line 78
    if-eqz v8, :cond_3

    .line 79
    .line 80
    iget-object v8, v2, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;->c0:Ljava/lang/String;

    .line 81
    .line 82
    iget-object v9, v7, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;->c0:Ljava/lang/String;

    .line 83
    .line 84
    invoke-static {v8, v9}, Lnd3;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 85
    .line 86
    .line 87
    move-result v8

    .line 88
    if-eqz v8, :cond_3

    .line 89
    .line 90
    :cond_2
    new-instance v8, Ljava/util/HashSet;

    .line 91
    .line 92
    new-instance v9, Ljava/util/ArrayList;

    .line 93
    .line 94
    iget-object v7, v7, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;->X:Ljava/util/ArrayList;

    .line 95
    .line 96
    invoke-direct {v9, v7}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 97
    .line 98
    .line 99
    invoke-direct {v8, v9}, Ljava/util/HashSet;-><init>(Ljava/util/Collection;)V

    .line 100
    .line 101
    .line 102
    new-instance v7, Ljava/util/HashSet;

    .line 103
    .line 104
    new-instance v9, Ljava/util/ArrayList;

    .line 105
    .line 106
    iget-object v10, v2, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;->X:Ljava/util/ArrayList;

    .line 107
    .line 108
    invoke-direct {v9, v10}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 109
    .line 110
    .line 111
    invoke-direct {v7, v9}, Ljava/util/HashSet;-><init>(Ljava/util/Collection;)V

    .line 112
    .line 113
    .line 114
    invoke-interface {v8, v7}, Ljava/util/Set;->containsAll(Ljava/util/Collection;)Z

    .line 115
    .line 116
    .line 117
    move-result v7

    .line 118
    if-eqz v7, :cond_3

    .line 119
    .line 120
    invoke-static {v1}, Lag3;->T(Landroid/content/Context;)Lag3;

    .line 121
    .line 122
    .line 123
    move-result-object v7

    .line 124
    monitor-enter v7

    .line 125
    :try_start_1
    iget-object v8, v7, Lag3;->Y:Ljava/lang/Object;

    .line 126
    .line 127
    check-cast v8, Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 128
    .line 129
    monitor-exit v7

    .line 130
    if-eqz v8, :cond_3

    .line 131
    .line 132
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 133
    .line 134
    .line 135
    move-result-wide v9

    .line 136
    const-wide/16 v11, 0x3e8

    .line 137
    .line 138
    div-long/2addr v9, v11

    .line 139
    iget-wide v11, v8, Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;->d0:J

    .line 140
    .line 141
    const-wide/16 v13, -0x12c

    .line 142
    .line 143
    add-long/2addr v11, v13

    .line 144
    cmp-long v7, v9, v11

    .line 145
    .line 146
    if-gez v7, :cond_3

    .line 147
    .line 148
    new-instance v7, Ln11;

    .line 149
    .line 150
    sget-object v9, Lcom/google/android/gms/common/api/Status;->a0:Lcom/google/android/gms/common/api/Status;

    .line 151
    .line 152
    invoke-direct {v7, v8, v9}, Ln11;-><init>(Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;Lcom/google/android/gms/common/api/Status;)V

    .line 153
    .line 154
    .line 155
    goto :goto_2

    .line 156
    :cond_3
    move-object v7, v6

    .line 157
    :goto_2
    if-eqz v7, :cond_4

    .line 158
    .line 159
    new-array p0, v5, [Ljava/lang/Object;

    .line 160
    .line 161
    const-string v1, "Eligible saved sign in result found"

    .line 162
    .line 163
    invoke-virtual {v3, v1, p0}, Lcc;->b(Ljava/lang/String;[Ljava/lang/Object;)V

    .line 164
    .line 165
    .line 166
    new-instance p0, Lxo2;

    .line 167
    .line 168
    invoke-direct {p0, v0, v4}, Lxo2;-><init>(Lyd3;B)V

    .line 169
    .line 170
    .line 171
    invoke-virtual {p0, v7}, Lcom/google/android/gms/common/api/internal/BasePendingResult;->h(Lcf2;)V

    .line 172
    .line 173
    .line 174
    new-instance v0, Ld02;

    .line 175
    .line 176
    invoke-direct {v0, p0}, Ld02;-><init>(Lcom/google/android/gms/common/api/internal/BasePendingResult;)V

    .line 177
    .line 178
    .line 179
    goto :goto_3

    .line 180
    :cond_4
    if-eqz p0, :cond_5

    .line 181
    .line 182
    new-instance p0, Ln11;

    .line 183
    .line 184
    new-instance v1, Lcom/google/android/gms/common/api/Status;

    .line 185
    .line 186
    const/4 v2, 0x4

    .line 187
    invoke-direct {v1, v2, v6, v6, v6}, Lcom/google/android/gms/common/api/Status;-><init>(ILjava/lang/String;Landroid/app/PendingIntent;Li50;)V

    .line 188
    .line 189
    .line 190
    invoke-direct {p0, v6, v1}, Ln11;-><init>(Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;Lcom/google/android/gms/common/api/Status;)V

    .line 191
    .line 192
    .line 193
    new-instance v1, Lxo2;

    .line 194
    .line 195
    invoke-direct {v1, v0, v4}, Lxo2;-><init>(Lyd3;B)V

    .line 196
    .line 197
    .line 198
    invoke-virtual {v1, p0}, Lcom/google/android/gms/common/api/internal/BasePendingResult;->h(Lcf2;)V

    .line 199
    .line 200
    .line 201
    new-instance v0, Ld02;

    .line 202
    .line 203
    invoke-direct {v0, v1}, Ld02;-><init>(Lcom/google/android/gms/common/api/internal/BasePendingResult;)V

    .line 204
    .line 205
    .line 206
    goto :goto_3

    .line 207
    :cond_5
    new-array p0, v5, [Ljava/lang/Object;

    .line 208
    .line 209
    const-string v4, "trySilentSignIn()"

    .line 210
    .line 211
    invoke-virtual {v3, v4, p0}, Lcc;->b(Ljava/lang/String;[Ljava/lang/Object;)V

    .line 212
    .line 213
    .line 214
    new-instance p0, Lvf3;

    .line 215
    .line 216
    invoke-direct {p0, v0, v1, v2}, Lvf3;-><init>(Lyd3;Landroid/content/Context;Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;)V

    .line 217
    .line 218
    .line 219
    iget-object v0, v0, Lyd3;->a:Lz01;

    .line 220
    .line 221
    invoke-virtual {v0, v5, p0}, Lz01;->b(ILyf3;)V

    .line 222
    .line 223
    .line 224
    new-instance v0, Ld02;

    .line 225
    .line 226
    invoke-direct {v0, p0}, Ld02;-><init>(Lcom/google/android/gms/common/api/internal/BasePendingResult;)V

    .line 227
    .line 228
    .line 229
    :goto_3
    sget-object p0, Lk11;->k:La24;

    .line 230
    .line 231
    new-instance v1, Lov2;

    .line 232
    .line 233
    invoke-direct {v1}, Lov2;-><init>()V

    .line 234
    .line 235
    .line 236
    new-instance v2, Lef3;

    .line 237
    .line 238
    invoke-direct {v2, v0, v1, p0}, Lef3;-><init>(Lcv3;Lov2;Ly12;)V

    .line 239
    .line 240
    .line 241
    iget-object p0, v0, Ld02;->a:Lcom/google/android/gms/common/api/internal/BasePendingResult;

    .line 242
    .line 243
    invoke-virtual {p0, v2}, Lcom/google/android/gms/common/api/internal/BasePendingResult;->d(Lx12;)V

    .line 244
    .line 245
    .line 246
    iget-object p0, v1, Lov2;->a:Lf24;

    .line 247
    .line 248
    return-object p0

    .line 249
    :goto_4
    :try_start_2
    monitor-exit v7
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 250
    throw p0

    .line 251
    :catchall_0
    move-exception p0

    .line 252
    goto :goto_4

    .line 253
    :goto_5
    :try_start_3
    monitor-exit v6
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 254
    throw p0

    .line 255
    :catchall_1
    move-exception p0

    .line 256
    goto :goto_5
.end method

.method public final declared-synchronized h()I
    .locals 4

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    sget-byte v0, Lk11;->l:B

    .line 3
    .line 4
    const/4 v1, 0x1

    .line 5
    if-ne v0, v1, :cond_2

    .line 6
    .line 7
    iget-object v0, p0, Lz01;->a:Landroid/content/Context;

    .line 8
    .line 9
    sget-object v1, La11;->d:La11;

    .line 10
    .line 11
    const v2, 0xbdfcb8

    .line 12
    .line 13
    .line 14
    invoke-virtual {v1, v0, v2}, Lb11;->b(Landroid/content/Context;I)I

    .line 15
    .line 16
    .line 17
    move-result v2

    .line 18
    if-nez v2, :cond_0

    .line 19
    .line 20
    const/4 v0, 0x4

    .line 21
    sput-byte v0, Lk11;->l:B

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    const/4 v3, 0x0

    .line 25
    invoke-virtual {v1, v0, v3, v2}, La11;->a(Landroid/content/Context;Ljava/lang/String;I)Landroid/content/Intent;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    if-nez v1, :cond_1

    .line 30
    .line 31
    const-string v1, "com.google.android.gms.auth.api.fallback"

    .line 32
    .line 33
    invoke-static {v0, v1}, Lnj0;->a(Landroid/content/Context;Ljava/lang/String;)I

    .line 34
    .line 35
    .line 36
    move-result v0

    .line 37
    if-eqz v0, :cond_1

    .line 38
    .line 39
    const/4 v0, 0x3

    .line 40
    sput-byte v0, Lk11;->l:B

    .line 41
    .line 42
    goto :goto_0

    .line 43
    :cond_1
    const/4 v0, 0x2

    .line 44
    sput-byte v0, Lk11;->l:B
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 45
    .line 46
    :cond_2
    :goto_0
    monitor-exit p0

    .line 47
    return v0

    .line 48
    :goto_1
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 49
    throw v0

    .line 50
    :catchall_0
    move-exception v0

    .line 51
    goto :goto_1
.end method
