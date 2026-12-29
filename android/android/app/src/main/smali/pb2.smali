.class public final Lpb2;
.super Lte2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic W:B

.field public final X:J

.field public final Y:Ljava/lang/Object;

.field public final Z:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Ljava/lang/String;JLfb2;)V
    .locals 1

    const/4 v0, 0x0

    iput-byte v0, p0, Lpb2;->W:B

    .line 14
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 15
    iput-object p1, p0, Lpb2;->Y:Ljava/lang/Object;

    iput-wide p2, p0, Lpb2;->X:J

    iput-object p4, p0, Lpb2;->Z:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Ltl;Lhq1;J)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-byte v0, p0, Lpb2;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lpb2;->Y:Ljava/lang/Object;

    .line 8
    .line 9
    iput-object p2, p0, Lpb2;->Z:Ljava/lang/Object;

    .line 10
    .line 11
    iput-wide p3, p0, Lpb2;->X:J

    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final contentLength()J
    .locals 2

    .line 1
    iget-byte v0, p0, Lpb2;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    iget-wide v0, p0, Lpb2;->X:J

    .line 7
    .line 8
    return-wide v0

    .line 9
    :pswitch_0
    iget-wide v0, p0, Lpb2;->X:J

    .line 10
    .line 11
    return-wide v0

    .line 12
    nop

    .line 13
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final contentType()Lhq1;
    .locals 2

    .line 1
    iget-byte v0, p0, Lpb2;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lpb2;->Z:Ljava/lang/Object;

    .line 7
    .line 8
    check-cast p0, Lhq1;

    .line 9
    .line 10
    return-object p0

    .line 11
    :pswitch_0
    iget-object p0, p0, Lpb2;->Y:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast p0, Ljava/lang/String;

    .line 14
    .line 15
    const/4 v0, 0x0

    .line 16
    if-eqz p0, :cond_0

    .line 17
    .line 18
    sget-object v1, Lhq1;->d:Ljava/util/regex/Pattern;

    .line 19
    .line 20
    :try_start_0
    invoke-static {p0}, Lpj3;->c(Ljava/lang/String;)Lhq1;

    .line 21
    .line 22
    .line 23
    move-result-object v0
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 24
    :catch_0
    :cond_0
    return-object v0

    .line 25
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final source()Ltl;
    .locals 1

    .line 1
    iget-byte v0, p0, Lpb2;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lpb2;->Y:Ljava/lang/Object;

    .line 7
    .line 8
    check-cast p0, Ltl;

    .line 9
    .line 10
    return-object p0

    .line 11
    :pswitch_0
    iget-object p0, p0, Lpb2;->Z:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast p0, Lfb2;

    .line 14
    .line 15
    return-object p0

    .line 16
    nop

    .line 17
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
