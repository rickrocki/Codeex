.class public final synthetic Lru1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/animated/AnimatedNodeValueListener;


# instance fields
.field public final synthetic a:B

.field public final synthetic b:Lcom/facebook/react/animated/NativeAnimatedModule;

.field public final synthetic c:I


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/animated/NativeAnimatedModule;IB)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lru1;->a:B

    .line 2
    .line 3
    iput-object p1, p0, Lru1;->b:Lcom/facebook/react/animated/NativeAnimatedModule;

    .line 4
    .line 5
    iput p2, p0, Lru1;->c:I

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final onValueUpdate(DD)V
    .locals 9

    .line 1
    iget-byte v0, p0, Lru1;->a:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    iget-object v1, p0, Lru1;->b:Lcom/facebook/react/animated/NativeAnimatedModule;

    .line 7
    .line 8
    iget v2, p0, Lru1;->c:I

    .line 9
    .line 10
    move-wide v3, p1

    .line 11
    move-wide v5, p3

    .line 12
    invoke-static/range {v1 .. v6}, Lcom/facebook/react/animated/NativeAnimatedModule$queueAndExecuteBatchedOperations$1;->a(Lcom/facebook/react/animated/NativeAnimatedModule;IDD)V

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    :pswitch_0
    move-wide v3, p1

    .line 17
    move-wide v5, p3

    .line 18
    iget-object p1, p0, Lru1;->b:Lcom/facebook/react/animated/NativeAnimatedModule;

    .line 19
    .line 20
    iget p0, p0, Lru1;->c:I

    .line 21
    .line 22
    move-wide v7, v5

    .line 23
    move-wide v5, v3

    .line 24
    move v4, p0

    .line 25
    move-object v3, p1

    .line 26
    invoke-static/range {v3 .. v8}, Lcom/facebook/react/animated/NativeAnimatedModule;->a(Lcom/facebook/react/animated/NativeAnimatedModule;IDD)V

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
