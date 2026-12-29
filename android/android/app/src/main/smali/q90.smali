.class public final Lq90;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljr2;


# instance fields
.field public final synthetic a:B


# direct methods
.method public synthetic constructor <init>(B)V
    .locals 0

    .line 1
    iput-byte p1, p0, Lq90;->a:B

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final get()Ljava/lang/Object;
    .locals 4

    .line 1
    iget-byte p0, p0, Lq90;->a:B

    .line 2
    .line 3
    packed-switch p0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 7
    .line 8
    return-object p0

    .line 9
    :pswitch_0
    sget-object p0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 10
    .line 11
    return-object p0

    .line 12
    :pswitch_1
    invoke-static {}, Ljava/lang/Runtime;->getRuntime()Ljava/lang/Runtime;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    invoke-virtual {p0}, Ljava/lang/Runtime;->maxMemory()J

    .line 17
    .line 18
    .line 19
    move-result-wide v0

    .line 20
    const-wide/32 v2, 0x7fffffff

    .line 21
    .line 22
    .line 23
    invoke-static {v0, v1, v2, v3}, Ljava/lang/Math;->min(JJ)J

    .line 24
    .line 25
    .line 26
    move-result-wide v0

    .line 27
    long-to-int p0, v0

    .line 28
    const/high16 v0, 0x1000000

    .line 29
    .line 30
    if-ge p0, v0, :cond_0

    .line 31
    .line 32
    const/high16 p0, 0x100000

    .line 33
    .line 34
    goto :goto_0

    .line 35
    :cond_0
    const/high16 v0, 0x2000000

    .line 36
    .line 37
    if-ge p0, v0, :cond_1

    .line 38
    .line 39
    const/high16 p0, 0x200000

    .line 40
    .line 41
    goto :goto_0

    .line 42
    :cond_1
    const/high16 p0, 0x400000

    .line 43
    .line 44
    :goto_0
    div-int/lit8 v0, p0, 0x8

    .line 45
    .line 46
    new-instance v1, Lkq1;

    .line 47
    .line 48
    const v2, 0x7fffffff

    .line 49
    .line 50
    .line 51
    invoke-direct {v1, p0, v2, p0, v0}, Lkq1;-><init>(IIII)V

    .line 52
    .line 53
    .line 54
    return-object v1

    .line 55
    :pswitch_2
    sget-object p0, Lu;->i:Ljava/lang/NullPointerException;

    .line 56
    .line 57
    invoke-static {p0}, Lcz3;->d(Ljava/lang/Exception;)Lum2;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    return-object p0

    .line 62
    nop

    .line 63
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
