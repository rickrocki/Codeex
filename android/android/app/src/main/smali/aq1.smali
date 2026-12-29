.class public final synthetic Laq1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/String;

.field public final synthetic Y:J

.field public final synthetic Z:J

.field public final synthetic a0:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Lcom/dsh/mobile/MediaPlayerModule;Ljava/lang/String;JJ)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-byte v0, p0, Laq1;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Laq1;->a0:Ljava/lang/Object;

    .line 8
    .line 9
    iput-object p2, p0, Laq1;->X:Ljava/lang/String;

    .line 10
    .line 11
    iput-wide p3, p0, Laq1;->Y:J

    .line 12
    .line 13
    iput-wide p5, p0, Laq1;->Z:J

    .line 14
    .line 15
    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/String;JJLcom/facebook/react/bridge/Promise;)V
    .locals 1

    .line 16
    const/4 v0, 0x2

    iput-byte v0, p0, Laq1;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Laq1;->X:Ljava/lang/String;

    iput-wide p2, p0, Laq1;->Y:J

    iput-wide p4, p0, Laq1;->Z:J

    iput-object p6, p0, Laq1;->a0:Ljava/lang/Object;

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/String;Lcom/dsh/mobile/MediaPlayerActivity;JJ)V
    .locals 1

    .line 17
    const/4 v0, 0x0

    iput-byte v0, p0, Laq1;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Laq1;->X:Ljava/lang/String;

    iput-object p2, p0, Laq1;->a0:Ljava/lang/Object;

    iput-wide p3, p0, Laq1;->Y:J

    iput-wide p5, p0, Laq1;->Z:J

    return-void
.end method


# virtual methods
.method public final run()V
    .locals 14

    .line 1
    iget-byte v0, p0, Laq1;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Laq1;->a0:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    iget-wide v5, p0, Laq1;->Z:J

    .line 9
    .line 10
    move-object v7, v1

    .line 11
    check-cast v7, Lcom/facebook/react/bridge/Promise;

    .line 12
    .line 13
    iget-object v2, p0, Laq1;->X:Ljava/lang/String;

    .line 14
    .line 15
    iget-wide v3, p0, Laq1;->Y:J

    .line 16
    .line 17
    invoke-static/range {v2 .. v7}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->s(Ljava/lang/String;JJLcom/facebook/react/bridge/Promise;)V

    .line 18
    .line 19
    .line 20
    return-void

    .line 21
    :pswitch_0
    move-object v8, v1

    .line 22
    check-cast v8, Lcom/dsh/mobile/MediaPlayerModule;

    .line 23
    .line 24
    iget-wide v10, p0, Laq1;->Y:J

    .line 25
    .line 26
    iget-wide v12, p0, Laq1;->Z:J

    .line 27
    .line 28
    iget-object v9, p0, Laq1;->X:Ljava/lang/String;

    .line 29
    .line 30
    invoke-static/range {v8 .. v13}, Lcom/dsh/mobile/MediaPlayerModule$events$1;->a(Lcom/dsh/mobile/MediaPlayerModule;Ljava/lang/String;JJ)V

    .line 31
    .line 32
    .line 33
    return-void

    .line 34
    :pswitch_1
    check-cast v1, Lcom/dsh/mobile/MediaPlayerActivity;

    .line 35
    .line 36
    iget-wide v2, p0, Laq1;->Y:J

    .line 37
    .line 38
    iget-wide v4, p0, Laq1;->Z:J

    .line 39
    .line 40
    iget-object v0, p0, Laq1;->X:Ljava/lang/String;

    .line 41
    .line 42
    invoke-static/range {v0 .. v5}, Lcom/dsh/mobile/MediaPlayerActivity;->e(Ljava/lang/String;Lcom/dsh/mobile/MediaPlayerActivity;JJ)V

    .line 43
    .line 44
    .line 45
    return-void

    .line 46
    nop

    .line 47
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
