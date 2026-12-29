.class public final Lwn;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljt0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lao;


# direct methods
.method public synthetic constructor <init>(Lao;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lwn;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lwn;->X:Lao;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final emit(Ljava/lang/Object;Lq60;)Ljava/lang/Object;
    .locals 4

    .line 1
    iget-byte p2, p0, Lwn;->W:B

    .line 2
    .line 3
    sget-object v0, Ln13;->a:Ln13;

    .line 4
    .line 5
    iget-object p0, p0, Lwn;->X:Lao;

    .line 6
    .line 7
    packed-switch p2, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    check-cast p1, Ln13;

    .line 11
    .line 12
    sget p1, Lao;->I:I

    .line 13
    .line 14
    sget-object p1, Lsv;->a:Lsv;

    .line 15
    .line 16
    invoke-virtual {p0, p1}, Lao;->d(Lvv;)V

    .line 17
    .line 18
    .line 19
    return-object v0

    .line 20
    :pswitch_0
    check-cast p1, Lvv;

    .line 21
    .line 22
    iget-object p2, p0, Lao;->b:Ljs;

    .line 23
    .line 24
    instance-of v1, p1, Lrv;

    .line 25
    .line 26
    const/4 v2, 0x0

    .line 27
    const-string v3, "Check failed."

    .line 28
    .line 29
    if-eqz v1, :cond_1

    .line 30
    .line 31
    move-object v1, p1

    .line 32
    check-cast v1, Lrv;

    .line 33
    .line 34
    iget-object v1, v1, Lrv;->a:Ljava/lang/String;

    .line 35
    .line 36
    iget-object p2, p2, Ljs;->a:Ljava/lang/String;

    .line 37
    .line 38
    invoke-virtual {v1, p2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 39
    .line 40
    .line 41
    move-result p2

    .line 42
    if-eqz p2, :cond_0

    .line 43
    .line 44
    invoke-virtual {p0, p1}, Lao;->d(Lvv;)V

    .line 45
    .line 46
    .line 47
    goto :goto_1

    .line 48
    :cond_0
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 49
    .line 50
    .line 51
    :goto_0
    move-object v0, v2

    .line 52
    goto :goto_1

    .line 53
    :cond_1
    instance-of v1, p1, Ltv;

    .line 54
    .line 55
    if-eqz v1, :cond_3

    .line 56
    .line 57
    move-object v1, p1

    .line 58
    check-cast v1, Ltv;

    .line 59
    .line 60
    iget-object v1, v1, Ltv;->a:Ljava/lang/String;

    .line 61
    .line 62
    iget-object p2, p2, Ljs;->a:Ljava/lang/String;

    .line 63
    .line 64
    invoke-static {v1, p2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 65
    .line 66
    .line 67
    move-result p2

    .line 68
    if-eqz p2, :cond_2

    .line 69
    .line 70
    invoke-virtual {p0, p1}, Lao;->d(Lvv;)V

    .line 71
    .line 72
    .line 73
    goto :goto_1

    .line 74
    :cond_2
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 75
    .line 76
    .line 77
    goto :goto_0

    .line 78
    :cond_3
    :goto_1
    return-object v0

    .line 79
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
