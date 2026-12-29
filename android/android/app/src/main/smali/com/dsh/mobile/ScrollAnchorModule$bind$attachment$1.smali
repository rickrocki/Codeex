.class public final Lcom/dsh/mobile/ScrollAnchorModule$bind$attachment$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/View$OnAttachStateChangeListener;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/ScrollAnchorModule;->bind(DZ)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/dsh/mobile/ScrollAnchorModule;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/ScrollAnchorModule;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/ScrollAnchorModule$bind$attachment$1;->this$0:Lcom/dsh/mobile/ScrollAnchorModule;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public onViewAttachedToWindow(Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public onViewDetachedFromWindow(Landroid/view/View;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lcom/dsh/mobile/ScrollAnchorModule$bind$attachment$1;->this$0:Lcom/dsh/mobile/ScrollAnchorModule;

    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    invoke-static {p1, v0}, Lcom/dsh/mobile/ScrollAnchorModule;->access$setEnabled$p(Lcom/dsh/mobile/ScrollAnchorModule;Z)V

    .line 8
    .line 9
    .line 10
    iget-object p1, p0, Lcom/dsh/mobile/ScrollAnchorModule$bind$attachment$1;->this$0:Lcom/dsh/mobile/ScrollAnchorModule;

    .line 11
    .line 12
    invoke-static {p1, v0}, Lcom/dsh/mobile/ScrollAnchorModule;->access$setReading$p(Lcom/dsh/mobile/ScrollAnchorModule;Z)V

    .line 13
    .line 14
    .line 15
    iget-object p1, p0, Lcom/dsh/mobile/ScrollAnchorModule$bind$attachment$1;->this$0:Lcom/dsh/mobile/ScrollAnchorModule;

    .line 16
    .line 17
    invoke-static {p1}, Lcom/dsh/mobile/ScrollAnchorModule;->access$resetReadingState(Lcom/dsh/mobile/ScrollAnchorModule;)V

    .line 18
    .line 19
    .line 20
    iget-object p0, p0, Lcom/dsh/mobile/ScrollAnchorModule$bind$attachment$1;->this$0:Lcom/dsh/mobile/ScrollAnchorModule;

    .line 21
    .line 22
    invoke-static {p0}, Lcom/dsh/mobile/ScrollAnchorModule;->access$detachListener(Lcom/dsh/mobile/ScrollAnchorModule;)V

    .line 23
    .line 24
    .line 25
    return-void
.end method
