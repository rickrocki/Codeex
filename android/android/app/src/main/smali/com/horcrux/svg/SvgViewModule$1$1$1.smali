.class Lcom/horcrux/svg/SvgViewModule$1$1$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/horcrux/svg/SvgViewModule$1$1;->run()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$1:Lcom/horcrux/svg/SvgViewModule$1$1;


# direct methods
.method public constructor <init>(Lcom/horcrux/svg/SvgViewModule$1$1;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/horcrux/svg/SvgViewModule$1$1$1;->this$1:Lcom/horcrux/svg/SvgViewModule$1$1;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public run()V
    .locals 3

    .line 1
    iget-object p0, p0, Lcom/horcrux/svg/SvgViewModule$1$1$1;->this$1:Lcom/horcrux/svg/SvgViewModule$1$1;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/horcrux/svg/SvgViewModule$1$1;->this$0:Lcom/horcrux/svg/SvgViewModule$1;

    .line 4
    .line 5
    iget v0, p0, Lcom/horcrux/svg/SvgViewModule$1;->val$tag:I

    .line 6
    .line 7
    iget-object v1, p0, Lcom/horcrux/svg/SvgViewModule$1;->val$options:Lcom/facebook/react/bridge/ReadableMap;

    .line 8
    .line 9
    iget-object v2, p0, Lcom/horcrux/svg/SvgViewModule$1;->val$successCallback:Lcom/facebook/react/bridge/Callback;

    .line 10
    .line 11
    iget p0, p0, Lcom/horcrux/svg/SvgViewModule$1;->val$attempt:I

    .line 12
    .line 13
    add-int/lit8 p0, p0, 0x1

    .line 14
    .line 15
    invoke-static {v0, v1, v2, p0}, Lcom/horcrux/svg/SvgViewModule;->a(ILcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Callback;I)V

    .line 16
    .line 17
    .line 18
    return-void
.end method
