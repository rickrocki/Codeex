.class public final Lh80;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/bridge/LifecycleEventListener;
.implements Ljl1;


# instance fields
.field public final W:Lcom/facebook/react/bridge/ReactApplicationContext;

.field public final X:Landroidx/lifecycle/a;

.field public volatile Y:Z

.field public volatile Z:Z


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 3

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lh80;->W:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 5
    .line 6
    new-instance v0, Landroidx/lifecycle/a;

    .line 7
    .line 8
    invoke-direct {v0, p0}, Landroidx/lifecycle/a;-><init>(Ljl1;)V

    .line 9
    .line 10
    .line 11
    iput-object v0, p0, Lh80;->X:Landroidx/lifecycle/a;

    .line 12
    .line 13
    invoke-static {}, Lby3;->a()Lir2;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    sget-object v1, Lhg0;->a:Lec0;

    .line 18
    .line 19
    sget-object v1, Lqo1;->a:Lu21;

    .line 20
    .line 21
    iget-object v1, v1, Lu21;->a0:Lu21;

    .line 22
    .line 23
    invoke-static {v0, v1}, Lqy3;->e(Le70;Lg70;)Lg70;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    invoke-static {v0}, Lyy3;->a(Lg70;)Ln60;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    invoke-virtual {p1, p0}, Lcom/facebook/react/bridge/ReactContext;->addLifecycleEventListener(Lcom/facebook/react/bridge/LifecycleEventListener;)V

    .line 32
    .line 33
    .line 34
    new-instance p1, Lf80;

    .line 35
    .line 36
    const/4 v1, 0x0

    .line 37
    const/4 v2, 0x0

    .line 38
    invoke-direct {p1, p0, v2, v1}, Lf80;-><init>(Lh80;Lq60;B)V

    .line 39
    .line 40
    .line 41
    const/4 p0, 0x3

    .line 42
    invoke-static {v0, v2, v2, p1, p0}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 43
    .line 44
    .line 45
    return-void
.end method


