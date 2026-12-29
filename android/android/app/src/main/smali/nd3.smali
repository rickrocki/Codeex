.class public final Lnd3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic a:B


# direct methods
.method public synthetic constructor <init>(B)V
    .locals 0

    .line 1
    iput-byte p1, p0, Lnd3;->a:B

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public static b(Ljava/lang/Object;Ljava/lang/Object;)Z
    .locals 2

    .line 1
    const/4 v0, 0x1

    .line 2
    if-eq p0, p1, :cond_1

    .line 3
    .line 4
    const/4 v1, 0x0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p0, p1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    return v0

    .line 14
    :cond_0
    return v1

    .line 15
    :cond_1
    return v0
.end method


# virtual methods
.method public final a(Landroid/content/Context;Landroid/os/Looper;Lcd0;Ljava/lang/Object;Lc11;Ld11;)Lw6;
    .locals 7

    .line 1
    iget-byte p0, p0, Lnd3;->a:B

    .line 2
    .line 3
    packed-switch p0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    :pswitch_0
    move-object v5, p5

    .line 7
    check-cast v5, Lwd3;

    .line 8
    .line 9
    move-object v6, p6

    .line 10
    check-cast v6, Lwd3;

    .line 11
    .line 12
    packed-switch p0, :pswitch_data_1

    .line 13
    .line 14
    .line 15
    :pswitch_1
    new-instance p0, Ljava/lang/UnsupportedOperationException;

    .line 16
    .line 17
    const-string p1, "buildClient must be implemented"

    .line 18
    .line 19
    invoke-direct {p0, p1}, Ljava/lang/UnsupportedOperationException;-><init>(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    throw p0

    .line 23
    :pswitch_2
    check-cast p4, Lu6;

    .line 24
    .line 25
    new-instance v0, Ltr3;

    .line 26
    .line 27
    const/16 v3, 0xe0

    .line 28
    .line 29
    move-object v1, p1

    .line 30
    move-object v2, p2

    .line 31
    move-object v4, p3

    .line 32
    invoke-direct/range {v0 .. v6}, Lcom/google/android/gms/common/internal/a;-><init>(Landroid/content/Context;Landroid/os/Looper;ILcd0;Lc11;Ld11;)V

    .line 33
    .line 34
    .line 35
    goto :goto_0

    .line 36
    :pswitch_3
    check-cast p4, Lu6;

    .line 37
    .line 38
    new-instance v0, Lkf3;

    .line 39
    .line 40
    const/16 v3, 0x134

    .line 41
    .line 42
    move-object v1, p1

    .line 43
    move-object v2, p2

    .line 44
    move-object v4, p3

    .line 45
    invoke-direct/range {v0 .. v6}, Lcom/google/android/gms/common/internal/a;-><init>(Landroid/content/Context;Landroid/os/Looper;ILcd0;Lc11;Ld11;)V

    .line 46
    .line 47
    .line 48
    goto :goto_0

    .line 49
    :pswitch_4
    move-object v4, p4

    .line 50
    check-cast v4, Lhw2;

    .line 51
    .line 52
    new-instance v0, Lcf3;

    .line 53
    .line 54
    move-object v1, p1

    .line 55
    move-object v2, p2

    .line 56
    move-object v3, p3

    .line 57
    invoke-direct/range {v0 .. v6}, Lcf3;-><init>(Landroid/content/Context;Landroid/os/Looper;Lcd0;Lhw2;Lwd3;Lwd3;)V

    .line 58
    .line 59
    .line 60
    :goto_0
    return-object v0

    .line 61
    :pswitch_5
    check-cast p4, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;

    .line 62
    .line 63
    new-instance p0, Ltf3;

    .line 64
    .line 65
    check-cast p5, Lwd3;

    .line 66
    .line 67
    check-cast p6, Lwd3;

    .line 68
    .line 69
    invoke-direct/range {p0 .. p6}, Ltf3;-><init>(Landroid/content/Context;Landroid/os/Looper;Lcd0;Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;Lwd3;Lwd3;)V

    .line 70
    .line 71
    .line 72
    return-object p0

    .line 73
    :pswitch_6
    check-cast p4, Lrf3;

    .line 74
    .line 75
    new-instance p0, Lqf3;

    .line 76
    .line 77
    check-cast p5, Lwd3;

    .line 78
    .line 79
    check-cast p6, Lwd3;

    .line 80
    .line 81
    invoke-direct/range {p0 .. p6}, Lqf3;-><init>(Landroid/content/Context;Landroid/os/Looper;Lcd0;Lrf3;Lwd3;Lwd3;)V

    .line 82
    .line 83
    .line 84
    return-object p0

    .line 85
    :pswitch_7
    invoke-static {p4}, Lc70;->e(Ljava/lang/Object;)Ljava/lang/ClassCastException;

    .line 86
    .line 87
    .line 88
    move-result-object p0

    .line 89
    throw p0

    .line 90
    :pswitch_8
    check-cast p4, Lmm2;

    .line 91
    .line 92
    new-instance p0, Llm2;

    .line 93
    .line 94
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 95
    .line 96
    .line 97
    iget-object p4, p3, Lcd0;->a0:Ljava/lang/Object;

    .line 98
    .line 99
    check-cast p4, Ljava/lang/Integer;

    .line 100
    .line 101
    move-object v0, p4

    .line 102
    new-instance p4, Landroid/os/Bundle;

    .line 103
    .line 104
    invoke-direct {p4}, Landroid/os/Bundle;-><init>()V

    .line 105
    .line 106
    .line 107
    const-string v1, "com.google.android.gms.signin.internal.clientRequestedAccount"

    .line 108
    .line 109
    const/4 v2, 0x0

    .line 110
    invoke-virtual {p4, v1, v2}, Landroid/os/Bundle;->putParcelable(Ljava/lang/String;Landroid/os/Parcelable;)V

    .line 111
    .line 112
    .line 113
    if-eqz v0, :cond_0

    .line 114
    .line 115
    const-string v1, "com.google.android.gms.common.internal.ClientSettings.sessionId"

    .line 116
    .line 117
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 118
    .line 119
    .line 120
    move-result v0

    .line 121
    invoke-virtual {p4, v1, v0}, Landroid/os/BaseBundle;->putInt(Ljava/lang/String;I)V

    .line 122
    .line 123
    .line 124
    :cond_0
    const-string v0, "com.google.android.gms.signin.internal.offlineAccessRequested"

    .line 125
    .line 126
    const/4 v1, 0x0

    .line 127
    invoke-virtual {p4, v0, v1}, Landroid/os/BaseBundle;->putBoolean(Ljava/lang/String;Z)V

    .line 128
    .line 129
    .line 130
    const-string v0, "com.google.android.gms.signin.internal.idTokenRequested"

    .line 131
    .line 132
    invoke-virtual {p4, v0, v1}, Landroid/os/BaseBundle;->putBoolean(Ljava/lang/String;Z)V

    .line 133
    .line 134
    .line 135
    const-string v0, "com.google.android.gms.signin.internal.serverClientId"

    .line 136
    .line 137
    invoke-virtual {p4, v0, v2}, Landroid/os/BaseBundle;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 138
    .line 139
    .line 140
    const-string v0, "com.google.android.gms.signin.internal.usePromptModeForAuthCode"

    .line 141
    .line 142
    const/4 v3, 0x1

    .line 143
    invoke-virtual {p4, v0, v3}, Landroid/os/BaseBundle;->putBoolean(Ljava/lang/String;Z)V

    .line 144
    .line 145
    .line 146
    const-string v0, "com.google.android.gms.signin.internal.forceCodeForRefreshToken"

    .line 147
    .line 148
    invoke-virtual {p4, v0, v1}, Landroid/os/BaseBundle;->putBoolean(Ljava/lang/String;Z)V

    .line 149
    .line 150
    .line 151
    const-string v0, "com.google.android.gms.signin.internal.hostedDomain"

    .line 152
    .line 153
    invoke-virtual {p4, v0, v2}, Landroid/os/BaseBundle;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 154
    .line 155
    .line 156
    const-string v0, "com.google.android.gms.signin.internal.logSessionId"

    .line 157
    .line 158
    invoke-virtual {p4, v0, v2}, Landroid/os/BaseBundle;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 159
    .line 160
    .line 161
    const-string v0, "com.google.android.gms.signin.internal.waitForAccessTokenRefresh"

    .line 162
    .line 163
    invoke-virtual {p4, v0, v1}, Landroid/os/BaseBundle;->putBoolean(Ljava/lang/String;Z)V

    .line 164
    .line 165
    .line 166
    invoke-direct/range {p0 .. p6}, Llm2;-><init>(Landroid/content/Context;Landroid/os/Looper;Lcd0;Landroid/os/Bundle;Lc11;Ld11;)V

    .line 167
    .line 168
    .line 169
    return-object p0

    .line 170
    nop

    .line 171
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_8
        :pswitch_7
        :pswitch_0
        :pswitch_0
        :pswitch_6
        :pswitch_5
    .end packed-switch

    .line 172
    .line 173
    .line 174
    .line 175
    .line 176
    .line 177
    .line 178
    .line 179
    .line 180
    .line 181
    .line 182
    .line 183
    .line 184
    .line 185
    .line 186
    .line 187
    :pswitch_data_1
    .packed-switch 0x2
        :pswitch_4
        :pswitch_3
        :pswitch_1
        :pswitch_1
        :pswitch_2
    .end packed-switch
.end method
