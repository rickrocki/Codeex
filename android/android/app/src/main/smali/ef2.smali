.class public final Lef2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lfd2;


# instance fields
.field public final W:J

.field public final X:Lkotlin/jvm/functions/Function1;

.field public final Y:Lp30;

.field public volatile Z:Ljava/lang/Long;


# direct methods
.method public constructor <init>(JLkotlin/jvm/functions/Function1;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-wide p1, p0, Lef2;->W:J

    .line 8
    .line 9
    iput-object p3, p0, Lef2;->X:Lkotlin/jvm/functions/Function1;

    .line 10
    .line 11
    new-instance p1, Lp30;

    .line 12
    .line 13
    invoke-direct {p1}, Lp30;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object p1, p0, Lef2;->Y:Lp30;

    .line 17
    .line 18
    return-void
.end method


# virtual methods
.method public final v(Ltd2;JLm5;)V
    .locals 4

    .line 1
    iget-object p1, p0, Lef2;->Y:Lp30;

    .line 2
    .line 3
    invoke-virtual {p1}, Loh1;->R()Z

    .line 4
    .line 5
    .line 6
    move-result p1

    .line 7
    if-nez p1, :cond_2

    .line 8
    .line 9
    iget-object p1, p0, Lef2;->Y:Lp30;

    .line 10
    .line 11
    invoke-virtual {p1}, Loh1;->isCancelled()Z

    .line 12
    .line 13
    .line 14
    move-result p1

    .line 15
    if-nez p1, :cond_2

    .line 16
    .line 17
    iget-object p1, p4, Lm5;->X:Ln5;

    .line 18
    .line 19
    sget-object p2, Landroid/hardware/camera2/CaptureResult;->SENSOR_TIMESTAMP:Landroid/hardware/camera2/CaptureResult$Key;

    .line 20
    .line 21
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    iget-object p1, p1, Ln5;->W:Landroid/hardware/camera2/CaptureResult;

    .line 28
    .line 29
    invoke-virtual {p1, p2}, Landroid/hardware/camera2/CaptureResult;->get(Landroid/hardware/camera2/CaptureResult$Key;)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object p1

    .line 33
    check-cast p1, Ljava/lang/Long;

    .line 34
    .line 35
    if-eqz p1, :cond_0

    .line 36
    .line 37
    iget-object p2, p0, Lef2;->Z:Ljava/lang/Long;

    .line 38
    .line 39
    if-nez p2, :cond_0

    .line 40
    .line 41
    iput-object p1, p0, Lef2;->Z:Ljava/lang/Long;

    .line 42
    .line 43
    :cond_0
    iget-object p2, p0, Lef2;->Z:Ljava/lang/Long;

    .line 44
    .line 45
    iget-wide v0, p0, Lef2;->W:J

    .line 46
    .line 47
    const-wide/16 v2, 0x0

    .line 48
    .line 49
    cmp-long p3, v0, v2

    .line 50
    .line 51
    if-eqz p3, :cond_1

    .line 52
    .line 53
    if-eqz p2, :cond_1

    .line 54
    .line 55
    if-eqz p1, :cond_1

    .line 56
    .line 57
    invoke-virtual {p1}, Ljava/lang/Long;->longValue()J

    .line 58
    .line 59
    .line 60
    move-result-wide v0

    .line 61
    invoke-virtual {p2}, Ljava/lang/Long;->longValue()J

    .line 62
    .line 63
    .line 64
    move-result-wide v2

    .line 65
    sub-long/2addr v0, v2

    .line 66
    iget-wide v2, p0, Lef2;->W:J

    .line 67
    .line 68
    cmp-long p3, v0, v2

    .line 69
    .line 70
    if-lez p3, :cond_1

    .line 71
    .line 72
    iget-object p0, p0, Lef2;->Y:Lp30;

    .line 73
    .line 74
    const/4 p3, 0x0

    .line 75
    invoke-virtual {p0, p3}, Loh1;->T(Ljava/lang/Object;)Z

    .line 76
    .line 77
    .line 78
    const-string p0, "CXCP"

    .line 79
    .line 80
    invoke-static {p0}, Lzi3;->f(Ljava/lang/String;)Z

    .line 81
    .line 82
    .line 83
    move-result p3

    .line 84
    if-eqz p3, :cond_2

    .line 85
    .line 86
    new-instance p3, Ljava/lang/StringBuilder;

    .line 87
    .line 88
    const-string p4, "Wait for capture result timeout, current: "

    .line 89
    .line 90
    invoke-direct {p3, p4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 91
    .line 92
    .line 93
    invoke-virtual {p3, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 94
    .line 95
    .line 96
    const-string p1, " first: "

    .line 97
    .line 98
    invoke-virtual {p3, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 99
    .line 100
    .line 101
    invoke-virtual {p3, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 102
    .line 103
    .line 104
    invoke-virtual {p3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 105
    .line 106
    .line 107
    move-result-object p1

    .line 108
    invoke-static {p0, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 109
    .line 110
    .line 111
    return-void

    .line 112
    :cond_1
    iget-object p1, p0, Lef2;->X:Lkotlin/jvm/functions/Function1;

    .line 113
    .line 114
    invoke-interface {p1, p4}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 115
    .line 116
    .line 117
    move-result-object p1

    .line 118
    check-cast p1, Ljava/lang/Boolean;

    .line 119
    .line 120
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 121
    .line 122
    .line 123
    move-result p1

    .line 124
    if-eqz p1, :cond_2

    .line 125
    .line 126
    iget-object p0, p0, Lef2;->Y:Lp30;

    .line 127
    .line 128
    invoke-virtual {p0, p4}, Loh1;->T(Ljava/lang/Object;)Z

    .line 129
    .line 130
    .line 131
    :cond_2
    return-void
.end method
