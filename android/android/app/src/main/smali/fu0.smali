.class public final synthetic Lfu0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:Lp30;

.field public final synthetic X:Lad0;

.field public final synthetic Y:Lhu0;

.field public final synthetic Z:Z


# direct methods
.method public synthetic constructor <init>(Lp30;Lad0;Lhu0;Z)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lfu0;->W:Lp30;

    .line 5
    .line 6
    iput-object p2, p0, Lfu0;->X:Lad0;

    .line 7
    .line 8
    iput-object p3, p0, Lfu0;->Y:Lhu0;

    .line 9
    .line 10
    iput-boolean p4, p0, Lfu0;->Z:Z

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 4

    .line 1
    check-cast p1, Ljava/lang/Throwable;

    .line 2
    .line 3
    iget-object v0, p0, Lfu0;->W:Lp30;

    .line 4
    .line 5
    const-string v1, "CXCP"

    .line 6
    .line 7
    if-eqz p1, :cond_3

    .line 8
    .line 9
    instance-of p0, p1, Ljava/util/concurrent/CancellationException;

    .line 10
    .line 11
    const-string v2, "propagateToFocusMeteringResultDeferred: completed exceptionally!"

    .line 12
    .line 13
    if-eqz p0, :cond_0

    .line 14
    .line 15
    invoke-static {v1}, Lzi3;->f(Ljava/lang/String;)Z

    .line 16
    .line 17
    .line 18
    move-result v3

    .line 19
    if-eqz v3, :cond_1

    .line 20
    .line 21
    invoke-static {v1, v2, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 22
    .line 23
    .line 24
    goto :goto_0

    .line 25
    :cond_0
    invoke-static {}, Lzi3;->j()Z

    .line 26
    .line 27
    .line 28
    move-result v3

    .line 29
    if-eqz v3, :cond_1

    .line 30
    .line 31
    invoke-static {v1, v2, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 32
    .line 33
    .line 34
    :cond_1
    :goto_0
    if-eqz p0, :cond_2

    .line 35
    .line 36
    new-instance p0, Ljr;

    .line 37
    .line 38
    const-string v1, "Focus/metering operation cancelled."

    .line 39
    .line 40
    const/4 v2, 0x0

    .line 41
    invoke-direct {p0, v1, p1, v2}, Ljr;-><init>(Ljava/lang/String;Ljava/lang/Throwable;B)V

    .line 42
    .line 43
    .line 44
    move-object p1, p0

    .line 45
    :cond_2
    invoke-virtual {v0, p1}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 46
    .line 47
    .line 48
    goto/16 :goto_2

    .line 49
    .line 50
    :cond_3
    iget-object p1, p0, Lfu0;->X:Lad0;

    .line 51
    .line 52
    invoke-interface {p1}, Lad0;->h()Ljava/lang/Object;

    .line 53
    .line 54
    .line 55
    move-result-object p1

    .line 56
    check-cast p1, Laf2;

    .line 57
    .line 58
    invoke-static {v1}, Lzi3;->f(Ljava/lang/String;)Z

    .line 59
    .line 60
    .line 61
    move-result v2

    .line 62
    if-eqz v2, :cond_4

    .line 63
    .line 64
    new-instance v2, Ljava/lang/StringBuilder;

    .line 65
    .line 66
    const-string v3, "propagateToFocusMeteringResultDeferred: result3A = "

    .line 67
    .line 68
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 72
    .line 73
    .line 74
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object v2

    .line 78
    invoke-static {v1, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 79
    .line 80
    .line 81
    :cond_4
    iget-byte v1, p1, Laf2;->a:B

    .line 82
    .line 83
    const/4 v2, 0x4

    .line 84
    if-ne v1, v2, :cond_5

    .line 85
    .line 86
    const-string p0, "Camera is not active."

    .line 87
    .line 88
    invoke-static {v0, p0}, Lc70;->q(Lp30;Ljava/lang/String;)V

    .line 89
    .line 90
    .line 91
    goto :goto_2

    .line 92
    :cond_5
    const/4 v2, 0x2

    .line 93
    if-ne v1, v2, :cond_6

    .line 94
    .line 95
    new-instance p0, La24;

    .line 96
    .line 97
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 98
    .line 99
    .line 100
    invoke-virtual {v0, p0}, Loh1;->T(Ljava/lang/Object;)Z

    .line 101
    .line 102
    .line 103
    goto :goto_2

    .line 104
    :cond_6
    iget-object v1, p0, Lfu0;->Y:Lhu0;

    .line 105
    .line 106
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 107
    .line 108
    .line 109
    iget-byte v2, p1, Laf2;->a:B

    .line 110
    .line 111
    if-nez v2, :cond_9

    .line 112
    .line 113
    iget-object p1, p1, Laf2;->b:Ln5;

    .line 114
    .line 115
    if-eqz p1, :cond_7

    .line 116
    .line 117
    sget-object v2, Landroid/hardware/camera2/CaptureResult;->CONTROL_AF_STATE:Landroid/hardware/camera2/CaptureResult$Key;

    .line 118
    .line 119
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 120
    .line 121
    .line 122
    iget-object p1, p1, Ln5;->W:Landroid/hardware/camera2/CaptureResult;

    .line 123
    .line 124
    invoke-virtual {p1, v2}, Landroid/hardware/camera2/CaptureResult;->get(Landroid/hardware/camera2/CaptureResult$Key;)Ljava/lang/Object;

    .line 125
    .line 126
    .line 127
    move-result-object p1

    .line 128
    check-cast p1, Ljava/lang/Integer;

    .line 129
    .line 130
    :cond_7
    iget-boolean p0, p0, Lfu0;->Z:Z

    .line 131
    .line 132
    if-eqz p0, :cond_8

    .line 133
    .line 134
    sget-object p0, Lc4;->b:Ljava/util/List;

    .line 135
    .line 136
    iget-object p0, v1, Lhu0;->h0:Ljava/util/ArrayList;

    .line 137
    .line 138
    if-eqz p0, :cond_8

    .line 139
    .line 140
    new-instance p1, Lc4;

    .line 141
    .line 142
    const/4 v1, 0x1

    .line 143
    invoke-direct {p1, v1}, Lc4;-><init>(I)V

    .line 144
    .line 145
    .line 146
    invoke-virtual {p0, p1}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 147
    .line 148
    .line 149
    :cond_8
    new-instance p0, La24;

    .line 150
    .line 151
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 152
    .line 153
    .line 154
    goto :goto_1

    .line 155
    :cond_9
    new-instance p0, La24;

    .line 156
    .line 157
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 158
    .line 159
    .line 160
    :goto_1
    invoke-virtual {v0, p0}, Loh1;->T(Ljava/lang/Object;)Z

    .line 161
    .line 162
    .line 163
    :goto_2
    sget-object p0, Ln13;->a:Ln13;

    .line 164
    .line 165
    return-object p0
.end method
