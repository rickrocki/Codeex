.class public final synthetic La62;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lz50;


# instance fields
.field public final synthetic a:B

.field public final synthetic b:Ld62;


# direct methods
.method public synthetic constructor <init>(Ld62;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, La62;->a:B

    .line 2
    .line 3
    iput-object p1, p0, La62;->b:Ld62;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final accept(Ljava/lang/Object;)V
    .locals 3

    .line 1
    iget-byte v0, p0, La62;->a:B

    .line 2
    .line 3
    iget-object p0, p0, La62;->b:Ld62;

    .line 4
    .line 5
    check-cast p1, Lef;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    iget-object v0, p1, Lef;->a:Lf62;

    .line 11
    .line 12
    iget-object v0, v0, Lf62;->h:Lxd2;

    .line 13
    .line 14
    iget-boolean v0, v0, Lxd2;->g:Z

    .line 15
    .line 16
    if-eqz v0, :cond_0

    .line 17
    .line 18
    const-string p0, "ProcessingNode"

    .line 19
    .line 20
    const-string v0, "The postview image is closed due to request aborted"

    .line 21
    .line 22
    invoke-static {p0, v0}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    iget-object p0, p1, Lef;->b:Lcd1;

    .line 26
    .line 27
    invoke-interface {p0}, Lqd1;->close()V

    .line 28
    .line 29
    .line 30
    goto :goto_0

    .line 31
    :cond_0
    iget-object v0, p0, Ld62;->a:Ljava/util/concurrent/Executor;

    .line 32
    .line 33
    new-instance v1, Lb62;

    .line 34
    .line 35
    const/4 v2, 0x0

    .line 36
    invoke-direct {v1, p0, p1, v2}, Lb62;-><init>(Ld62;Lef;B)V

    .line 37
    .line 38
    .line 39
    invoke-interface {v0, v1}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 40
    .line 41
    .line 42
    :goto_0
    return-void

    .line 43
    :pswitch_0
    iget-object v0, p1, Lef;->a:Lf62;

    .line 44
    .line 45
    iget-object v0, v0, Lf62;->h:Lxd2;

    .line 46
    .line 47
    iget-boolean v0, v0, Lxd2;->g:Z

    .line 48
    .line 49
    if-eqz v0, :cond_1

    .line 50
    .line 51
    iget-object p0, p1, Lef;->b:Lcd1;

    .line 52
    .line 53
    invoke-interface {p0}, Lqd1;->close()V

    .line 54
    .line 55
    .line 56
    goto :goto_1

    .line 57
    :cond_1
    iget-object v0, p0, Ld62;->a:Ljava/util/concurrent/Executor;

    .line 58
    .line 59
    new-instance v1, Lb62;

    .line 60
    .line 61
    const/4 v2, 0x1

    .line 62
    invoke-direct {v1, p0, p1, v2}, Lb62;-><init>(Ld62;Lef;B)V

    .line 63
    .line 64
    .line 65
    invoke-interface {v0, v1}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 66
    .line 67
    .line 68
    :goto_1
    return-void

    .line 69
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
