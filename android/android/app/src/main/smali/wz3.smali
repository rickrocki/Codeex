.class public final Lwz3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/os/Handler$Callback;


# instance fields
.field public final synthetic a:Lr14;


# direct methods
.method public synthetic constructor <init>(Lr14;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lwz3;->a:Lr14;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final handleMessage(Landroid/os/Message;)Z
    .locals 6

    .line 1
    const-string v0, "Timeout waiting for ServiceConnection callback "

    .line 2
    .line 3
    iget v1, p1, Landroid/os/Message;->what:I

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    const/4 v3, 0x1

    .line 7
    if-eqz v1, :cond_4

    .line 8
    .line 9
    if-eq v1, v3, :cond_0

    .line 10
    .line 11
    return v2

    .line 12
    :cond_0
    iget-object v1, p0, Lwz3;->a:Lr14;

    .line 13
    .line 14
    iget-object v1, v1, Lr14;->a:Ljava/util/HashMap;

    .line 15
    .line 16
    monitor-enter v1

    .line 17
    :try_start_0
    iget-object p1, p1, Landroid/os/Message;->obj:Ljava/lang/Object;

    .line 18
    .line 19
    check-cast p1, Lsx3;

    .line 20
    .line 21
    iget-object p0, p0, Lwz3;->a:Lr14;

    .line 22
    .line 23
    iget-object p0, p0, Lr14;->a:Ljava/util/HashMap;

    .line 24
    .line 25
    invoke-virtual {p0, p1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    check-cast p0, Luy3;

    .line 30
    .line 31
    if-eqz p0, :cond_3

    .line 32
    .line 33
    iget-byte v2, p0, Luy3;->b:B

    .line 34
    .line 35
    const/4 v4, 0x3

    .line 36
    if-ne v2, v4, :cond_3

    .line 37
    .line 38
    const-string v2, "GmsClientSupervisor"

    .line 39
    .line 40
    invoke-static {p1}, Ljava/lang/String;->valueOf(Ljava/lang/Object;)Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object v4

    .line 44
    invoke-virtual {v0, v4}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 45
    .line 46
    .line 47
    move-result-object v0

    .line 48
    new-instance v4, Ljava/lang/Exception;

    .line 49
    .line 50
    invoke-direct {v4}, Ljava/lang/Exception;-><init>()V

    .line 51
    .line 52
    .line 53
    invoke-static {v2, v0, v4}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 54
    .line 55
    .line 56
    iget-object v0, p0, Luy3;->f:Landroid/content/ComponentName;

    .line 57
    .line 58
    if-nez v0, :cond_1

    .line 59
    .line 60
    iget-object v0, p1, Lsx3;->c:Landroid/content/ComponentName;

    .line 61
    .line 62
    :cond_1
    if-nez v0, :cond_2

    .line 63
    .line 64
    new-instance v0, Landroid/content/ComponentName;

    .line 65
    .line 66
    iget-object p1, p1, Lsx3;->b:Ljava/lang/String;

    .line 67
    .line 68
    invoke-static {p1}, Lmv3;->f(Ljava/lang/Object;)V

    .line 69
    .line 70
    .line 71
    const-string v2, "unknown"

    .line 72
    .line 73
    invoke-direct {v0, p1, v2}, Landroid/content/ComponentName;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 74
    .line 75
    .line 76
    :cond_2
    invoke-virtual {p0, v0}, Luy3;->onServiceDisconnected(Landroid/content/ComponentName;)V

    .line 77
    .line 78
    .line 79
    :cond_3
    monitor-exit v1

    .line 80
    return v3

    .line 81
    :goto_0
    monitor-exit v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 82
    throw p0

    .line 83
    :catchall_0
    move-exception p0

    .line 84
    goto :goto_0

    .line 85
    :cond_4
    iget-object v0, p0, Lwz3;->a:Lr14;

    .line 86
    .line 87
    iget-object v0, v0, Lr14;->a:Ljava/util/HashMap;

    .line 88
    .line 89
    monitor-enter v0

    .line 90
    :try_start_1
    iget-object p1, p1, Landroid/os/Message;->obj:Ljava/lang/Object;

    .line 91
    .line 92
    check-cast p1, Lsx3;

    .line 93
    .line 94
    iget-object v1, p0, Lwz3;->a:Lr14;

    .line 95
    .line 96
    iget-object v1, v1, Lr14;->a:Ljava/util/HashMap;

    .line 97
    .line 98
    invoke-virtual {v1, p1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 99
    .line 100
    .line 101
    move-result-object v1

    .line 102
    check-cast v1, Luy3;

    .line 103
    .line 104
    if-eqz v1, :cond_6

    .line 105
    .line 106
    iget-object v4, v1, Luy3;->a:Ljava/util/HashMap;

    .line 107
    .line 108
    invoke-virtual {v4}, Ljava/util/HashMap;->isEmpty()Z

    .line 109
    .line 110
    .line 111
    move-result v4

    .line 112
    if-eqz v4, :cond_6

    .line 113
    .line 114
    iget-boolean v4, v1, Luy3;->c:Z

    .line 115
    .line 116
    if-eqz v4, :cond_5

    .line 117
    .line 118
    iget-object v4, v1, Luy3;->e:Lsx3;

    .line 119
    .line 120
    iget-object v5, v1, Luy3;->g:Lr14;

    .line 121
    .line 122
    iget-object v5, v5, Lr14;->c:Lhf3;

    .line 123
    .line 124
    invoke-virtual {v5, v3, v4}, Landroid/os/Handler;->removeMessages(ILjava/lang/Object;)V

    .line 125
    .line 126
    .line 127
    iget-object v4, v1, Luy3;->g:Lr14;

    .line 128
    .line 129
    iget-object v5, v4, Lr14;->d:Lcg2;

    .line 130
    .line 131
    iget-object v4, v4, Lr14;->b:Landroid/content/Context;

    .line 132
    .line 133
    invoke-virtual {v5, v4, v1}, Lcg2;->Q(Landroid/content/Context;Landroid/content/ServiceConnection;)V

    .line 134
    .line 135
    .line 136
    iput-boolean v2, v1, Luy3;->c:Z

    .line 137
    .line 138
    const/4 v2, 0x2

    .line 139
    iput-byte v2, v1, Luy3;->b:B

    .line 140
    .line 141
    :cond_5
    iget-object p0, p0, Lwz3;->a:Lr14;

    .line 142
    .line 143
    iget-object p0, p0, Lr14;->a:Ljava/util/HashMap;

    .line 144
    .line 145
    invoke-virtual {p0, p1}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 146
    .line 147
    .line 148
    :cond_6
    monitor-exit v0

    .line 149
    return v3

    .line 150
    :goto_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 151
    throw p0

    .line 152
    :catchall_1
    move-exception p0

    .line 153
    goto :goto_1
.end method