# virtual methods
.method public final a(Lxk1;)V
    .locals 5

    .line 1
    iget-object p0, p0, Lh80;->X:Landroidx/lifecycle/a;

    .line 2
    .line 3
    iget-object v0, p0, Landroidx/lifecycle/a;->b:Lxk1;

    .line 4
    .line 5
    if-eq v0, p1, :cond_5

    .line 6
    .line 7
    new-instance v1, Ljava/lang/StringBuilder;

    .line 8
    .line 9
    const-string v2, "Switching lifecycle state from "

    .line 10
    .line 11
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    const-string v2, " to "

    .line 18
    .line 19
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const-string v2, "..."

    .line 26
    .line 27
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object v1

    .line 34
    const-string v2, "CustomLifecycle"

    .line 35
    .line 36
    invoke-static {v2, v1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 37
    .line 38
    .line 39
    invoke-virtual {p1, v0}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    sget-object v2, Lxk1;->a0:Lxk1;

    .line 44
    .line 45
    sget-object v3, Lxk1;->Z:Lxk1;

    .line 46
    .line 47
    sget-object v4, Lxk1;->Y:Lxk1;

    .line 48
    .line 49
    if-lez v1, :cond_2

    .line 50
    .line 51
    invoke-virtual {v0, v4}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 52
    .line 53
    .line 54
    move-result v1

    .line 55
    if-gez v1, :cond_0

    .line 56
    .line 57
    sget-object v1, Lwk1;->ON_CREATE:Lwk1;

    .line 58
    .line 59
    invoke-virtual {p0, v1}, Landroidx/lifecycle/a;->e(Lwk1;)V

    .line 60
    .line 61
    .line 62
    :cond_0
    invoke-virtual {p1, v3}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 63
    .line 64
    .line 65
    move-result v1

    .line 66
    if-ltz v1, :cond_1

    .line 67
    .line 68
    invoke-virtual {v0, v3}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 69
    .line 70
    .line 71
    move-result v1

    .line 72
    if-gez v1, :cond_1

    .line 73
    .line 74
    sget-object v1, Lwk1;->ON_START:Lwk1;

    .line 75
    .line 76
    invoke-virtual {p0, v1}, Landroidx/lifecycle/a;->e(Lwk1;)V

    .line 77
    .line 78
    .line 79
    :cond_1
    invoke-virtual {p1, v2}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 80
    .line 81
    .line 82
    move-result p1

    .line 83
    if-ltz p1, :cond_5

    .line 84
    .line 85
    invoke-virtual {v0, v2}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 86
    .line 87
    .line 88
    move-result p1

    .line 89
    if-gez p1, :cond_5

    .line 90
    .line 91
    sget-object p1, Lwk1;->ON_RESUME:Lwk1;

    .line 92
    .line 93
    invoke-virtual {p0, p1}, Landroidx/lifecycle/a;->e(Lwk1;)V

    .line 94
    .line 95
    .line 96
    return-void

    .line 97
    :cond_2
    invoke-virtual {v0, v2}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 98
    .line 99
    .line 100
    move-result v1

    .line 101
    if-ltz v1, :cond_3

    .line 102
    .line 103
    invoke-virtual {p1, v2}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 104
    .line 105
    .line 106
    move-result v1

    .line 107
    if-gez v1, :cond_3

    .line 108
    .line 109
    sget-object v1, Lwk1;->ON_PAUSE:Lwk1;

    .line 110
    .line 111
    invoke-virtual {p0, v1}, Landroidx/lifecycle/a;->e(Lwk1;)V

    .line 112
    .line 113
    .line 114
    :cond_3
    invoke-virtual {v0, v3}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 115
    .line 116
    .line 117
    move-result v1

    .line 118
    if-ltz v1, :cond_4

    .line 119
    .line 120
    invoke-virtual {p1, v3}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 121
    .line 122
    .line 123
    move-result v1

    .line 124
    if-gez v1, :cond_4

    .line 125
    .line 126
    sget-object v1, Lwk1;->ON_STOP:Lwk1;

    .line 127
    .line 128
    invoke-virtual {p0, v1}, Landroidx/lifecycle/a;->e(Lwk1;)V

    .line 129
    .line 130
    .line 131
    :cond_4
    invoke-virtual {v0, v4}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 132
    .line 133
    .line 134
    move-result v0

    .line 135
    if-ltz v0, :cond_5

    .line 136
    .line 137
    invoke-virtual {p1, v4}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 138
    .line 139
    .line 140
    move-result p1

    .line 141
    if-gez p1, :cond_5

    .line 142
    .line 143
    sget-object p1, Lwk1;->ON_DESTROY:Lwk1;

    .line 144
    .line 145
    invoke-virtual {p0, p1}, Landroidx/lifecycle/a;->e(Lwk1;)V

    .line 146
    .line 147
    .line 148
    :cond_5
    return-void
.end method

.method public final b(ZLht2;)Ljava/lang/Object;
    .locals 3

    .line 1
    iput-boolean p1, p0, Lh80;->Y:Z

    .line 2
    .line 3
    sget-object p1, Lhg0;->a:Lec0;

    .line 4
    .line 5
    sget-object p1, Lqo1;->a:Lu21;

    .line 6
    .line 7
    iget-object p1, p1, Lu21;->a0:Lu21;

    .line 8
    .line 9
    new-instance v0, Lf80;

    .line 10
    .line 11
    const/4 v1, 0x0

    .line 12
    const/4 v2, 0x1

    .line 13
    invoke-direct {v0, p0, v1, v2}, Lf80;-><init>(Lh80;Lq60;B)V

    .line 14
    .line 15
    .line 16
    invoke-static {p1, v0, p2}, Lwv3;->d(Lg70;Lkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    sget-object p1, Lq70;->W:Lq70;

    .line 21
    .line 22
    if-ne p0, p1, :cond_0

    .line 23
    .line 24
    return-object p0

    .line 25
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 26
    .line 27
    return-object p0
.end method

.method public final c()V
    .locals 4

    .line 1
    sget-object v0, Lxk1;->Y:Lxk1;

    .line 2
    .line 3
    iget-boolean v1, p0, Lh80;->Z:Z

    .line 4
    .line 5
    if-eqz v1, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    iget-object v1, p0, Lh80;->W:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 9
    .line 10
    invoke-virtual {v1}, Lcom/facebook/react/bridge/ReactContext;->getLifecycleState()Lcom/facebook/react/common/LifecycleState;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    if-nez v1, :cond_1

    .line 15
    .line 16
    const/4 v2, -0x1

    .line 17
    goto :goto_0

    .line 18
    :cond_1
    sget-object v2, Lg80;->a:[I

    .line 19
    .line 20
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 21
    .line 22
    .line 23
    move-result v3

    .line 24
    aget v2, v2, v3

    .line 25
    .line 26
    :goto_0
    const/4 v3, 0x1

    .line 27
    if-eq v2, v3, :cond_4

    .line 28
    .line 29
    const/4 v3, 0x2

    .line 30
    if-eq v2, v3, :cond_3

    .line 31
    .line 32
    const/4 v3, 0x3

    .line 33
    if-ne v2, v3, :cond_2

    .line 34
    .line 35
    iget-boolean v1, p0, Lh80;->Y:Z

    .line 36
    .line 37
    if-eqz v1, :cond_4

    .line 38
    .line 39
    sget-object v0, Lxk1;->a0:Lxk1;

    .line 40
    .line 41
    goto :goto_1

    .line 42
    :cond_2
    invoke-static {v1}, Loy3;->c(Ljava/lang/Object;)V

    .line 43
    .line 44
    .line 45
    const/4 p0, 0x0

    .line 46
    throw p0

    .line 47
    :cond_3
    iget-boolean v1, p0, Lh80;->Y:Z

    .line 48
    .line 49
    if-eqz v1, :cond_4

    .line 50
    .line 51
    sget-object v0, Lxk1;->Z:Lxk1;

    .line 52
    .line 53
    :cond_4
    :goto_1
    invoke-virtual {p0, v0}, Lh80;->a(Lxk1;)V

    .line 54
    .line 55
    .line 56
    return-void
.end method

.method public final getLifecycle()Lyk1;
    .locals 0

    .line 1
    iget-object p0, p0, Lh80;->X:Landroidx/lifecycle/a;

    .line 2
    .line 3
    return-object p0
.end method

.method public final onHostDestroy()V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-boolean v0, p0, Lh80;->Z:Z

    .line 3
    .line 4
    iget-object v0, p0, Lh80;->W:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 5
    .line 6
    invoke-virtual {v0, p0}, Lcom/facebook/react/bridge/ReactContext;->removeLifecycleEventListener(Lcom/facebook/react/bridge/LifecycleEventListener;)V

    .line 7
    .line 8
    .line 9
    sget-object v0, Lxk1;->W:Lxk1;

    .line 10
    .line 11
    invoke-virtual {p0, v0}, Lh80;->a(Lxk1;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public final onHostPause()V
    .locals 0

    .line 1
    invoke-virtual {p0}, Lh80;->c()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public final onHostResume()V
    .locals 0

    .line 1
    invoke-virtual {p0}, Lh80;->c()V

    .line 2
    .line 3
    .line 4
    return-void
.end method
