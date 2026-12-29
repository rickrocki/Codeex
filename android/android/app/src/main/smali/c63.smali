.class public final Lc63;
.super Ljava/lang/Error;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final W:B


# direct methods
.method public constructor <init>(ILjava/lang/Throwable;)V
    .locals 0

    .line 1
    invoke-direct {p0, p2}, Ljava/lang/Error;-><init>(Ljava/lang/Throwable;)V

    .line 2
    .line 3
    .line 4
    iput-byte p1, p0, Lc63;->W:B

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final getMessage()Ljava/lang/String;
    .locals 2

    .line 1
    iget-byte p0, p0, Lc63;->W:B

    .line 2
    .line 3
    packed-switch p0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    const-string v0, "ERROR_UNKNOWN ("

    .line 7
    .line 8
    const-string v1, ")"

    .line 9
    .line 10
    invoke-static {v0, p0, v1}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0

    .line 15
    :pswitch_0
    const-string p0, "ERROR_RECORDING_GARBAGE_COLLECTED"

    .line 16
    .line 17
    return-object p0

    .line 18
    :pswitch_1
    const-string p0, "ERROR_DURATION_LIMIT_REACHED"

    .line 19
    .line 20
    return-object p0

    .line 21
    :pswitch_2
    const-string p0, "ERROR_NO_VALID_DATA"

    .line 22
    .line 23
    return-object p0

    .line 24
    :pswitch_3
    const-string p0, "ERROR_RECORDER_ERROR"

    .line 25
    .line 26
    return-object p0

    .line 27
    :pswitch_4
    const-string p0, "ERROR_ENCODING_FAILED"

    .line 28
    .line 29
    return-object p0

    .line 30
    :pswitch_5
    const-string p0, "ERROR_INVALID_OUTPUT_OPTIONS"

    .line 31
    .line 32
    return-object p0

    .line 33
    :pswitch_6
    const-string p0, "ERROR_SOURCE_INACTIVE"

    .line 34
    .line 35
    return-object p0

    .line 36
    :pswitch_7
    const-string p0, "ERROR_INSUFFICIENT_STORAGE"

    .line 37
    .line 38
    return-object p0

    .line 39
    :pswitch_8
    const-string p0, "ERROR_FILE_SIZE_LIMIT_REACHED"

    .line 40
    .line 41
    return-object p0

    .line 42
    :pswitch_9
    const-string p0, "ERROR_UNKNOWN"

    .line 43
    .line 44
    return-object p0

    .line 45
    :pswitch_a
    const-string p0, "ERROR_NONE"

    .line 46
    .line 47
    return-object p0

    .line 48
    nop

    .line 49
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_a
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
