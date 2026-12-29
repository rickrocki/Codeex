.class public final Li30;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lf30;

.field public final synthetic Y:Ltd2;

.field public final synthetic Z:J

.field public final synthetic a0:Le23;


# direct methods
.method public synthetic constructor <init>(Lf30;Ltd2;JLe23;B)V
    .locals 0

    .line 1
    iput-byte p6, p0, Li30;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Li30;->X:Lf30;

    .line 4
    .line 5
    iput-object p2, p0, Li30;->Y:Ltd2;

    .line 6
    .line 7
    iput-wide p3, p0, Li30;->Z:J

    .line 8
    .line 9
    iput-object p5, p0, Li30;->a0:Le23;

    .line 10
    .line 11
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 12
    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 5

    .line 1
    iget-byte v0, p0, Li30;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Li30;->a0:Le23;

    .line 4
    .line 5
    iget-wide v2, p0, Li30;->Z:J

    .line 6
    .line 7
    iget-object v4, p0, Li30;->Y:Ltd2;

    .line 8
    .line 9
    iget-object p0, p0, Li30;->X:Lf30;

    .line 10
    .line 11
    packed-switch v0, :pswitch_data_0

    .line 12
    .line 13
    .line 14
    iget-object p0, p0, Lf30;->a:Lfd2;

    .line 15
    .line 16
    check-cast v1, Ln5;

    .line 17
    .line 18
    invoke-interface {p0, v4, v2, v3, v1}, Lfd2;->x(Ltd2;JLn5;)V

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    :pswitch_0
    iget-object p0, p0, Lf30;->a:Lfd2;

    .line 23
    .line 24
    check-cast v1, Lqd2;

    .line 25
    .line 26
    invoke-interface {p0, v4, v2, v3, v1}, Lfd2;->z(Ltd2;JLqd2;)V

    .line 27
    .line 28
    .line 29
    return-void

    .line 30
    nop

    .line 31
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
