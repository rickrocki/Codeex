.class public final synthetic Lcom/dsh/mobile/f;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/View$OnLayoutChangeListener;


# instance fields
.field public final synthetic W:I

.field public final synthetic X:Lcom/dsh/mobile/KeyboardDockModule$Dock;

.field public final synthetic Y:Lcom/dsh/mobile/KeyboardDockModule;


# direct methods
.method public synthetic constructor <init>(ILcom/dsh/mobile/KeyboardDockModule$Dock;Lcom/dsh/mobile/KeyboardDockModule;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/dsh/mobile/f;->W:I

    .line 5
    .line 6
    iput-object p2, p0, Lcom/dsh/mobile/f;->X:Lcom/dsh/mobile/KeyboardDockModule$Dock;

    .line 7
    .line 8
    iput-object p3, p0, Lcom/dsh/mobile/f;->Y:Lcom/dsh/mobile/KeyboardDockModule;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final onLayoutChange(Landroid/view/View;IIIIIIII)V
    .locals 12

    .line 1
    iget-object v1, p0, Lcom/dsh/mobile/f;->X:Lcom/dsh/mobile/KeyboardDockModule$Dock;

    .line 2
    .line 3
    iget-object v2, p0, Lcom/dsh/mobile/f;->Y:Lcom/dsh/mobile/KeyboardDockModule;

    .line 4
    .line 5
    iget v0, p0, Lcom/dsh/mobile/f;->W:I

    .line 6
    .line 7
    move-object v3, p1

    .line 8
    move v4, p2

    .line 9
    move v5, p3

    .line 10
    move/from16 v6, p4

    .line 11
    .line 12
    move/from16 v7, p5

    .line 13
    .line 14
    move/from16 v8, p6

    .line 15
    .line 16
    move/from16 v9, p7

    .line 17
    .line 18
    move/from16 v10, p8

    .line 19
    .line 20
    move/from16 v11, p9

    .line 21
    .line 22
    invoke-static/range {v0 .. v11}, Lcom/dsh/mobile/KeyboardDockModule;->d(ILcom/dsh/mobile/KeyboardDockModule$Dock;Lcom/dsh/mobile/KeyboardDockModule;Landroid/view/View;IIIIIIII)V

    .line 23
    .line 24
    .line 25
    return-void
.end method
