.class public final Lx62;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public a:Lcom/facebook/react/bridge/Promise;

.field public b:Ljava/lang/String;


# virtual methods
.method public final a(Ljava/lang/Exception;)V
    .locals 6

    .line 1
    iget-object v0, p0, Lx62;->a:Lcom/facebook/react/bridge/Promise;

    .line 2
    .line 3
    iget-object v1, p0, Lx62;->b:Ljava/lang/String;

    .line 4
    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    const-string p0, "RNGoogleSignin"

    .line 8
    .line 9
    const-string p1, "cannot reject promise because it\'s null"

    .line 10
    .line 11
    invoke-static {p0, p1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 12
    .line 13
    .line 14
    return-void

    .line 15
    :cond_0
    invoke-virtual {p1}, Ljava/lang/Throwable;->getLocalizedMessage()Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object v2

    .line 19
    if-nez v2, :cond_1

    .line 20
    .line 21
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object v2

    .line 25
    :cond_1
    instance-of v3, p1, Lc7;

    .line 26
    .line 27
    if-eqz v3, :cond_5

    .line 28
    .line 29
    move-object v1, p1

    .line 30
    check-cast v1, Lc7;

    .line 31
    .line 32
    iget-object v1, v1, Lc7;->W:Lcom/google/android/gms/common/api/Status;

    .line 33
    .line 34
    iget v3, v1, Lcom/google/android/gms/common/api/Status;->W:I

    .line 35
    .line 36
    if-eqz v2, :cond_2

    .line 37
    .line 38
    invoke-virtual {v2}, Ljava/lang/String;->length()I

    .line 39
    .line 40
    .line 41
    move-result v4

    .line 42
    const/16 v5, 0xa

    .line 43
    .line 44
    if-le v4, v5, :cond_2

    .line 45
    .line 46
    new-instance v4, Ljava/lang/StringBuilder;

    .line 47
    .line 48
    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    .line 49
    .line 50
    .line 51
    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 52
    .line 53
    .line 54
    const-string v5, ": "

    .line 55
    .line 56
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 57
    .line 58
    .line 59
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 60
    .line 61
    .line 62
    move-result-object v4

    .line 63
    invoke-static {v4}, Ljava/util/regex/Pattern;->compile(Ljava/lang/String;)Ljava/util/regex/Pattern;

    .line 64
    .line 65
    .line 66
    move-result-object v4

    .line 67
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 68
    .line 69
    .line 70
    const-string v5, ""

    .line 71
    .line 72
    invoke-virtual {v4, v2}, Ljava/util/regex/Pattern;->matcher(Ljava/lang/CharSequence;)Ljava/util/regex/Matcher;

    .line 73
    .line 74
    .line 75
    move-result-object v2

    .line 76
    invoke-virtual {v2, v5}, Ljava/util/regex/Matcher;->replaceFirst(Ljava/lang/String;)Ljava/lang/String;

    .line 77
    .line 78
    .line 79
    move-result-object v2

    .line 80
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 81
    .line 82
    .line 83
    goto :goto_0

    .line 84
    :cond_2
    packed-switch v3, :pswitch_data_0

    .line 85
    .line 86
    .line 87
    invoke-static {v3}, Ll14;->a(I)Ljava/lang/String;

    .line 88
    .line 89
    .line 90
    move-result-object v2

    .line 91
    goto :goto_0

    .line 92
    :pswitch_0
    const-string v2, "Sign-in in progress"

    .line 93
    .line 94
    goto :goto_0

    .line 95
    :pswitch_1
    const-string v2, "Sign in action cancelled"

    .line 96
    .line 97
    goto :goto_0

    .line 98
    :pswitch_2
    const-string v2, "A non-recoverable sign in failure occurred"

    .line 99
    .line 100
    :goto_0
    const/16 v4, 0x30d5

    .line 101
    .line 102
    if-eq v3, v4, :cond_3

    .line 103
    .line 104
    iget v1, v1, Lcom/google/android/gms/common/api/Status;->W:I

    .line 105
    .line 106
    const/16 v5, 0x10

    .line 107
    .line 108
    if-ne v1, v5, :cond_4

    .line 109
    .line 110
    :cond_3
    move v3, v4

    .line 111
    :cond_4
    invoke-static {v3}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 112
    .line 113
    .line 114
    move-result-object v1

    .line 115
    goto :goto_1

    .line 116
    :cond_5
    instance-of v3, p1, Lf23;

    .line 117
    .line 118
    if-eqz v3, :cond_6

    .line 119
    .line 120
    const-string v3, " Make sure you have the latest version of Google Play Services installed."

    .line 121
    .line 122
    invoke-static {v2, v3}, Lo50;->x(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 123
    .line 124
    .line 125
    move-result-object v2

    .line 126
    :cond_6
    :goto_1
    const/4 v3, 0x0

    .line 127
    iput-object v3, p0, Lx62;->b:Ljava/lang/String;

    .line 128
    .line 129
    iput-object v3, p0, Lx62;->a:Lcom/facebook/react/bridge/Promise;

    .line 130
    .line 131
    invoke-interface {v0, v1, v2, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 132
    .line 133
    .line 134
    return-void

    .line 135
    :pswitch_data_0
    .packed-switch 0x30d4
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final b(Ljava/lang/Object;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lx62;->a:Lcom/facebook/react/bridge/Promise;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    const-string p0, "RNGoogleSignin"

    .line 6
    .line 7
    const-string p1, "cannot resolve promise because it\'s null"

    .line 8
    .line 9
    invoke-static {p0, p1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 10
    .line 11
    .line 12
    return-void

    .line 13
    :cond_0
    const/4 v1, 0x0

    .line 14
    iput-object v1, p0, Lx62;->b:Ljava/lang/String;

    .line 15
    .line 16
    iput-object v1, p0, Lx62;->a:Lcom/facebook/react/bridge/Promise;

    .line 17
    .line 18
    invoke-interface {v0, p1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method public final c(Lcom/facebook/react/bridge/Promise;Ljava/lang/String;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lx62;->a:Lcom/facebook/react/bridge/Promise;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    const-string v1, "Warning: previous promise did not settle and was overwritten. You\'ve called \""

    .line 6
    .line 7
    const-string v2, "\" while \""

    .line 8
    .line 9
    invoke-static {v1, p2, v2}, Lc70;->p(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    iget-object v2, p0, Lx62;->b:Ljava/lang/String;

    .line 14
    .line 15
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    const-string v2, "\" was already in progress and has not completed yet."

    .line 19
    .line 20
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v1

    .line 27
    const-string v2, "ASYNC_OP_IN_PROGRESS"

    .line 28
    .line 29
    invoke-interface {v0, v2, v1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 30
    .line 31
    .line 32
    :cond_0
    iput-object p1, p0, Lx62;->a:Lcom/facebook/react/bridge/Promise;

    .line 33
    .line 34
    iput-object p2, p0, Lx62;->b:Ljava/lang/String;

    .line 35
    .line 36
    return-void
.end method
