.class public final synthetic Lcom/dsh/mobile/e;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lty1;


# instance fields
.field public final synthetic W:Lcom/dsh/mobile/KeyboardDockModule;

.field public final synthetic X:Lcom/dsh/mobile/KeyboardDockModule$Dock;


# direct methods
.method public synthetic constructor <init>(Lcom/dsh/mobile/KeyboardDockModule$Dock;Lcom/dsh/mobile/KeyboardDockModule;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p2, p0, Lcom/dsh/mobile/e;->W:Lcom/dsh/mobile/KeyboardDockModule;

    .line 5
    .line 6
    iput-object p1, p0, Lcom/dsh/mobile/e;->X:Lcom/dsh/mobile/KeyboardDockModule$Dock;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final l(Landroid/view/View;Lhb3;)Lhb3;
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/e;->W:Lcom/dsh/mobile/KeyboardDockModule;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/dsh/mobile/e;->X:Lcom/dsh/mobile/KeyboardDockModule$Dock;

    .line 4
    .line 5
    invoke-static {v0, p0, p1, p2}, Lcom/dsh/mobile/KeyboardDockModule;->f(Lcom/dsh/mobile/KeyboardDockModule;Lcom/dsh/mobile/KeyboardDockModule$Dock;Landroid/view/View;Lhb3;)Lhb3;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method
